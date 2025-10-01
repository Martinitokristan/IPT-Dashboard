<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;
use App\Models\AdminUser;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        if (!AdminUser::where('username', 'AKademi')->exists()) {
            AdminUser::create([
                'username' => 'AKademi',
                'password' => Hash::make('angieandkristan'),
                'role' => 'admin',
            ]);
        }
    }
}
