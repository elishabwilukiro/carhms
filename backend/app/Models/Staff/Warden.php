<?php

namespace App\Models\Staff;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Warden extends Model
{
    use SoftDeletes;

    protected $connection = 'mysql';
    protected $table = 'wardens';
    protected $primaryKey = 'id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'user_id',
        'staff_number',
        'designation',
        'employment_date',
        'gender',
        'date_of_birth',
        'nationality',
        'phone',
        'address',
        'responsibility',
        'status',
        'archive',
        'created_by',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'employment_date' => 'date',
            'date_of_birth' => 'date',
            'archive' => 'boolean',
            'created_by' => 'integer',
            'updated_by' => 'integer',
        ];
    }


    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

}
