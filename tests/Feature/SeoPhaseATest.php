<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SeoPhaseATest extends TestCase
{
    use RefreshDatabase;

    public function test_static_trust_and_policy_pages_return_ok(): void
    {
        $paths = [
            '/about-us' => 'About Us',
            '/contact-us' => 'Contact Us',
            '/privacy-policy' => 'Privacy Policy',
            '/terms-and-conditions' => 'Terms & Conditions',
            '/shipping-and-return-policy' => 'Shipping & Return Policy',
        ];

        foreach ($paths as $path => $title) {
            $this->get($path)
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page
                    ->component('Shop/StaticPage')
                    ->where('page.title', $title)
                );
        }
    }

    public function test_inactive_product_category_and_brand_return_not_found(): void
    {
        $activeCategory = Category::create([
            'name' => 'Interior Accessories',
            'slug' => 'interior-accessories',
            'is_active' => true,
        ]);

        $inactiveCategory = Category::create([
            'name' => 'Hidden Category',
            'slug' => 'hidden-category',
            'is_active' => false,
        ]);

        $inactiveBrand = Brand::create([
            'name' => 'Hidden Brand',
            'slug' => 'hidden-brand',
            'is_active' => false,
        ]);

        $inactiveProduct = Product::create([
            'category_id' => $activeCategory->id,
            'name' => 'Inactive Car Cover',
            'slug' => 'inactive-car-cover',
            'product_type' => 'simple',
            'base_price' => 1500,
            'is_active' => false,
            'stock' => 5,
        ]);

        $this->get('/category/' . $inactiveCategory->slug)->assertNotFound();
        $this->get('/brand/' . $inactiveBrand->slug)->assertNotFound();
        $this->get('/product/' . $inactiveProduct->slug)->assertNotFound();
    }

    public function test_active_product_returns_ok_and_category_hides_inactive_products(): void
    {
        $category = Category::create([
            'name' => 'LED Lights',
            'slug' => 'led-lights',
            'is_active' => true,
        ]);

        $activeProduct = Product::create([
            'category_id' => $category->id,
            'name' => 'Active LED Headlight',
            'slug' => 'active-led-headlight',
            'product_type' => 'simple',
            'base_price' => 2500,
            'is_active' => true,
            'stock' => 10,
        ]);

        Product::create([
            'category_id' => $category->id,
            'name' => 'Draft LED Headlight',
            'slug' => 'draft-led-headlight',
            'product_type' => 'simple',
            'base_price' => 2000,
            'is_active' => false,
            'stock' => 10,
        ]);

        $this->get('/product/' . $activeProduct->slug)->assertOk();

        $this->get('/category/' . $category->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('CategoryPage')
                ->has('products.data', 1)
                ->where('products.data.0.slug', $activeProduct->slug)
            );
    }

    public function test_robots_txt_contains_disallow_rules(): void
    {
        $response = $this->get('/robots.txt')->assertOk();
        $robots = $response->getContent();

        $this->assertNotFalse($robots);
        $this->assertStringContainsString('User-agent: *', $robots);
        $this->assertStringContainsString('Disallow: /admin/', $robots);
        $this->assertStringContainsString('Disallow: /cart', $robots);
        $this->assertStringContainsString('Disallow: /checkout', $robots);
        $this->assertStringContainsString('Disallow: /search', $robots);
        $this->assertStringContainsString('Sitemap: ' . route('sitemap.index'), $robots);
    }
}
