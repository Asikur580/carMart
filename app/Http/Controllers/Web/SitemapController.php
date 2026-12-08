<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Services\SitemapService;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __construct(protected SitemapService $sitemaps)
    {
    }

    public function index(): Response
    {
        return $this->xmlResponse($this->sitemaps->indexXml());
    }

    public function pages(): Response
    {
        return $this->xmlResponse($this->sitemaps->pagesXml());
    }

    public function categories(): Response
    {
        return $this->xmlResponse($this->sitemaps->categoriesXml());
    }

    public function brands(): Response
    {
        return $this->xmlResponse($this->sitemaps->brandsXml());
    }

    public function products(): Response
    {
        return $this->xmlResponse($this->sitemaps->productsXml());
    }

    public function posts(): Response
    {
        return $this->xmlResponse($this->sitemaps->postsXml());
    }

    public function robots(): Response
    {
        if (app()->environment('staging')) {
            return response("User-agent: *\nDisallow: /\n", 200, [
                'Content-Type' => 'text/plain; charset=UTF-8',
            ]);
        }

        $lines = [
            'User-agent: *',
            'Disallow: /admin/',
            'Disallow: /dashboard/',
            'Disallow: /pos/',
            'Disallow: /cart',
            'Disallow: /checkout',
            'Disallow: /my-account',
            'Disallow: /wishlist',
            'Disallow: /login',
            'Disallow: /register',
            'Disallow: /search',
            'Disallow: /notifications',
            'Disallow: /profile',
            'Disallow: /settings',
            '',
            'Sitemap: ' . route('sitemap.index'),
        ];

        return response(implode("\n", $lines) . "\n", 200, [
            'Content-Type' => 'text/plain; charset=UTF-8',
        ]);
    }

    private function xmlResponse(string $xml): Response
    {
        return response($xml, 200, [
            'Content-Type' => 'application/xml; charset=UTF-8',
        ]);
    }
}
