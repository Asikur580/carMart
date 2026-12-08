<?php

namespace App\Services;

use App\Models\Blog;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SEOService
{
    private const DEFAULT_TITLE = 'CarMart | Premium Car Accessories & Ceramic Coating in Bangladesh';
    private const DEFAULT_DESCRIPTION = 'Shop genuine car accessories, interior mods, LED lights, dash cameras, and ceramic coating services in Bangladesh at CarMart.';

    /**
     * Build a normalized SEO payload for frontend head tags and Open Graph.
     *
     * @param  array<string, mixed>  $params
     * @return array<string, mixed>
     */
    public function build(array $params = []): array
    {
        $title = trim((string) ($params['title'] ?? '')) ?: self::DEFAULT_TITLE;
        $description = $this->cleanText($params['description'] ?? '') ?: self::DEFAULT_DESCRIPTION;
        $canonical = $params['canonical'] ?? url()->current();
        $robots = $params['robots'] ?? 'index, follow';

        $ogTitle = trim((string) ($params['og_title'] ?? '')) ?: $title;
        $ogDescription = $this->cleanText($params['og_description'] ?? '') ?: $description;
        $ogImage = $this->toAbsoluteUrl($params['og_image'] ?? null);
        $ogType = $params['og_type'] ?? 'website';

        return [
            'title' => $title,
            'description' => Str::limit($description, 160, ''),
            'canonical' => $canonical,
            'robots' => $robots,
            'og' => [
                'title' => $ogTitle,
                'description' => Str::limit($ogDescription, 160, ''),
                'image' => $ogImage,
                'url' => $canonical,
                'type' => $ogType,
            ],
        ];
    }

    public function forHome(): array
    {
        return $this->build([
            'title' => self::DEFAULT_TITLE,
            'description' => self::DEFAULT_DESCRIPTION,
            'canonical' => route('shop.index'),
        ]);
    }

    public function forCategory(Category $category, Request $request): array
    {
        $hasFacetFilters = $this->hasFacetParameters($request, ['min_price', 'max_price', 'brands', 'sort']);
        $baseUrl = route('shop.category', $category->slug);
        $canonical = $this->resolveListingCanonical($category->canonical_url, $baseUrl, $request, $hasFacetFilters);

        $robots = $hasFacetFilters
            ? 'noindex, follow'
            : ($category->meta_robots ?: 'index, follow');

        $fallbackDesc = $category->description
            ?: "Upgrade your car with {$category->name} in Bangladesh. Explore genuine automotive accessories at the best price on CarMart.";

        return $this->build([
            'title' => $category->meta_title ?: "{$category->name} Price in Bangladesh | CarMart",
            'description' => $category->meta_description ?: $fallbackDesc,
            'canonical' => $canonical,
            'robots' => $robots,
            'og_title' => $category->og_title,
            'og_description' => $category->og_description,
            'og_image' => $category->og_image ?: $category->image,
        ]);
    }

    public function forBrand(Brand $brand, Request $request): array
    {
        $hasFacetFilters = $this->hasFacetParameters($request, ['min_price', 'max_price', 'sort']);
        $baseUrl = route('shop.brand', $brand->slug);
        $canonical = $this->resolveListingCanonical($brand->canonical_url, $baseUrl, $request, $hasFacetFilters);

        $robots = $hasFacetFilters
            ? 'noindex, follow'
            : ($brand->meta_robots ?: 'index, follow');

        $fallbackDesc = $brand->description
            ?: "Explore authentic {$brand->name} car accessories and care products in Bangladesh on CarMart.";

        return $this->build([
            'title' => $brand->meta_title ?: "{$brand->name} Products Price in Bangladesh | CarMart",
            'description' => $brand->meta_description ?: $fallbackDesc,
            'canonical' => $canonical,
            'robots' => $robots,
            'og_title' => $brand->og_title,
            'og_description' => $brand->og_description,
            'og_image' => $brand->og_image ?: $brand->logo,
        ]);
    }

    public function forProduct(Product $product): array
    {
        $primaryImage = $product->primaryImage?->image_path
            ?? $product->images->first()?->image_path;

        $fallbackDesc = $product->description
            ?: "Buy {$product->name} at the best price in Bangladesh with nationwide delivery from CarMart.";

        return $this->build([
            'title' => $product->meta_title ?: "{$product->name} Price in Bangladesh | CarMart",
            'description' => $product->meta_description ?: $fallbackDesc,
            'canonical' => $product->canonical_url ?: route('shop.product.show', $product->slug),
            'robots' => $product->meta_robots ?: 'index, follow',
            'og_title' => $product->og_title,
            'og_description' => $product->og_description,
            'og_image' => $product->og_image ?: $primaryImage,
            'og_type' => 'product',
        ]);
    }

    public function forCollection(
        string $title,
        string $description,
        string $baseUrl,
        Request $request,
        string $robots = 'index, follow'
    ): array {
        $canonical = $this->resolveListingCanonical(null, $baseUrl, $request, false);

        return $this->build([
            'title' => $title,
            'description' => $description,
            'canonical' => $canonical,
            'robots' => $robots,
        ]);
    }

    public function forSearch(string $searchTerm, Request $request): array
    {
        $title = $searchTerm !== ''
            ? "Search: {$searchTerm} | CarMart"
            : 'Search Products | CarMart';

        return $this->build([
            'title' => $title,
            'description' => 'Search car accessories, detailing products, and lighting on CarMart Bangladesh.',
            'canonical' => route('shop.search'),
            'robots' => 'noindex, follow',
        ]);
    }

    public function forStaticPage(array $pageData, string $routeName): array
    {
        return $this->build([
            'title' => $pageData['metaTitle'] ?? ($pageData['title'] . ' | CarMart'),
            'description' => $pageData['subtitle'] ?? self::DEFAULT_DESCRIPTION,
            'canonical' => route($routeName),
            'robots' => 'index, follow',
        ]);
    }

    public function forBlogIndex(Request $request): array
    {
        $hasCategoryFilter = !empty($request->query('category'));
        $baseUrl = route('blog.index');

        return $this->build([
            'title' => 'Car Care Guides, Reviews & Blog | CarMart Bangladesh',
            'description' => 'Read car accessory buying guides, ceramic coating tips, and product comparisons from CarMart Bangladesh.',
            'canonical' => $this->resolveListingCanonical(null, $baseUrl, $request, $hasCategoryFilter),
            'robots' => $hasCategoryFilter ? 'noindex, follow' : 'index, follow',
        ]);
    }

    public function forBlog(Blog $blog): array
    {
        $fallbackDesc = $blog->excerpt ?: $blog->content;

        return $this->build([
            'title' => $blog->meta_title ?: "{$blog->title} | CarMart Blog",
            'description' => $blog->meta_description ?: $fallbackDesc,
            'canonical' => $blog->canonical_url ?: route('blog.show', $blog->slug),
            'robots' => $blog->meta_robots ?: 'index, follow',
            'og_title' => $blog->og_title,
            'og_description' => $blog->og_description,
            'og_image' => $blog->og_image ?: $blog->featured_image,
            'og_type' => 'article',
        ]);
    }

    private function hasFacetParameters(Request $request, array $keys): bool
    {
        foreach ($keys as $key) {
            $value = $request->query($key);
            if ($value !== null && $value !== '' && $value !== 'default') {
                return true;
            }
        }

        return false;
    }

    private function resolveListingCanonical(
        ?string $customCanonical,
        string $baseUrl,
        Request $request,
        bool $hasFacetFilters
    ): string {
        if ($hasFacetFilters) {
            return $baseUrl;
        }

        $page = (int) $request->query('page', 1);
        if ($page > 1) {
            return $baseUrl . '?page=' . $page;
        }

        return $customCanonical ?: $baseUrl;
    }

    private function cleanText(?string $value): string
    {
        if (!$value) {
            return '';
        }

        $plain = html_entity_decode(strip_tags($value), ENT_QUOTES | ENT_HTML5, 'UTF-8');

        return trim((string) preg_replace('/\s+/', ' ', $plain));
    }

    private function toAbsoluteUrl(?string $path): ?string
    {
        if (empty($path)) {
            return null;
        }

        if (Str::startsWith($path, ['http://', 'https://'])) {
            return $path;
        }

        return url($path);
    }
}
