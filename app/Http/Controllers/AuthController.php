<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\AdminUser;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required',
            'password' => 'required',
        ]);

        $user = AdminUser::where('username', $request->input('username'))->first();
        if (!$user || !Hash::check($request->input('password'), $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }

        return response()->json(['message' => 'ok']);
    }

    public function me(Request $request)
    {
        $username = $request->query('username');
        $user = AdminUser::when($username, function ($q) use ($username) {
                $q->where('username', $username);
            }, function ($q) {
                $q->where('role', 'admin');
            })
            ->firstOrFail();

        return response()->json([
            'username' => $user->username,
            'role' => $user->role,
            'created_at' => $user->created_at,
        ]);
    }
}


