<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Blog;
use App\Models\Product;
use App\Models\Category;
use App\Models\Brand;
use App\Models\Wishlist;
use App\Services\SchemaService;
use App\Services\SEOService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class ShopController extends Controller
{
    public function __construct(
        protected SEOService $seo,
        protected SchemaService $schema
    ) {
    }

    public function index()
    {
        $catalog = Cache::remember('seo.home.catalog', 300, function () {
            $baseQuery = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
                ->where('is_active', true);

            $flashSaleProducts = (clone $baseQuery)
                ->orderByDesc('stock')
                ->latest('id')
                ->take(6)
                ->get()
                ->each(fn ($p) => $p->setAppends(['price', 'old_price']));

            $newArrivals = (clone $baseQuery)
                ->latest('id')
                ->take(10)
                ->get()
                ->each(fn ($p) => $p->setAppends(['price', 'old_price']));

            $youMayLike = (clone $baseQuery)
                ->orderBy('id')
                ->take(12)
                ->get()
                ->each(fn ($p) => $p->setAppends(['price', 'old_price']));

            $categories = Category::with('children.children')
                ->withCount(['products' => fn ($q) => $q->where('is_active', true)])
                ->whereNull('parent_id')
                ->where('is_active', true)
                ->orderBy('order')
                ->get();

            $brands = Brand::where('is_active', true)->orderBy('order')->take(20)->get();

            $latestBlogs = Blog::query()
                ->with('author:id,name')
                ->published()
                ->orderByDesc('published_at')
                ->orderByDesc('id')
                ->take(3)
                ->get(['id', 'author_id', 'title', 'slug', 'category', 'excerpt', 'featured_image', 'published_at']);

            return compact('flashSaleProducts', 'newArrivals', 'youMayLike', 'categories', 'brands', 'latestBlogs');
        });

        $flashSaleProducts = $catalog['flashSaleProducts']->map(fn ($p) => clone $p);
        $newArrivals = $catalog['newArrivals']->map(fn ($p) => clone $p);
        $youMayLike = $catalog['youMayLike']->map(fn ($p) => clone $p);

        if (Auth::check()) {
            $wishlistedIds = Wishlist::where('user_id', Auth::id())->pluck('product_id')->flip();
            foreach ([$flashSaleProducts, $newArrivals, $youMayLike] as $collection) {
                $collection->each(fn ($p) => $p->is_wishlisted = $wishlistedIds->has($p->id));
            }
        }

        return Inertia::render('Index', [
            'flashSaleProducts' => $flashSaleProducts,
            'newArrivals' => $newArrivals,
            'youMayLike' => $youMayLike,
            'categories' => $catalog['categories'],
            'brands' => $catalog['brands'],
            'latestBlogs' => $catalog['latestBlogs'],
            'seo' => $this->seo->forHome(),
            'schemas' => [
                $this->schema->organizationSchema(),
                $this->schema->websiteSchema(),
            ],
        ]);
    }

    public function newArrivals(Request $request)
    {
        $products = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('is_active', true)
            ->latest()
            ->paginate(24);

        $products->each(function ($p) {
            $p->setAppends(['price', 'old_price']);
            if (Auth::check()) {
                $p->is_wishlisted = $p->wishlists()->where('user_id', Auth::id())->exists();
            }
        });

        return Inertia::render('NewArrivalsPage', [
            'products' => $products,
            'seo' => $this->seo->forCollection(
                'New Arrivals | CarMart',
                'Discover the latest car accessories, interior upgrades, and detailing care at CarMart Bangladesh.',
                route('shop.new-arrivals'),
                $request
            ),
            'schemas' => [
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => 'New Arrivals'],
                ]),
            ],
        ]);
    }

    public function allBrands()
    {
        $brands = Brand::where('is_active', true)
            ->withCount(['products' => fn ($q) => $q->where('is_active', true)])
            ->orderBy('order')
            ->get();

        return Inertia::render('BrandsPage', [
            'brands' => $brands,
            'seo' => $this->seo->build([
                'title' => 'Official Partners & Brands | CarMart',
                'description' => 'Explore authentic automotive accessory and car care brands available at CarMart Bangladesh.',
                'canonical' => route('shop.all-brands'),
            ]),
            'schemas' => [
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => 'Brands'],
                ]),
            ],
        ]);
    }

    public function brandProducts(Brand $brand, Request $request)
    {
        abort_unless($brand->is_active, 404);

        $query = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('brand_id', $brand->id)
            ->where('is_active', true);

        // Filter by Price
        if ($request->has('min_price')) {
            $query->where('base_price', '>=', $request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('base_price', '<=', $request->max_price);
        }

        // Sorting
        $sort = $request->get('sort', 'default');
        if ($sort === 'price_low') {
            $query->orderBy('base_price', 'asc');
        } elseif ($sort === 'price_high') {
            $query->orderBy('base_price', 'desc');
        } elseif ($sort === 'newest') {
            $query->latest();
        }

        $products = $query->paginate(24)->withQueryString();

        $products->each(function ($p) {
            $p->setAppends(['price', 'old_price']);
            if (Auth::check()) {
                $p->is_wishlisted = $p->wishlists()->where('user_id', Auth::id())->exists();
            }
        });

        return Inertia::render('Shop/BrandProductsPage', [
            'brand' => $brand,
            'products' => $products,
            'filters' => $request->only(['min_price', 'max_price', 'sort']),
            'seo' => $this->seo->forBrand($brand, $request),
            'schemas' => [
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => 'Brands', 'url' => route('shop.all-brands')],
                    ['name' => $brand->name],
                ]),
            ],
        ]);
    }

    public function flashSales(Request $request)
    {
        $products = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('is_active', true)
            ->inRandomOrder()
            ->paginate(24);

        $products->each(function ($p) {
            $p->setAppends(['price', 'old_price']);
            if (Auth::check()) {
                $p->is_wishlisted = $p->wishlists()->where('user_id', Auth::id())->exists();
            }
        });

        return Inertia::render('Shop/FlashSalePage', [
            'products' => $products,
            'seo' => $this->seo->forCollection(
                'Flash Sale | CarMart',
                'Shop limited-time car accessory deals and discounts in Bangladesh at CarMart.',
                route('shop.flash-sales'),
                $request
            ),
            'schemas' => [
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => 'Flash Sale'],
                ]),
            ],
        ]);
    }

    public function categoryProducts(Category $category, Request $request)
    {
        abort_unless($category->is_active, 404);

        $query = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('category_id', $category->id)
            ->where('is_active', true);

        // Filter by Price
        if ($request->has('min_price')) {
            $query->where('base_price', '>=', $request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('base_price', '<=', $request->max_price);
        }

        // Filter by Brand
        if ($request->has('brands')) {
            $brandIds = explode(',', $request->brands);
            $query->whereIn('brand_id', $brandIds);
        }

        // Sorting
        $sort = $request->get('sort', 'default');
        if ($sort === 'price_low') {
            $query->orderBy('base_price', 'asc');
        } elseif ($sort === 'price_high') {
            $query->orderBy('base_price', 'desc');
        } elseif ($sort === 'newest') {
            $query->latest();
        }

        $products = $query->paginate(24)->withQueryString();

        $products->each(function ($p) {
            $p->setAppends(['price', 'old_price']);
            if (Auth::check()) {
                $p->is_wishlisted = $p->wishlists()->where('user_id', Auth::id())->exists();
            }
        });

        $brands = Brand::where('is_active', true)
            ->whereHas('products', function ($q) use ($category) {
                $q->where('category_id', $category->id)->where('is_active', true);
            })->get();

        $category->loadMissing('parent');

        $breadcrumbs = [['name' => 'Home', 'url' => route('shop.index')]];
        if ($category->parent) {
            $breadcrumbs[] = [
                'name' => $category->parent->name,
                'url' => route('shop.category', $category->parent->slug),
            ];
        }
        $breadcrumbs[] = ['name' => $category->name];

        return Inertia::render('CategoryPage', [
            'category' => $category,
            'products' => $products,
            'brands' => $brands,
            'filters' => $request->only(['min_price', 'max_price', 'brands', 'sort']),
            'seo' => $this->seo->forCategory($category, $request),
            'schemas' => [
                $this->schema->breadcrumbSchema($breadcrumbs),
            ],
        ]);
    }

    public function show(Product $product)
    {
        abort_unless($product->is_active, 404);

        $product->load([
            'category',
            'brand',
            'variants.attributeValues.attribute',
            'variants.primaryImage',
            'images',
            'primaryImage',
            'approvedReviews.user:id,name',
        ]);
        $product->setAppends(['price', 'old_price']);

        if (Auth::check()) {
            $product->is_wishlisted = $product->wishlists()->where('user_id', Auth::id())->exists();
        }

        $relatedProducts = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('category_id', $product->category_id)
            ->where('id', '!=', $product->id)
            ->where('is_active', true)
            ->take(6)
            ->get();

        // Fallback: if not enough related products, fill with products from same brand
        if ($relatedProducts->count() < 4 && $product->brand_id) {
            $existingIds = $relatedProducts->pluck('id')->push($product->id);
            $brandFallback = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
                ->where('brand_id', $product->brand_id)
                ->whereNotIn('id', $existingIds)
                ->where('is_active', true)
                ->take(6 - $relatedProducts->count())
                ->get();
            $relatedProducts = $relatedProducts->merge($brandFallback);
        }

        $relatedProducts->each(function ($p) {
            $p->setAppends(['price', 'old_price']);
            if (Auth::check()) {
                $p->is_wishlisted = $p->wishlists()->where('user_id', Auth::id())->exists();
            }
        });


        $breadcrumbs = [['name' => 'Home', 'url' => route('shop.index')]];
        if ($product->category) {
            $breadcrumbs[] = [
                'name' => $product->category->name,
                'url' => route('shop.category', $product->category->slug),
            ];
        }
        $breadcrumbs[] = ['name' => $product->name];

        $reviews = $product->approvedReviews->map(fn ($r) => [
            'id' => $r->id,
            'rating' => $r->rating,
            'title' => $r->title,
            'comment' => $r->comment,
            'is_verified_purchase' => $r->is_verified_purchase,
            'author' => $r->user?->name ?? 'Customer',
            'created_at' => $r->created_at?->toFormattedDateString(),
        ])->values();

        $reviewStats = [
            'count' => $reviews->count(),
            'average' => $reviews->count() > 0 ? round((float) $reviews->avg('rating'), 1) : null,
        ];

        return Inertia::render('ProductDetails', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
            'reviews' => $reviews,
            'reviewStats' => $reviewStats,
            'seo' => $this->seo->forProduct($product),
            'schemas' => [
                $this->schema->productSchema($product),
                $this->schema->breadcrumbSchema($breadcrumbs),
            ],
        ]);
    }

    public function search(Request $request)
    {
        $query = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('is_active', true);

        // Search by keyword
        if ($request->has('q')) {
            $searchTerm = $request->q;
            $query->where(function ($q) use ($searchTerm) {
                $q->where('name', 'like', "%{$searchTerm}%")
                    ->orWhere('description', 'like', "%{$searchTerm}%");
            });
        }

        // Filter by Category
        if ($request->has('category')) {
            $category = Category::where('slug', $request->category)->first();
            if ($category) {
                $query->where('category_id', $category->id);
            }
        }

        // Filter by Price
        if ($request->has('min_price')) {
            $query->where('base_price', '>=', $request->min_price);
        }
        if ($request->has('max_price')) {
            $query->where('base_price', '<=', $request->max_price);
        }

        // Filter by Brand
        if ($request->has('brands')) {
            $brandIds = explode(',', $request->brands);
            $query->whereIn('brand_id', $brandIds);
        }

        // Sorting
        $sort = $request->get('sort', 'default');
        if ($sort === 'price_low') {
            $query->orderBy('base_price', 'asc');
        } elseif ($sort === 'price_high') {
            $query->orderBy('base_price', 'desc');
        } elseif ($sort === 'newest') {
            $query->latest();
        }

        $products = $query->paginate(24)->withQueryString();

        $products->each(function ($p) {
            $p->setAppends(['price', 'old_price']);
            if (Auth::check()) {
                $p->is_wishlisted = $p->wishlists()->where('user_id', Auth::id())->exists();
            }
        });

        return Inertia::render('SearchPage', [
            'products' => $products,
            'searchTerm' => $request->get('q', ''),
            'filterCategories' => Category::where('is_active', true)->orderBy('order')->get(),
            'brands' => Brand::where('is_active', true)->orderBy('order')->get(),
            'filters' => $request->only(['min_price', 'max_price', 'brands', 'sort', 'category']),
            'seo' => $this->seo->forSearch((string) $request->get('q', ''), $request),
            'schemas' => [],
        ]);
    }
}
