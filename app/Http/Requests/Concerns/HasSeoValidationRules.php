<?php

namespace App\Http\Requests\Concerns;

use Illuminate\Validation\Rule;

trait HasSeoValidationRules
{
    /**
     * Shared validation rules for catalog SEO and Open Graph fields.
     *
     * @return array<string, mixed>
     */
    protected function seoRules(): array
    {
        return [
            'meta_title' => ['nullable', 'string', 'max:255'],
            'meta_description' => ['nullable', 'string', 'max:500'],
            'canonical_url' => ['nullable', 'url', 'max:500'],
            'meta_robots' => [
                'nullable',
                'string',
                Rule::in(['index, follow', 'noindex, follow', 'index, nofollow', 'noindex, nofollow']),
            ],
            'og_title' => ['nullable', 'string', 'max:255'],
            'og_description' => ['nullable', 'string', 'max:500'],
            'og_image' => ['nullable', 'string', 'max:500'],
            'schema_data' => ['nullable', 'array'],
        ];
    }
}
