<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

// Forme unique d'un utilisateur dans toutes les réponses de l'API (contrat avec le front).
// Ne jamais renvoyer le modèle brut : on choisit ici exactement ce qui sort.
class UserResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'email' => $this->email,
            'email_verified_at' => $this->email_verified_at,
        ];
    }
}
