<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Str;

class SchemaService
{
    public function organizationSchema(): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            'name' => 'CarMart',
            'url' => route('shop.index'),
            'email' => 'contactcarmart@gmail.com',
            'address' => [
                '@type' => 'PostalAddress',
                'streetAddress' => 'Nikunja-2, Khilkhet',
                'addressLocality' => 'Dhaka',
                'postalCode' => '1229',
                'addressCountry' => 'BD',
            ],
        ];
    }

    public function websiteSchema(): array
    {
        return [
            '@context' => 'https://schema.org',
            '@type' => 'WebSite',
            'name' => 'CarMart',
            'url' => route('shop.index'),
            'potentialAction' => [
                '@type' => 'SearchAction',
                'target' => route('shop.search') . '?q={search_term_string}',
                'query-input' => 'required name=search_term_string',
            ],
        ];
    }

    /**
     * @param  array<int, array{name: string, url?: string|null}>  $items
     * @return array<string, mixed>
     */
    public function breadcrumbSchema(array $items): array
    {
        $listItems = [];

        foreach (array_values($items) as $index => $item) {
            $entry = [
                '@type' => 'ListItem',
                'position' => $index + 1,
                'name' => $item['name'],
            ];

            if (!empty($item['url'])) {
                $entry['item'] = $item['url'];
            }

            $listItems[] = $entry;
        }

        return [
            '@context' => 'https://schema.org',
            '@type' => 'BreadcrumbList',
            'itemListElement' => $listItems,
        ];
    }

    public function productSchema(Product $product): array
    {
        $productUrl = $product->canonical_url ?: route('shop.product.show', $product->slug);

        $images = $product->images
            ->pluck('image_path')
            ->filter()
            ->map(fn ($path) => $this->toAbsoluteUrl($path))
            ->values()
            ->all();

        if (empty($images) && $product->primaryImage?->image_path) {
            $images[] = $this->toAbsoluteUrl($product->primaryImage->image_path);
        }

        $description = trim((string) preg_replace(
            '/\s+/',
            ' ',
            html_entity_decode(strip_tags((string) ($product->description ?: $product->name)), ENT_QUOTES | ENT_HTML5, 'UTF-8')
        ));

        $schema = [
            '@context' => 'https://schema.org',
            '@type' => 'Product',
            'name' => $product->name,
            'description' => Str::limit($description, 500, ''),
            'url' => $productUrl,
        ];

        if (!empty($images)) {
            $schema['image'] = $images;
        }

        if (!empty($product->sku)) {
            $schema['sku'] = $product->sku;
        }

        if ($product->brand) {
            $schema['brand'] = [
                '@type' => 'Brand',
                'name' => $product->brand->name,
            ];
        }

        $schema['offers'] = $this->buildProductOffers($product, $productUrl);

        if (is_array($product->schema_data) && !empty($product->schema_data)) {
            $schema = array_merge($schema, $product->schema_data);
        }

        return $schema;
    }

    private function buildProductOffers(Product $product, string $productUrl): array
    {
        if ($product->product_type === 'variant' && $product->variants->isNotEmpty()) {
            $activeVariants = $product->variants->filter(fn ($v) => $v->is_active !== false);
            $pool = $activeVariants->isNotEmpty() ? $activeVariants : $product->variants;

            $prices = $pool->pluck('price')->map(fn ($p) => (float) $p)->filter(fn ($p) => $p > 0);
            $totalStock = $pool->sum('stock');
            $availability = $totalStock > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock';

            if ($prices->isNotEmpty() && $prices->min() !== $prices->max()) {
                return [
                    '@type' => 'AggregateOffer',
                    'url' => $productUrl,
                    'priceCurrency' => 'BDT',
                    'lowPrice' => number_format((float) $prices->min(), 2, '.', ''),
                    'highPrice' => number_format((float) $prices->max(), 2, '.', ''),
                    'offerCount' => $pool->count(),
                    'availability' => $availability,
                ];
            }

            $price = $prices->isNotEmpty() ? (float) $prices->min() : (float) $product->price;

            return [
                '@type' => 'Offer',
                'url' => $productUrl,
                'priceCurrency' => 'BDT',
                'price' => number_format($price, 2, '.', ''),
                'availability' => $availability,
                'itemCondition' => 'https://schema.org/NewCondition',
            ];
        }

        return [
            '@type' => 'Offer',
            'url' => $productUrl,
            'priceCurrency' => 'BDT',
            'price' => number_format((float) $product->price, 2, '.', ''),
            'availability' => $product->stock > 0
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            'itemCondition' => 'https://schema.org/NewCondition',
        ];
    }

    private function toAbsoluteUrl(string $path): string
    {
        if (Str::startsWith($path, ['http://', 'https://'])) {
            return $path;
        }

        return url($path);
    }
}
