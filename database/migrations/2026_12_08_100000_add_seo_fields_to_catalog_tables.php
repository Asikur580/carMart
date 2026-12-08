<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private array $tables = ['products', 'categories', 'brands'];

    public function up(): void
    {
        foreach ($this->tables as $tableName) {
            Schema::table($tableName, function (Blueprint $table) use ($tableName) {
                if (!Schema::hasColumn($tableName, 'meta_title')) {
                    $table->string('meta_title', 255)->nullable();
                }
                if (!Schema::hasColumn($tableName, 'meta_description')) {
                    $table->text('meta_description')->nullable();
                }
                if (!Schema::hasColumn($tableName, 'canonical_url')) {
                    $table->string('canonical_url', 500)->nullable();
                }
                if (!Schema::hasColumn($tableName, 'meta_robots')) {
                    $table->string('meta_robots', 50)->default('index, follow');
                }
                if (!Schema::hasColumn($tableName, 'og_title')) {
                    $table->string('og_title', 255)->nullable();
                }
                if (!Schema::hasColumn($tableName, 'og_description')) {
                    $table->text('og_description')->nullable();
                }
                if (!Schema::hasColumn($tableName, 'og_image')) {
                    $table->string('og_image', 500)->nullable();
                }
                if (!Schema::hasColumn($tableName, 'schema_data')) {
                    $table->json('schema_data')->nullable();
                }
            });
        }
    }

    public function down(): void
    {
        $columns = [
            'meta_title',
            'meta_description',
            'canonical_url',
            'meta_robots',
            'og_title',
            'og_description',
            'og_image',
            'schema_data',
        ];

        foreach ($this->tables as $tableName) {
            Schema::table($tableName, function (Blueprint $table) use ($tableName, $columns) {
                $existing = array_filter($columns, fn ($col) => Schema::hasColumn($tableName, $col));
                if (!empty($existing)) {
                    $table->dropColumn($existing);
                }
            });
        }
    }
};
