<?php

namespace App\Services;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ImageOptimizationService
{
    /**
     * Store an uploaded image on the public disk as optimized WebP (when GD supports it)
     * with an SEO-friendly filename, falling back cleanly for SVG/GIF or unsupported environments.
     */
    public function storeOptimized(
        UploadedFile $file,
        string $directory,
        string $seoName,
        int $maxWidth = 1400,
        int $quality = 82
    ): string {
        $baseSlug = Str::slug($seoName) ?: 'image';
        $uniqueName = $baseSlug . '-' . Str::lower(Str::random(6));
        $extension = strtolower($file->getClientOriginalExtension() ?: $file->extension() ?: 'jpg');

        if (in_array($extension, ['svg', 'gif'], true) || !$this->supportsWebp()) {
            $path = $file->storeAs($directory, "{$uniqueName}.{$extension}", 'public');

            return '/storage/' . $path;
        }

        $raw = @file_get_contents($file->getRealPath());
        if ($raw === false) {
            $path = $file->storeAs($directory, "{$uniqueName}.{$extension}", 'public');

            return '/storage/' . $path;
        }

        $image = @imagecreatefromstring($raw);
        if (!$image) {
            $path = $file->storeAs($directory, "{$uniqueName}.{$extension}", 'public');

            return '/storage/' . $path;
        }

        $image = $this->applyExifOrientation($image, $file->getRealPath(), $extension);
        $image = $this->resizeIfNeeded($image, $maxWidth);

        if (function_exists('imagepalettetotruecolor')) {
            @imagepalettetotruecolor($image);
        }
        imagealphablending($image, true);
        imagesavealpha($image, true);

        ob_start();
        $encoded = imagewebp($image, null, $quality);
        $webpBytes = ob_get_clean();
        imagedestroy($image);

        if (!$encoded || empty($webpBytes)) {
            $path = $file->storeAs($directory, "{$uniqueName}.{$extension}", 'public');

            return '/storage/' . $path;
        }

        $relativePath = trim($directory, '/') . "/{$uniqueName}.webp";
        Storage::disk('public')->put($relativePath, $webpBytes);

        return '/storage/' . $relativePath;
    }

    private function supportsWebp(): bool
    {
        return extension_loaded('gd')
            && function_exists('imagecreatefromstring')
            && function_exists('imagewebp');
    }

    private function applyExifOrientation(\GdImage $image, string $path, string $extension): \GdImage
    {
        if (!in_array($extension, ['jpg', 'jpeg'], true) || !function_exists('exif_read_data')) {
            return $image;
        }

        $exif = @exif_read_data($path);
        $orientation = $exif['Orientation'] ?? null;

        return match ($orientation) {
            3 => imagerotate($image, 180, 0) ?: $image,
            6 => imagerotate($image, -90, 0) ?: $image,
            8 => imagerotate($image, 90, 0) ?: $image,
            default => $image,
        };
    }

    private function resizeIfNeeded(\GdImage $image, int $maxWidth): \GdImage
    {
        $width = imagesx($image);
        $height = imagesy($image);

        if ($width <= $maxWidth || $width <= 0 || $height <= 0) {
            return $image;
        }

        $newHeight = (int) round(($height / $width) * $maxWidth);
        $resized = imagecreatetruecolor($maxWidth, $newHeight);
        if (!$resized) {
            return $image;
        }

        imagealphablending($resized, false);
        imagesavealpha($resized, true);
        $transparent = imagecolorallocatealpha($resized, 0, 0, 0, 127);
        imagefilledrectangle($resized, 0, 0, $maxWidth, $newHeight, $transparent);

        imagecopyresampled($resized, $image, 0, 0, 0, 0, $maxWidth, $newHeight, $width, $height);
        imagedestroy($image);

        return $resized;
    }
}
