<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class RegisterRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    // Emails comparés sans tenir compte des majuscules
    protected function prepareForValidation(): void
    {
        if (is_string($this->email)) {
            $this->merge(['email' => mb_strtolower(trim($this->email))]);
        }
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:50'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'string', 'confirmed', Password::min(8)],
            // 18 ans minimum (cahier des charges)
            'birthdate' => ['required', 'date', 'after:1900-01-01', 'before_or_equal:'.now()->subYears(18)->toDateString()],
            // case CGU obligatoire : doit valoir true / "1" / "yes" / "on"
            'accept_terms' => ['accepted'],
        ];
    }

    public function messages(): array
    {
        return [
            'birthdate.before_or_equal' => 'Vous devez avoir au moins 18 ans.',
            'accept_terms.accepted' => 'Vous devez accepter les conditions générales d\'utilisation.',
        ];
    }
}
