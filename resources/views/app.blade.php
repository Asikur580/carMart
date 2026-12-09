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

    <!-- Favicons & PWA -->
    <link rel="icon" type="image/svg+xml" href="/favicon.svg">
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
    <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
    <link rel="shortcut icon" href="/favicon.ico">
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
    <link rel="manifest" href="/site.webmanifest">
    <meta name="theme-color" content="#111315">

    @if (config('services.seo.gsc_verification'))
        <meta name="google-site-verification" content="{{ config('services.seo.gsc_verification') }}">
    @endif
    @if (config('services.seo.bing_verification'))
        <meta name="msvalidate.01" content="{{ config('services.seo.bing_verification') }}">
    @endif

    @if (config('services.seo.gtm_id'))
        <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','{{ config('services.seo.gtm_id') }}');</script>
    @elseif (config('services.seo.ga4_measurement_id'))
        <script async src="https://www.googletagmanager.com/gtag/js?id={{ config('services.seo.ga4_measurement_id') }}"></script>
        <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','{{ config('services.seo.ga4_measurement_id') }}');</script>
    @endif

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
    @if (config('services.seo.gtm_id'))
        <noscript><iframe src="https://www.googletagmanager.com/ns.html?id={{ config('services.seo.gtm_id') }}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
    @endif
    @inertia
</body>

</html>
