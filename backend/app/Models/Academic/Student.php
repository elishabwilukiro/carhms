<?php

namespace App\Models\Academic;

use App\Models\Staff\Department;
use App\Models\User;
use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function department()
    {
        return $this->belongsTo(Department::class);
    }

    public function academicLevel()
    {
        return $this->belongsTo(AcademicLevel::class);
    }
}
