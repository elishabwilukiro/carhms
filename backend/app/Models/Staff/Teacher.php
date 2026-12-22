<?php

namespace App\Models\Staff;

use App\Models\User;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Teacher extends Model
{
    
    use SoftDeletes;

    protected $connection = 'mysql';
    protected $table = 'teachers';
    protected $primaryKey = 'id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'user_id',
        'staff_number',
        'department_id',
        'designation',
        'employment_type',
        'employment_date',
        'qualification',
        'specialization',
        'gender',
        'date_of_birth',
        'nationality',
        'address',
        'emergency_contact',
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

    public function department(): BelongsTo
    {
        return $this->belongsTo(Department::class, 'department_id');
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }

    // Academic relationships can be added as their modules are implemented.
    // public function teachingAssignments(): HasMany
    // {
    //     return $this->hasMany(TeachingAssignment::class, 'teacher_id');
    // }
}
