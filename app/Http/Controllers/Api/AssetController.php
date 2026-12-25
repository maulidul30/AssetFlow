<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class AssetController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
         return response()->json([
            'success' => true,
            'data' => Asset::with('category')->latest()->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'condition' => ['required', Rule::in(['good', 'damaged', 'poor'])],
            'category_id' => 'required|exists:categories,id',
        ]);

        $lastAsset = Asset::orderByDesc('id')->first();

        $nextNumber = $lastAsset
            ? ((int) substr($lastAsset->asset_code, 4)) + 1
            : 1;

        $assetCode = 'AST-' . str_pad($nextNumber, 3, '0', STR_PAD_LEFT);

        $asset = Asset::create([
            ...$validated,
            'asset_code' => $assetCode,
            'status' => 'available',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Aset berhasil ditambahkan',
            'data' => $asset->load('category'),
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Asset $asset)
    {
        return response()->json([
            'success' => true,
            'data' => $asset->load('category'),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Asset $asset)
    {
         $validated = $request->validate([
            'asset_code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('assets', 'asset_code')->ignore($asset->id),
            ],
            'name' => 'required|string|max:255',
            'condition' => ['required', Rule::in(['good', 'damaged', 'poor'])],
            'category_id' => 'required|exists:categories,id',
        ]);

        if ($asset->status === 'borrowed') {
            return response()->json([
                'success' => false,
                'message' => 'Aset yang sedang dipinjam tidak dapat diubah',
            ], 422);
        }

        $asset->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Aset berhasil diperbarui',
            'data' => $asset->load('category'),
        ]);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Asset $asset)
    {
        if ($asset->status === 'borrowed') {
            return response()->json([
                'success' => false,
                'message' => 'Aset yang sedang dipinjam tidak dapat dihapus',
            ], 422);
        }

        $asset->delete();

        return response()->json([
            'success' => true,
            'message' => 'Aset berhasil dihapus',
        ]);
    }
}
