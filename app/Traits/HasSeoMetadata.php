<?php

namespace App\Traits;

use App\Models\Redirect;
use App\Services\SitemapService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Str;

/**
 * Shared slug uniqueness, automatic 301 redirect history on slug changes,
 * and SEO metadata casting for storefront catalog models.
 */
trait HasSeoMetadata
{
    public static function bootHasSeoMetadata(): void
    {
        static::saving(function ($model) {
            $source = !empty($model->slug) ? $model->slug : $model->name;
            $base = Str::slug((string) $source);

            if ($base === '') {
                $base = 'item';
            }

            $slug = $base;
            $suffix = 1;

            while (
                static::where('slug', $slug)
                    ->when($model->exists, fn ($q) => $q->where($model->getKeyName(), '!=', $model->getKey()))
                    ->exists()
            ) {
                $slug = "{$base}-{$suffix}";
                $suffix++;
            }

            $model->slug = $slug;
        });

        static::updating(function ($model) {
            if (!$model->isDirty('slug')) {
                return;
            }

            $oldSlug = $model->getOriginal('slug');
            $newSlug = $model->slug;

            if (empty($oldSlug) || empty($newSlug) || $oldSlug === $newSlug) {
                return;
            }

            if (!Schema::hasTable('redirects')) {
                return;
            }

            $prefix = static::seoPathPrefix();
            $sourcePath = $prefix . ltrim($oldSlug, '/');
            $targetPath = $prefix . ltrim($newSlug, '/');

            // Remove any stale redirect pointing from the new path to avoid redirect loops.
            Redirect::where('source_path', $targetPath)->delete();

            Redirect::updateOrCreate(
                ['source_path' => $sourcePath],
                [
                    'target_path' => $targetPath,
                    'status_code' => 301,
                    'is_active' => true,
                ]
            );
        });

        static::saved(function () {
            SitemapService::clearCache();
            Cache::forget('seo.nav.categories');
            Cache::forget('seo.home.catalog');
        });
        static::deleted(function () {
            SitemapService::clearCache();
            Cache::forget('seo.nav.categories');
            Cache::forget('seo.home.catalog');
        });
    }

    public function initializeHasSeoMetadata(): void
    {
        $this->mergeCasts([
            'schema_data' => 'array',
        ]);
    }

    /**
     * Route prefix used when recording slug-change 301 redirects (e.g. '/product/').
     */
    abstract protected static function seoPathPrefix(): string;
}
