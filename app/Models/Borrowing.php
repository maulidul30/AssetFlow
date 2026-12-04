<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Borrowing extends Model
{
    protected $fillable= [
        'user_id',
        'asset_id',
        'approved_by',
        'returned_by',
        'borrowed_at',
        'due_date',
        'returned_at',
        'status',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function asset(): BelongsTo
    {
        return $this->belongsTo(Asset::class);
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function returnVerifier(): BelongsTo
    {
        return $this->belongsTo(User::class, 'returned_by');
    }
}
