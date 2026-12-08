<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    @php
        $seo = $page['props']['seo'] ?? null;
        $schemas = $page['props']['schemas'] ?? [];
    @endphp

    <title inertia>{{ $seo['title'] ?? config('app.name', 'CarMart') }}</title>

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

    <!-- Scripts -->
    @routes
    @viteReactRefresh
    @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/Pages/{$page['component']}.tsx"])
    @inertiaHead

    @if (empty($__inertiaSsrResponse) && is_array($seo))
        @if (!empty($seo['description']))
            <meta inertia="description" name="description" content="{{ $seo['description'] }}">
        @endif
        @if (!empty($seo['robots']))
            <meta inertia="robots" name="robots" content="{{ $seo['robots'] }}">
        @endif
        @if (!empty($seo['canonical']))
            <link inertia="canonical" rel="canonical" href="{{ $seo['canonical'] }}">
        @endif

        @if (!empty($seo['og']))
            <meta inertia="og:type" property="og:type" content="{{ $seo['og']['type'] ?? 'website' }}">
            <meta inertia="og:title" property="og:title" content="{{ $seo['og']['title'] ?? ($seo['title'] ?? 'CarMart') }}">
            @if (!empty($seo['og']['description']))
                <meta inertia="og:description" property="og:description" content="{{ $seo['og']['description'] }}">
            @endif
            @if (!empty($seo['og']['url']))
                <meta inertia="og:url" property="og:url" content="{{ $seo['og']['url'] }}">
            @endif
            @if (!empty($seo['og']['image']))
                <meta inertia="og:image" property="og:image" content="{{ $seo['og']['image'] }}">
            @endif

            <meta inertia="twitter:card" name="twitter:card" content="{{ !empty($seo['og']['image']) ? 'summary_large_image' : 'summary' }}">
            <meta inertia="twitter:title" name="twitter:title" content="{{ $seo['og']['title'] ?? ($seo['title'] ?? 'CarMart') }}">
            @if (!empty($seo['og']['description']))
                <meta inertia="twitter:description" name="twitter:description" content="{{ $seo['og']['description'] }}">
            @endif
            @if (!empty($seo['og']['image']))
                <meta inertia="twitter:image" name="twitter:image" content="{{ $seo['og']['image'] }}">
            @endif
        @endif

        @foreach ($schemas as $index => $schemaItem)
            <script inertia="schema-{{ $index }}" type="application/ld+json">{!! json_encode($schemaItem, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}</script>
        @endforeach
    @endif
</head>

<body class="font-sans antialiased">
    @inertia
</body>

</html>
