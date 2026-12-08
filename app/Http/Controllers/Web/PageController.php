<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Services\SchemaService;
use App\Services\SEOService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class PageController extends Controller
{
    private const ROUTE_NAMES = [
        'about-us' => 'page.about',
        'contact-us' => 'page.contact',
        'privacy-policy' => 'page.privacy',
        'terms-and-conditions' => 'page.terms',
        'shipping-and-return-policy' => 'page.shipping',
    ];

    public function __construct(
        protected SEOService $seo,
        protected SchemaService $schema
    ) {
    }

    /**
     * Render storefront trust, informational, and policy pages from a central definition table.
     */
    public function show(Request $request)
    {
        $slug = trim($request->path(), '/');
        $pages = $this->pageCatalog();

        abort_unless(isset($pages[$slug]), 404);

        $page = $pages[$slug];
        $routeName = self::ROUTE_NAMES[$slug];

        return Inertia::render('Shop/StaticPage', [
            'page' => [
                'slug' => $slug,
                ...$page,
            ],
            'seo' => $this->seo->forStaticPage($page, $routeName),
            'schemas' => [
                $this->schema->breadcrumbSchema([
                    ['name' => 'Home', 'url' => route('shop.index')],
                    ['name' => $page['title']],
                ]),
            ],
        ]);
    }

    /**
     * Central catalog of static informational and policy pages.
     *
     * @return array<string, array<string, mixed>>
     */
    private function pageCatalog(): array
    {
        return [
            'about-us' => [
                'title' => 'About Us',
                'metaTitle' => 'About CarMart | Trusted Car Accessories Store in Bangladesh',
                'subtitle' => 'Your trusted destination for genuine car accessories, detailing products, and ceramic coating services in Bangladesh.',
                'sections' => [
                    [
                        'heading' => 'Who We Are',
                        'body' => 'CarMart is a Bangladesh-based automotive accessories and care store committed to delivering authentic products, transparent pricing, and dependable customer support.',
                    ],
                    [
                        'heading' => 'What We Offer',
                        'body' => 'From interior & exterior car accessories, LED lighting, and dash cameras to detailing care and professional ceramic coating services, we curate quality items for everyday drivers and car enthusiasts.',
                    ],
                    [
                        'heading' => 'Why Choose CarMart',
                        'body' => 'We focus on genuine product sourcing, clear warranty guidance, nationwide delivery across Bangladesh, and responsive after-sales support from our Dhaka hub.',
                    ],
                ],
            ],
            'contact-us' => [
                'title' => 'Contact Us',
                'metaTitle' => 'Contact CarMart | Customer Support & Store Location in Dhaka',
                'subtitle' => 'Reach out to our team for product inquiries, order support, or service bookings.',
                'sections' => [
                    [
                        'heading' => 'Store Location',
                        'body' => 'Nikunja-2, Khilkhet, Dhaka-1229, Bangladesh.',
                    ],
                    [
                        'heading' => 'Email Support',
                        'body' => 'For product questions, order updates, or warranty assistance, email us at contactcarmart@gmail.com.',
                    ],
                    [
                        'heading' => 'Service & Order Hours',
                        'body' => 'Our customer support team responds to inquiries daily during business hours to help you choose the right accessories for your vehicle.',
                    ],
                ],
            ],
            'privacy-policy' => [
                'title' => 'Privacy Policy',
                'metaTitle' => 'Privacy Policy | CarMart Bangladesh',
                'subtitle' => 'How CarMart collects, uses, and protects your personal information.',
                'sections' => [
                    [
                        'heading' => 'Information We Collect',
                        'body' => 'When you create an account or place an order, we collect only the details needed to process and deliver your order, such as your name, phone number, email address, and delivery address.',
                    ],
                    [
                        'heading' => 'How We Use Your Data',
                        'body' => 'Your information is used strictly for order fulfillment, delivery coordination, customer support, and account security. We do not sell your personal data to third parties.',
                    ],
                    [
                        'heading' => 'Data Security & Contact',
                        'body' => 'We follow standard security practices to safeguard your account data. To request updates or deletion of your account information, contact contactcarmart@gmail.com.',
                    ],
                ],
            ],
            'terms-and-conditions' => [
                'title' => 'Terms & Conditions',
                'metaTitle' => 'Terms & Conditions | CarMart Bangladesh',
                'subtitle' => 'Guidelines governing purchases, pricing, warranties, and use of the CarMart storefront.',
                'sections' => [
                    [
                        'heading' => 'Orders & Pricing',
                        'body' => 'All prices are listed in Bangladeshi Taka (BDT). Orders are subject to product availability and confirmation before dispatch.',
                    ],
                    [
                        'heading' => 'Product Descriptions & Warranty',
                        'body' => 'We strive to display accurate specifications and images for every item. Manufacturer or seller warranty terms apply where specified on the product page.',
                    ],
                    [
                        'heading' => 'Limitation of Liability',
                        'body' => 'CarMart is not liable for delays caused by external courier networks or incorrect installation of aftermarket accessories.',
                    ],
                ],
            ],
            'shipping-and-return-policy' => [
                'title' => 'Shipping & Return Policy',
                'metaTitle' => 'Shipping & Return Policy | CarMart Bangladesh',
                'subtitle' => 'Delivery coverage across Bangladesh, inspection guidelines, and return eligibility.',
                'sections' => [
                    [
                        'heading' => 'Nationwide Delivery',
                        'body' => 'We deliver across Dhaka and nationwide throughout Bangladesh through trusted courier partners. Delivery timelines vary by location.',
                    ],
                    [
                        'heading' => 'Return & Replacement Eligibility',
                        'body' => 'If you receive a damaged, defective, or incorrect product, please contact us promptly with your order invoice so we can arrange a replacement or resolution.',
                    ],
                    [
                        'heading' => 'Condition for Returns',
                        'body' => 'Returned items must be unused, in original packaging, and accompanied by all included accessories and the purchase invoice.',
                    ],
                ],
            ],
        ];
    }
}
