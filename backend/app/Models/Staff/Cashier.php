<?php

namespace App\Models\Staff;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Cashier extends Model
{
    use SoftDeletes;

    // Database configuration
    protected $connection = 'mysql';
    protected $table = 'cashiers';
    protected $primaryKey = 'id';

    public $incrementing = true;
    protected $keyType = 'int';

    // Mass assignable fields
    protected $fillable = [
        'user_id',
        'staff_number',
        'department_id',
        'designation',
        'employment_type',
        'employment_date',
        'gender',
        'date_of_birth',
        'nationality',
        'phone',
        'address',
        'status',
        'archive',
        'created_by',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'user_id' => 'integer',
            'department_id' => 'integer',
            'employment_date' => 'date',
            'date_of_birth' => 'date',
            'created_by' => 'integer',
            'updated_by' => 'integer',
        ];
    }

     public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class);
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
