<?php

namespace App\Models\Academic;

use App\Models\Staff\Department;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Faculty extends Model
{
    use SoftDeletes;

    protected $connection = 'mysql';
    protected $table = 'faculties';
    protected $primaryKey = 'id';
    public $incrementing = true;
    protected $keyType = 'int';

    protected $fillable = [
        'faculty_code',
        'faculty_name',
        'dean_name',
        'email',
        'phone',
        'office_location',
        'description',
        'status',
        'created_by',
        'updated_by',
    ];

    protected function casts(): array
    {
        return [
            'created_by' => 'integer',
            'updated_by' => 'integer',
        ];
    }

    // One faculty has many departments
    public function departments(): HasMany
    {
        return $this->hasMany(Department::class, 'faculty_id');
    }

    // User who created this faculty
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    // User who last updated this faculty
    public function updater(): BelongsTo
    {
        return $this->belongsTo(User::class, 'updated_by');
    }
}
