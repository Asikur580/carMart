<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Models\Redirect;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class RedirectController extends Controller
{
    public function index(Request $request)
    {
        $query = Redirect::query()->latest('id');

        if ($request->filled('search')) {
            $search = $request->query('search');
            $query->where(function ($q) use ($search) {
                $q->where('source_path', 'like', "%{$search}%")
                    ->orWhere('target_path', 'like', "%{$search}%");
            });
        }

        return Inertia::render('Redirects', [
            'redirects' => $query->paginate(20)->withQueryString(),
            'filters' => $request->only(['search']),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'source_path' => ['required', 'string', 'max:500'],
            'target_path' => ['nullable', 'string', 'max:500', 'required_unless:status_code,410'],
            'status_code' => ['required', 'integer', Rule::in([301, 302, 410])],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        $sourcePath = '/' . ltrim(trim($validated['source_path']), '/');
        $targetPath = !empty($validated['target_path'])
            ? (str_starts_with($validated['target_path'], 'http')
                ? trim($validated['target_path'])
                : '/' . ltrim(trim($validated['target_path']), '/'))
            : null;

        if ($targetPath === $sourcePath) {
            return redirect()->back()->withErrors([
                'target_path' => 'Target path cannot match source path.',
            ]);
        }

        Redirect::updateOrCreate(
            ['source_path' => $sourcePath],
            [
                'target_path' => (int) $validated['status_code'] === 410 ? null : $targetPath,
                'status_code' => (int) $validated['status_code'],
                'is_active' => (bool) ($validated['is_active'] ?? true),
            ]
        );

        return redirect()->back()->with('success', 'Redirect rule saved successfully.');
    }

    public function toggle(Redirect $redirect)
    {
        $redirect->update(['is_active' => !$redirect->is_active]);

        return redirect()->back()->with('success', 'Redirect status updated.');
    }

    public function destroy(Redirect $redirect)
    {
        $redirect->delete();

        return redirect()->back()->with('success', 'Redirect deleted.');
    }
}
