<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Asset;
use App\Models\Borrowing;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use App\Models\AuditLog;

class BorrowingController extends Controller
{
    // Staff mengajukan peminjaman
    public function store(Request $request)
    {
        $validated = $request->validate([
            'asset_id' => 'required|exists:assets,id',
            'due_date' => 'required|date|after:now',
        ]);

        $borrowing = DB::transaction(function () use ($request, $validated) {
            $asset = Asset::whereKey($validated['asset_id'])
                ->lockForUpdate()
                ->firstOrFail();

            if ($asset->status !== 'available') {
                return null;
            }

            return $request->user()->borrowings()->create([
                'asset_id' => $asset->id,
                'due_date' => $validated['due_date'],
                'status' => 'pending',
            ]);
        });

        if (!$borrowing) {
            return response()->json([
                'success' => false,
                'message' => 'Aset tidak tersedia untuk dipinjam',
            ], 422);
        }

        AuditLog::record(
            'borrowing_created',
            'Staff mengajukan peminjaman ID: ' . $borrowing->id
        );

        return response()->json([
            'success' => true,
            'message' => 'Permintaan peminjaman berhasil diajukan',
            'data' => $borrowing->load('asset'),
        ], 201);
    }

    // Melihat daftar peminjaman milik user yang login
    public function index(Request $request)
    {
        $query = Borrowing::with([
            'asset',
            'user',
            'approver',
            'returnVerifier',
        ])->latest();

        if ($request->user()->role !== 'admin') {
            $query->where('user_id', $request->user()->id);
        }

        $borrowings = $query->get();

        return response()->json([
            'success' => true,
            'data' => $borrowings,
        ]);
    }

    // Melihat detail peminjaman milik user yang login
    public function show(Request $request, Borrowing $borrowing)
    {
        if ($borrowing->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses ke data peminjaman ini',
            ], 403);
        }

        return response()->json([
            'success' => true,
            'data' => $borrowing->load(['asset', 'approver', 'returnVerifier']),
        ]);
    }


    // Admin menyetujui peminjaman
    public function approve(Borrowing $borrowing)
    {
        $result = DB::transaction(function () use ($borrowing) {
            $borrowing = Borrowing::whereKey($borrowing->id)
                ->lockForUpdate()
                ->firstOrFail();

            $asset = Asset::whereKey($borrowing->asset_id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($borrowing->status !== 'pending' || $asset->status !== 'available') {
                return false;
            }

            $borrowing->update([
                'status' => 'borrowed',
                'approved_by' => auth()->id(),
                'borrowed_at' => now(),
            ]);

            $asset->update([
                'status' => 'borrowed',
            ]);

            return true;
        });

        if (!$result) {
            return response()->json([
                'success' => false,
                'message' => 'Peminjaman tidak dapat disetujui',
            ], 422);
        }

        AuditLog::record(
            'borrowing_approved',
            'Admin menyetujui peminjaman ID: ' . $borrowing->id
        );

        return response()->json([
            'success' => true,
            'message' => 'Peminjaman berhasil disetujui',
            'data' => $borrowing->fresh()->load('asset', 'approver'),
        ]);
    }

    // Admin menolak peminjaman
    public function reject(Borrowing $borrowing)
    {
        if ($borrowing->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'Hanya permintaan pending yang dapat ditolak',
            ], 422);
        }

        $borrowing->update([
            'status' => 'rejected',
            'approved_by' => auth()->id(),
        ]);

        AuditLog::record(
            'borrowing_rejected',
            'Admin menolak peminjaman ID: ' . $borrowing->id
        );

        return response()->json([
            'success' => true,
            'message' => 'Peminjaman berhasil ditolak',
            'data' => $borrowing->load('asset', 'approver'),
        ]);
    }

    // Staff mengajukan pengembalian
    public function requestReturn(Request $request, Borrowing $borrowing)
    {
        if ($borrowing->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Anda tidak memiliki akses ke data peminjaman ini',
            ], 403);
        }

        if ($borrowing->status !== 'borrowed') {
            return response()->json([
                'success' => false,
                'message' => 'Peminjaman tidak dapat diajukan untuk pengembalian',
            ], 422);
        }

        $borrowing->update([
            'status' => 'return_requested',
        ]);

        AuditLog::record(
            'return_requested',
            'Staff mengajukan pengembalian peminjaman ID: ' . $borrowing->id
        );

        return response()->json([
            'success' => true,
            'message' => 'Pengajuan pengembalian berhasil',
            'data' => $borrowing->fresh()->load('asset'),
        ]);
    }

    // Admin memverifikasi pengembalian
    public function confirmReturn(Borrowing $borrowing)
    {
        $result = DB::transaction(function () use ($borrowing) {
            $borrowing = Borrowing::whereKey($borrowing->id)
                ->lockForUpdate()
                ->firstOrFail();

            $asset = Asset::whereKey($borrowing->asset_id)
                ->lockForUpdate()
                ->firstOrFail();

            if ($borrowing->status !== 'return_requested') {
                return false;
            }

            $borrowing->update([
                'status' => 'returned',
                'returned_by' => auth()->id(),
                'returned_at' => now(),
            ]);

            $asset->update([
                'status' => 'available',
            ]);

            return true;
        });

        if (!$result) {
            return response()->json([
                'success' => false,
                'message' => 'Pengembalian tidak dapat dikonfirmasi',
            ], 422);
        }

        AuditLog::record(
            'return_confirmed',
            'Admin mengonfirmasi pengembalian peminjaman ID: ' . $borrowing->id
        );

        return response()->json([
            'success' => true,
            'message' => 'Pengembalian berhasil dikonfirmasi',
            'data' => $borrowing->fresh()->load('asset', 'returnVerifier'),
        ]);
    }

}