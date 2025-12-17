<?php

namespace App\Http\Controllers\Auth;

use App\Actions\Guest\GuestActions;
use App\Http\Controllers\Controller;
use App\Http\Requests\Guest\LoginRequest;
use App\Http\Requests\Guest\RegisterRequest;
use Illuminate\Http\Request;

class AuthController extends Controller
{



    public function login(LoginRequest $request, GuestActions $guestActions) {
        $validated=$request->validated();
        $data=$guestActions->login($validated);
        if (!$data['status']) {
            return response()->json($data, 422);
        }
        $request->session()->regenerate();
        return response()->json($data, 200);
    }

    public function register(RegisterRequest $request,GuestActions $guestActions) {
        $validated=$request->validated();
        $data=$guestActions->register($validated);
        if (!$data['status']) {
            return response()->json($data);
        }

        return response()->json($data, 200);

    }
}
