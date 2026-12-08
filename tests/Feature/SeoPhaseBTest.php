<?php

namespace Tests\Feature;

use App\Models\Brand;
use App\Models\Category;
use App\Models\Product;
use App\Models\Redirect;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;
use Tests\TestCase;

class SeoPhaseBTest extends TestCase
{
    use RefreshDatabase;

    private function createAdminUser(): User
    {
        $role = Role::firstOrCreate(['name' => 'admin', 'guard_name' => 'web']);
        $permissions = [
            'product.view', 'product.create', 'product.edit',
            'category.view', 'category.create', 'category.edit',
            'brand.view', 'brand.create', 'brand.edit',
        ];

        foreach ($permissions as $perm) {
            Permission::firstOrCreate(['name' => $perm, 'guard_name' => 'web']);
        }
        $role->syncPermissions($permissions);

        $user = User::factory()->create();
        $user->assignRole($role);

        return $user;
    }

    public function test_models_enforce_unique_slugs_and_record_redirects_on_slug_change(): void
    {
        $category = Category::create(['name' => 'Interior Mods', 'is_active' => true]);
        $duplicateCategory = Category::create(['name' => 'Interior-Mods!', 'is_active' => true]);
        $this->assertSame('interior-mods', $category->slug);
        $this->assertSame('interior-mods-1', $duplicateCategory->slug);

        $brand = Brand::create(['name' => 'Meguiars', 'is_active' => true]);
        $duplicateBrand = Brand::create(['name' => 'Meguiars!', 'is_active' => true]);
        $this->assertSame('meguiars', $brand->slug);
        $this->assertSame('meguiars-1', $duplicateBrand->slug);

        $product1 = Product::create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => 'Ceramic Wax',
            'product_type' => 'simple',
            'base_price' => 1200,
            'is_active' => true,
        ]);
        $product2 = Product::create([
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => 'Ceramic Wax',
            'product_type' => 'simple',
            'base_price' => 1400,
            'is_active' => true,
        ]);

        $this->assertSame('ceramic-wax', $product1->slug);
        $this->assertSame('ceramic-wax-1', $product2->slug);

        // Changing slugs records 301 redirects
        $product1->update(['slug' => 'premium-ceramic-wax']);
        $category->update(['slug' => 'car-interior-mods']);
        $brand->update(['slug' => 'meguiars-bd']);

        $this->assertDatabaseHas('redirects', [
            'source_path' => '/product/ceramic-wax',
            'target_path' => '/product/premium-ceramic-wax',
            'status_code' => 301,
            'is_active' => true,
        ]);
        $this->assertDatabaseHas('redirects', [
            'source_path' => '/category/interior-mods',
            'target_path' => '/category/car-interior-mods',
            'status_code' => 301,
        ]);
        $this->assertDatabaseHas('redirects', [
            'source_path' => '/brand/meguiars',
            'target_path' => '/brand/meguiars-bd',
            'status_code' => 301,
        ]);

        // Reverting slug removes stale reverse redirect to prevent redirect loops
        $product1->update(['slug' => 'ceramic-wax']);
        $this->assertDatabaseHas('redirects', [
            'source_path' => '/product/premium-ceramic-wax',
            'target_path' => '/product/ceramic-wax',
        ]);
        $this->assertSame(0, Redirect::where('source_path', '/product/ceramic-wax')->count());
    }

    public function test_admin_can_save_seo_metadata_for_product_category_and_brand(): void
    {
        $admin = $this->createAdminUser();

        $this->actingAs($admin)->post('/categories', [
            'name' => 'Dash Cameras',
            'slug' => 'dash-cameras',
            'is_active' => true,
            'meta_title' => 'Dash Camera Price in Bangladesh | CarMart',
            'meta_description' => 'Buy genuine 4K car dash cameras in Bangladesh.',
            'canonical_url' => 'https://carmart.bd/category/dash-cameras',
            'meta_robots' => 'index, follow',
            'og_title' => 'Dash Cameras BD',
            'og_description' => 'Top dash cams for cars.',
        ])->assertRedirect();

        $category = Category::where('slug', 'dash-cameras')->firstOrFail();
        $this->assertSame('Dash Camera Price in Bangladesh | CarMart', $category->meta_title);
        $this->assertSame('index, follow', $category->meta_robots);

        $this->actingAs($admin)->post('/brands', [
            'name' => '70mai',
            'slug' => '70mai',
            'is_active' => true,
            'meta_title' => '70mai Dash Cam Bangladesh | CarMart',
            'meta_robots' => 'noindex, follow',
        ])->assertRedirect();

        $brand = Brand::where('slug', '70mai')->firstOrFail();
        $this->assertSame('70mai Dash Cam Bangladesh | CarMart', $brand->meta_title);
        $this->assertSame('noindex, follow', $brand->meta_robots);

        $this->actingAs($admin)->post('/products', [
            'category_id' => $category->id,
            'brand_id' => $brand->id,
            'name' => '70mai A500S Dash Cam',
            'slug' => '70mai-a500s-dash-cam',
            'product_type' => 'simple',
            'base_price' => 8500,
            'is_active' => true,
            'meta_title' => '70mai A500S Price in BD | CarMart',
            'meta_description' => '70mai A500S Pro Plus+ dual channel dash cam.',
            'canonical_url' => 'https://carmart.bd/product/70mai-a500s-dash-cam',
            'meta_robots' => 'index, follow',
            'og_title' => '70mai A500S',
            'og_description' => 'Best dual dash cam in BD.',
        ])->assertRedirect(route('products.index'));

        $product = Product::where('slug', '70mai-a500s-dash-cam')->firstOrFail();
        $this->assertSame('70mai A500S Price in BD | CarMart', $product->meta_title);
        $this->assertSame('https://carmart.bd/product/70mai-a500s-dash-cam', $product->canonical_url);
    }

    public function test_invalid_meta_robots_and_canonical_url_are_rejected(): void
    {
        $admin = $this->createAdminUser();
        $category = Category::create(['name' => 'Lights', 'is_active' => true]);

        $this->actingAs($admin)->post('/products', [
            'category_id' => $category->id,
            'name' => 'LED Bulb',
            'product_type' => 'simple',
            'base_price' => 900,
            'meta_robots' => 'invalid-directive',
            'canonical_url' => 'not-a-valid-url',
        ])->assertSessionHasErrors(['meta_robots', 'canonical_url']);
    }
}
