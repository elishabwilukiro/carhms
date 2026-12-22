<?php

namespace App\Http\Controllers\Api\Academic;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use App\Models\Academic\Faculty;
use Illuminate\Http\JsonResponse;
use Illuminate\Validation\Rule;

class FacultyController extends Controller
{

    public function index(Request $request): JsonResponse
    {
        $query = Faculty::query()
            ->withCount('departments')
            ->with(['creator:id,name', 'updater:id,name']);

        // Search by faculty name or code
        if ($request->filled('search')) {
            $search = $request->search;

            $query->where(function ($q) use ($search) {
                $q->where('faculty_name', 'LIKE', "%{$search}%")
                    ->orWhere('faculty_code', 'LIKE', "%{$search}%");
            });
        }

        // Filter by status
        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $faculties = $query
            ->latest()
            ->paginate($request->integer('per_page', 15));

        return response()->json([
            'success' => true,
            'message' => 'Faculties retrieved successfully.',
            'data' => $faculties,
        ], 200);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'faculty_code' => [
                'required',
                'string',
                'max:50',
                'unique:faculties,faculty_code',
            ],

            'faculty_name' => [
                'required',
                'string',
                'max:150',
                'unique:faculties,faculty_name',
            ],

            'dean_name' => [
                'nullable',
                'string',
                'max:150',
            ],

            'email' => [
                'nullable',
                'email',
                'max:150',
            ],

            'phone' => [
                'nullable',
                'string',
                'max:30',
            ],

            'office_location' => [
                'nullable',
                'string',
                'max:150',
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'status' => [
                'sometimes',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        $validated['created_by'] = $request->user()->id;

        $faculty = Faculty::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Faculty created successfully.',
            'data' => $faculty->load('creator:id,name'),
        ], 201);
    }

    public function show(Faculty $faculty): JsonResponse
    {
        $faculty->load([
            'departments',
            'creator:id,name',
            'updater:id,name',
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Faculty retrieved successfully.',
            'data' => $faculty,
        ], 200);
    }

    public function update(
        Request $request,
        Faculty $faculty
    ): JsonResponse {

        $validated = $request->validate([
            'faculty_code' => [
                'sometimes',
                'required',
                'string',
                'max:50',
                Rule::unique('faculties', 'faculty_code')
                    ->ignore($faculty->id),
            ],

            'faculty_name' => [
                'sometimes',
                'required',
                'string',
                'max:150',
                Rule::unique('faculties', 'faculty_name')
                    ->ignore($faculty->id),
            ],

            'dean_name' => [
                'sometimes',
                'nullable',
                'string',
                'max:150',
            ],

            'email' => [
                'sometimes',
                'nullable',
                'email',
                'max:150',
            ],

            'phone' => [
                'sometimes',
                'nullable',
                'string',
                'max:30',
            ],

            'office_location' => [
                'sometimes',
                'nullable',
                'string',
                'max:150',
            ],

            'description' => [
                'sometimes',
                'nullable',
                'string',
            ],

            'status' => [
                'sometimes',
                Rule::in(['active', 'inactive']),
            ],
        ]);

        $validated['updated_by'] = $request->user()->id;

        $faculty->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Faculty updated successfully.',
            'data' => $faculty->fresh()->load('updater:id,name'),
        ], 200);
    }

    public function destroy(Faculty $faculty, int $id): JsonResponse
    {
        $faculty = Faculty::withArchived()->findOrFail($id);

        if ($faculty->archive == 1) {
            return response()->json([
                'success' => false,
                'message' => 'Faculty is already active.',
            ], 422);
        }

        $faculty->updated_by = auth()->id();
        $faculty->restoreArchived();

        return response()->json([
            'success' => true,
            'message' => 'Faculty restored successfully.',
            'data' => $faculty,
        ]);

    }
}