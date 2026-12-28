<?php

namespace App\Http\Controllers;

use App\Http\Requests\Auth\LoginRequest;
use App\Http\Requests\Auth\RegisterRequest;
use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

// Inscription, connexion, déconnexion, utilisateur courant et suppression de compte.
// Mode Sanctum : token Bearer (voir le contrat d'API).
class AuthController extends Controller
{
    // POST /api/register → 201 { user, token }
    public function register(RegisterRequest $request): JsonResponse
    {
        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => $request->password, // haché automatiquement (cast "hashed")
            'birthdate' => $request->birthdate,
            'terms_accepted_at' => now(),
            'terms_version' => config('app.terms_version'),
            'marketing_consent_at' => $request->boolean('accept_marketing') ? now() : null,
        ]);

        return response()->json([
            'user' => new UserResource($user),
            'token' => $user->createToken('api')->plainTextToken,
        ], 201);
    }

    // POST /api/login → 200 { user, token } ou 422 si identifiants faux
    public function login(LoginRequest $request): JsonResponse
    {
        $user = User::where('email', $request->email)->first();

        // Même message que l'email existe ou non : on ne révèle pas qui est inscrit
        if (! $user || ! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email ou mot de passe incorrect.'],
            ]);
        }

        return response()->json([
            'user' => new UserResource($user),
            'token' => $user->createToken('api')->plainTextToken,
        ]);
    }

    // GET /api/user → 200 { user }
    public function me(Request $request): JsonResponse
    {
        return response()->json(['user' => new UserResource($request->user())]);
    }

    // POST /api/logout → 204 : supprime seulement le token utilisé (les autres appareils restent connectés)
    public function logout(Request $request): Response
    {
        $request->user()->currentAccessToken()->delete();

        return response()->noContent();
    }

    // DELETE /api/user → 204 : droit à l'effacement (RGPD), mot de passe redemandé
    public function destroy(Request $request): Response
    {
        $request->validate(['password' => ['required', 'string']]);

        $user = $request->user();

        if (! Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'password' => ['Mot de passe incorrect.'],
            ]);
        }

        $user->tokens()->delete(); // la table des tokens n'a pas de suppression en cascade
        $user->delete();

        return response()->noContent();
    }
}
