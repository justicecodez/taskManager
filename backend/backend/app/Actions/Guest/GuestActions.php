<?php

namespace App\Actions\Guest;

use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;

class GuestActions
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function login(array $data)
    {
        try {
            if (!Auth::attempt($data)) {
                return [
                    'status' => false,
                    'message' => "invalid email and password"
                ];
            }
            $user=Auth::user();
            return [
                'status' => true,
                'message' => 'Logged In Successfully',
                'user'=>$user,
            ];
        } catch (\Throwable $th) {
            Log::error("Login Error: " . $th->getMessage());
            return [
                'status' => false,
                'message' => "Unexpected Error!"
            ];
        }
    }

    public function register(array $data)
    {
        try {
            $user = User::create($data);
            if (!$user) {
                return [
                    'status' => false,
                    'message' => "Unable to create account"
                ];
            }
            return [
                'status' => true,
                'message' => 'Registration Successfully'
            ];
        } catch (\Throwable $th) {
            Log::error("Registration Error: " . $th->getMessage());
            return [
                'status' => false,
                'message' => "Unexpected Error!"
            ];
        }
    }
}
