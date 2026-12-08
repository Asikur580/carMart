<?php

namespace App\Services;

use App\Models\Blog;
use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\Cache;

class SitemapService
{
    private const CACHE_TTL_SECONDS = 3600;

    private const CACHE_KEYS = [
        'seo.sitemap.index',
        'seo.sitemap.pages',
        'seo.sitemap.categories',
        'seo.sitemap.brands',
        'seo.sitemap.products',
        'seo.sitemap.posts',
    ];

    public static function clearCache(): void
    {
        foreach (self::CACHE_KEYS as $key) {
            Cache::forget($key);
        }
    }

    public function indexXml(): string
    {
        return Cache::remember('seo.sitemap.index', self::CACHE_TTL_SECONDS, function () {
            $sitemaps = [
                route('sitemap.pages'),
                route('sitemap.categories'),
                route('sitemap.brands'),
                route('sitemap.products'),
                route('sitemap.posts'),
            ];

            $items = '';
            foreach ($sitemaps as $loc) {
                $escaped = $this->escapeXml($loc);
                $items .= "  <sitemap>\n    <loc>{$escaped}</loc>\n  </sitemap>\n";
            }

            return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
                . "<sitemapindex xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n"
                . $items
                . "</sitemapindex>\n";
        });
    }

    public function pagesXml(): string
    {
        return Cache::remember('seo.sitemap.pages', self::CACHE_TTL_SECONDS, function () {
            $urls = [
                ['loc' => route('shop.index'), 'changefreq' => 'daily', 'priority' => '1.0'],
                ['loc' => route('shop.new-arrivals'), 'changefreq' => 'daily', 'priority' => '0.8'],
                ['loc' => route('shop.flash-sales'), 'changefreq' => 'daily', 'priority' => '0.8'],
                ['loc' => route('shop.all-brands'), 'changefreq' => 'weekly', 'priority' => '0.7'],
                ['loc' => route('page.about'), 'changefreq' => 'monthly', 'priority' => '0.5'],
                ['loc' => route('page.contact'), 'changefreq' => 'monthly', 'priority' => '0.5'],
                ['loc' => route('page.privacy'), 'changefreq' => 'yearly', 'priority' => '0.3'],
                ['loc' => route('page.terms'), 'changefreq' => 'yearly', 'priority' => '0.3'],
                ['loc' => route('page.shipping'), 'changefreq' => 'monthly', 'priority' => '0.4'],
            ];

            return $this->renderUrlSet($urls);
        });
    }

    public function categoriesXml(): string
    {
        return Cache::remember('seo.sitemap.categories', self::CACHE_TTL_SECONDS, function () {
            $urls = Category::query()
                ->where('is_active', true)
                ->where(function ($q) {
                    $q->whereNull('meta_robots')
                        ->orWhere('meta_robots', 'not like', 'noindex%');
                })
                ->orderBy('order')
                ->get(['slug', 'updated_at'])
                ->map(fn ($cat) => [
                    'loc' => route('shop.category', $cat->slug),
                    'lastmod' => $cat->updated_at?->toAtomString(),
                    'changefreq' => 'weekly',
                    'priority' => '0.8',
                ])
                ->all();

            return $this->renderUrlSet($urls);
        });
    }

    public function brandsXml(): string
    {
        return Cache::remember('seo.sitemap.brands', self::CACHE_TTL_SECONDS, function () {
            $urls = Brand::query()
                ->where('is_active', true)
                ->where(function ($q) {
                    $q->whereNull('meta_robots')
                        ->orWhere('meta_robots', 'not like', 'noindex%');
                })
                ->orderBy('order')
                ->get(['slug', 'updated_at'])
                ->map(fn ($brand) => [
                    'loc' => route('shop.brand', $brand->slug),
                    'lastmod' => $brand->updated_at?->toAtomString(),
                    'changefreq' => 'weekly',
                    'priority' => '0.7',
                ])
                ->all();

            return $this->renderUrlSet($urls);
        });
    }

    public function productsXml(): string
    {
        return Cache::remember('seo.sitemap.products', self::CACHE_TTL_SECONDS, function () {
            $urls = Product::query()
                ->where('is_active', true)
                ->where(function ($q) {
                    $q->whereNull('meta_robots')
                        ->orWhere('meta_robots', 'not like', 'noindex%');
                })
                ->latest('updated_at')
                ->get(['slug', 'updated_at'])
                ->map(fn ($product) => [
                    'loc' => route('shop.product.show', $product->slug),
                    'lastmod' => $product->updated_at?->toAtomString(),
                    'changefreq' => 'daily',
                    'priority' => '0.9',
                ])
                ->all();

            return $this->renderUrlSet($urls);
        });
    }

    public function postsXml(): string
    {
        return Cache::remember('seo.sitemap.posts', self::CACHE_TTL_SECONDS, function () {
            $urls = Blog::query()
                ->published()
                ->where(function ($q) {
                    $q->whereNull('meta_robots')
                        ->orWhere('meta_robots', 'not like', 'noindex%');
                })
                ->latest('updated_at')
                ->get(['slug', 'updated_at'])
                ->map(fn ($post) => [
                    'loc' => route('blog.show', $post->slug),
                    'lastmod' => $post->updated_at?->toAtomString(),
                    'changefreq' => 'weekly',
                    'priority' => '0.7',
                ])
                ->all();

            return $this->renderUrlSet($urls);
        });
    }

    /**
     * @param  array<int, array<string, string|null>>  $urls
     */
    private function renderUrlSet(array $urls): string
    {
        $entries = '';

        foreach ($urls as $item) {
            $entries .= "  <url>\n";
            $entries .= '    <loc>' . $this->escapeXml((string) $item['loc']) . "</loc>\n";
            if (!empty($item['lastmod'])) {
                $entries .= '    <lastmod>' . $this->escapeXml((string) $item['lastmod']) . "</lastmod>\n";
            }
            if (!empty($item['changefreq'])) {
                $entries .= '    <changefreq>' . $this->escapeXml((string) $item['changefreq']) . "</changefreq>\n";
            }
            if (!empty($item['priority'])) {
                $entries .= '    <priority>' . $this->escapeXml((string) $item['priority']) . "</priority>\n";
            }
            $entries .= "  </url>\n";
        }

        return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n"
            . "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n"
            . $entries
            . "</urlset>\n";
    }

    private function escapeXml(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }
}
