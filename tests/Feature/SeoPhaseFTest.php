<?php

namespace Tests\Feature;

use App\Models\Blog;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class SeoPhaseFTest extends TestCase
{
    use RefreshDatabase;

    public function test_published_blog_renders_article_schema_and_appears_in_sitemap(): void
    {
        $published = Blog::create([
            'title' => 'Best Ceramic Coating Guide in Bangladesh',
            'slug' => 'best-ceramic-coating-guide',
            'category' => 'Buying Guide',
            'excerpt' => 'How to protect your car paint in Dhaka weather.',
            'content' => '<p>Full guide to 9H and 10H ceramic coatings.</p>',
            'is_published' => true,
            'published_at' => now(),
        ]);

        $draft = Blog::create([
            'title' => 'Draft Car Guide',
            'slug' => 'draft-car-guide',
            'category' => 'How-to Guide',
            'content' => '<p>Work in progress.</p>',
            'is_published' => false,
        ]);

        $this->get('/blog')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Shop/BlogIndex')
                ->has('blogs.data', 1)
                ->where('blogs.data.0.slug', $published->slug)
            );

        $this->get('/blog/' . $published->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Shop/BlogShow')
                ->where('seo.og.type', 'article')
                ->where('schemas.0.@type', 'Article')
                ->where('schemas.1.@type', 'BreadcrumbList')
            );

        $this->get('/blog/' . $draft->slug)->assertNotFound();

        $postsXml = $this->get('/sitemap-posts.xml')->assertOk()->getContent();
        $this->assertStringContainsString('/blog/best-ceramic-coating-guide', $postsXml);
        $this->assertStringNotContainsString('/blog/draft-car-guide', $postsXml);
    }

    public function test_admin_can_create_blog_post_with_seo_metadata(): void
    {
        $role = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        foreach (['product.view', 'product.create', 'product.edit', 'product.delete'] as $perm) {
            Permission::firstOrCreate(['name' => $perm, 'guard_name' => 'web']);
        }
        $role->syncPermissions(['product.view', 'product.create', 'product.edit', 'product.delete']);

        $admin = User::factory()->create();
        $admin->assignRole($role);

        $this->actingAs($admin)->post('/admin/blogs', [
            'title' => 'Best Dash Cams Under 10000 BDT',
            'category' => 'Buying Guide',
            'content' => '<p>Top dash cam picks for Bangladesh roads.</p>',
            'is_published' => true,
            'meta_title' => 'Best Dash Cams BD | CarMart',
            'meta_robots' => 'index, follow',
        ])->assertRedirect();

        $this->assertDatabaseHas('blogs', [
            'slug' => 'best-dash-cams-under-10000-bdt',
            'meta_title' => 'Best Dash Cams BD | CarMart',
            'is_published' => true,
        ]);
    }

    public function test_verified_product_reviews_feed_aggregate_rating_schema_without_fake_defaults(): void
    {
        $category = Category::create(['name' => 'Dash Cams', 'slug' => 'dash-cams', 'is_active' => true]);
        $product = Product::create([
            'category_id' => $category->id,
            'name' => '70mai Pro Plus',
            'slug' => '70mai-pro-plus',
            'product_type' => 'simple',
            'base_price' => 8900,
            'is_active' => true,
            'stock' => 10,
        ]);

        // Before any reviews: no aggregateRating in Product schema
        $this->get('/product/' . $product->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('reviewStats.count', 0)
                ->missing('schemas.0.aggregateRating')
            );

        $buyer = User::factory()->create(['name' => 'Rahim Buyer']);
        $order = Order::create([
            'user_id' => $buyer->id,
            'customer_name' => 'Rahim Buyer',
            'customer_phone' => '01700000000',
            'shipping_address' => 'Dhaka',
            'subtotal' => 8900,
            'total_amount' => 8900,
            'payment_method' => 'cod',
            'payment_status' => 'paid',
            'order_status' => 'completed',
            'status' => 'completed',
            'source' => 'online',
            'type' => 'sales',
            'order_date' => now(),
        ]);
        $order->items()->create([
            'product_id' => $product->id,
            'product_name' => $product->name,
            'quantity' => 1,
            'unit_price' => 8900,
            'total_price' => 8900,
        ]);

        $this->actingAs($buyer)
            ->post('/product/' . $product->slug . '/reviews', [
                'rating' => 5,
                'title' => 'Crystal clear night vision',
                'comment' => 'Works great on Dhaka highways.',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('product_reviews', [
            'product_id' => $product->id,
            'user_id' => $buyer->id,
            'rating' => 5,
            'is_verified_purchase' => true,
        ]);

        $this->get('/product/' . $product->slug)
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('reviewStats.count', 1)
                ->where('reviewStats.average', 5)
                ->where('schemas.0.aggregateRating.@type', 'AggregateRating')
                ->where('schemas.0.aggregateRating.ratingValue', '5.0')
                ->where('schemas.0.aggregateRating.reviewCount', 1)
            );
    }

    public function test_ga4_and_search_console_verification_tags_render_when_configured(): void
    {
        config([
            'services.seo.ga4_measurement_id' => 'G-TEST123456',
            'services.seo.gsc_verification' => 'google-verify-token',
            'services.seo.bing_verification' => 'bing-verify-token',
        ]);

        $html = $this->get('/')->assertOk()->getContent();

        $this->assertStringContainsString('<meta name="google-site-verification" content="google-verify-token">', $html);
        $this->assertStringContainsString('<meta name="msvalidate.01" content="bing-verify-token">', $html);
        $this->assertStringContainsString('https://www.googletagmanager.com/gtag/js?id=G-TEST123456', $html);
    }

    public function test_non_existent_route_renders_not_found_with_404_and_admin_can_manage_redirects(): void
    {
        $this->get('/non-existent-random-page')
            ->assertStatus(404)
            ->assertInertia(fn (Assert $page) => $page->component('NotFound'));

        $role = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        foreach (['product.view', 'product.edit', 'product.delete'] as $perm) {
            Permission::firstOrCreate(['name' => $perm, 'guard_name' => 'web']);
        }
        $role->syncPermissions(['product.view', 'product.edit', 'product.delete']);

        $admin = User::factory()->create();
        $admin->assignRole($role);

        $this->actingAs($admin)
            ->post('/admin/redirects', [
                'source_path' => 'legacy-promo',
                'target_path' => 'flash-sales',
                'status_code' => 301,
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('redirects', [
            'source_path' => '/legacy-promo',
            'target_path' => '/flash-sales',
            'status_code' => 301,
            'is_active' => true,
        ]);

        $this->get('/legacy-promo')
            ->assertStatus(301)
            ->assertRedirect('/flash-sales');
    }
}
