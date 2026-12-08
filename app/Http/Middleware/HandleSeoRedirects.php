<?php

namespace App\Http\Middleware;

use App\Models\Redirect;
use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\HttpFoundation\Response;

class HandleSeoRedirects
{
    private const SKIP_PREFIXES = [
        '/admin',
        '/dashboard',
        '/api',
        '/storage',
        '/build',
        '/sitemap',
        '/robots.txt',
        '/up',
    ];

    public function handle(Request $request, Closure $next): Response
    {
        if (!$request->isMethod('GET') && !$request->isMethod('HEAD')) {
            return $next($request);
        }

        $path = '/' . ltrim($request->path(), '/');

        foreach (self::SKIP_PREFIXES as $prefix) {
            if (str_starts_with($path, $prefix)) {
                return $next($request);
            }
        }

        if (!Schema::hasTable('redirects')) {
            return $next($request);
        }

        $redirect = Redirect::query()
            ->where('source_path', $path)
            ->where('is_active', true)
            ->first();

        if (!$redirect) {
            return $next($request);
        }

        $redirect->increment('hits');

        if ($redirect->status_code === 410 || empty($redirect->target_path)) {
            abort(410);
        }

        return redirect($redirect->target_path, $redirect->status_code ?: 301);
    }
}
