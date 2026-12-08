<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\Blog\StoreBlogRequest;
use App\Models\Blog;
use App\Models\Product;
use App\Services\ImageOptimizationService;
use App\Services\SchemaService;
use App\Services\SEOService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function __construct(
        protected SEOService $seo,
        protected SchemaService $schema,
        protected ImageOptimizationService $imageOptimizer
    ) {
    }

    public function index(Request $request)
    {
        $query = Blog::query()
            ->with('author:id,name')
            ->published()
            ->orderByDesc('published_at')
            ->orderByDesc('id');

        if ($request->filled('category')) {
            $query->where('category', $request->query('category'));
        }

        $blogs = $query->paginate(12)->withQueryString();
        $categories = Blog::published()->distinct()->pluck('category')->values();

        return Inertia::render('Shop/BlogIndex', [
            'blogs' => $blogs,
            'categories' => $categories,
            'activeCategory' => $request->query('category', ''),
            'seo' => $this->seo->forBlogIndex($request),
            'schemas' => [
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => 'Blog & Guides'],
                ]),
            ],
        ]);
    }

    public function show(Blog $blog)
    {
        abort_unless($blog->is_published, 404);

        $blog->loadMissing('author:id,name');

        $relatedPosts = Blog::published()
            ->where('id', '!=', $blog->id)
            ->latest('published_at')
            ->take(3)
            ->get(['id', 'title', 'slug', 'category', 'excerpt', 'featured_image', 'published_at']);

        $featuredProducts = Product::with(['category', 'brand', 'primaryImage', 'variants.primaryImage'])
            ->where('is_active', true)
            ->latest('id')
            ->take(4)
            ->get()
            ->each(fn ($p) => $p->setAppends(['price', 'old_price']));

        return Inertia::render('Shop/BlogShow', [
            'blog' => $blog,
            'relatedPosts' => $relatedPosts,
            'featuredProducts' => $featuredProducts,
            'seo' => $this->seo->forBlog($blog),
            'schemas' => [
                $this->schema->articleSchema($blog),
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => 'Blog', 'url' => route('blog.index')],
                    ['name' => $blog->title],
                ]),
            ],
        ]);
    }

    public function adminIndex(Request $request)
    {
        $query = Blog::with('author:id,name')->latest('id');

        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('slug', 'like', "%{$search}%")
                    ->orWhere('category', 'like', "%{$search}%");
            });
        }

        return Inertia::render('Blogs', [
            'blogs' => $query->paginate(15)->withQueryString(),
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(StoreBlogRequest $request)
    {
        $data = $request->validated();
        $data['author_id'] = Auth::id();
        $data['is_published'] = (bool) ($data['is_published'] ?? true);
        $data['published_at'] = $data['is_published'] ? now() : null;

        if ($request->hasFile('featured_image')) {
            $seoName = $data['slug'] ?? $data['title'];
            $data['featured_image'] = $this->imageOptimizer->storeOptimized(
                $request->file('featured_image'),
                'blogs',
                $seoName,
                1200
            );
        }

        Blog::create($data);

        return redirect()->back()->with('success', 'Article created successfully.');
    }

    public function update(StoreBlogRequest $request, Blog $blog)
    {
        $data = $request->validated();
        $isPublished = (bool) ($data['is_published'] ?? $blog->is_published);
        $data['is_published'] = $isPublished;
        if ($isPublished && !$blog->published_at) {
            $data['published_at'] = now();
        }

        if ($request->hasFile('featured_image')) {
            $this->deleteLocalImage($blog->featured_image);
            $seoName = $data['slug'] ?? $data['title'];
            $data['featured_image'] = $this->imageOptimizer->storeOptimized(
                $request->file('featured_image'),
                'blogs',
                $seoName,
                1200
            );
        }

        $blog->update($data);

        return redirect()->back()->with('success', 'Article updated successfully.');
    }

    public function destroy(Blog $blog)
    {
        $this->deleteLocalImage($blog->featured_image);
        $blog->delete();

        return redirect()->back()->with('success', 'Article deleted successfully.');
    }

    private function deleteLocalImage(?string $path): void
    {
        if (empty($path) || !str_starts_with($path, '/storage/')) {
            return;
        }

        $relative = ltrim(str_replace('/storage/', '', $path), '/');
        Storage::disk('public')->delete($relative);
    }
}
