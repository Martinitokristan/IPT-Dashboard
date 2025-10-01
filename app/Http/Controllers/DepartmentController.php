<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Department;

class DepartmentController extends Controller
{
    public function index()
    {
        return Department::orderBy('department_name')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'department_name' => 'required|string|max:255',
            'department_code' => 'nullable|string|max:20|unique:departments,department_code',
            'department_head' => 'nullable|string|max:255',
        ]);

        $dept = Department::create($data);
        return response()->json($dept, 201);
    }
}


