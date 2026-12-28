<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

// Vérifie le contrat d'API de l'authentification partagé avec le front
class AuthTest extends TestCase
{
    use RefreshDatabase;

    private function inscription(array $surcharge = []): array
    {
        return array_merge([
            'name' => 'Alice',
            'email' => 'alice@example.test',
            'password' => 'motdepasse123',
            'password_confirmation' => 'motdepasse123',
            'birthdate' => now()->subYears(25)->toDateString(),
            'accept_terms' => true,
        ], $surcharge);
    }

    public function test_inscription_renvoie_201_avec_user_et_token(): void
    {
        $this->postJson('/api/register', $this->inscription())
            ->assertCreated()
            ->assertExactJsonStructure([
                'user' => ['id', 'name', 'email', 'email_verified_at'],
                'token',
            ]);

        $user = User::firstWhere('email', 'alice@example.test');
        $this->assertNotNull($user->terms_accepted_at);
        $this->assertSame(config('app.terms_version'), $user->terms_version);
    }

    public function test_inscription_refusee_avant_18_ans(): void
    {
        $this->postJson('/api/register', $this->inscription([
            'birthdate' => now()->subYears(18)->addDay()->toDateString(),
        ]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['birthdate']);
    }

    public function test_inscription_refusee_sans_accepter_les_cgu(): void
    {
        $this->postJson('/api/register', $this->inscription(['accept_terms' => false]))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['accept_terms']);
    }

    public function test_marketing_non_coche_par_defaut(): void
    {
        $this->postJson('/api/register', $this->inscription())->assertCreated();

        $this->assertNull(User::firstWhere('email', 'alice@example.test')->marketing_consent_at);
    }

    public function test_marketing_coche_enregistre_la_date_du_consentement(): void
    {
        $this->postJson('/api/register', $this->inscription(['accept_marketing' => true]))->assertCreated();

        $this->assertNotNull(User::firstWhere('email', 'alice@example.test')->marketing_consent_at);
    }

    public function test_inscription_refusee_si_date_pas_au_format_aaaa_mm_jj(): void
    {
        $this->postJson('/api/register', $this->inscription(['birthdate' => '10/04/1995']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['birthdate']);
    }

    public function test_inscription_refusee_si_email_deja_pris(): void
    {
        User::factory()->create(['email' => 'alice@example.test']);

        $this->postJson('/api/register', $this->inscription(['email' => 'ALICE@example.test']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email']);
    }

    public function test_connexion_renvoie_200_avec_user_et_token(): void
    {
        User::factory()->create(['email' => 'alice@example.test', 'password' => 'motdepasse123']);

        $this->postJson('/api/login', ['email' => 'alice@example.test', 'password' => 'motdepasse123'])
            ->assertOk()
            ->assertExactJsonStructure([
                'user' => ['id', 'name', 'email', 'email_verified_at'],
                'token',
            ]);
    }

    public function test_connexion_avec_mauvais_mot_de_passe_renvoie_422(): void
    {
        User::factory()->create(['email' => 'alice@example.test', 'password' => 'motdepasse123']);

        $this->postJson('/api/login', ['email' => 'alice@example.test', 'password' => 'faux'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['email']);
    }

    public function test_user_sans_token_renvoie_401(): void
    {
        $this->getJson('/api/user')
            ->assertUnauthorized()
            ->assertExactJson(['message' => 'Unauthenticated.']);
    }

    public function test_user_avec_token_renvoie_l_utilisateur_dans_la_cle_user(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        $this->withToken($token)->getJson('/api/user')
            ->assertOk()
            ->assertExactJsonStructure(['user' => ['id', 'name', 'email', 'email_verified_at']])
            ->assertJsonPath('user.id', $user->id);
    }

    public function test_deconnexion_renvoie_204_et_invalide_le_token(): void
    {
        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        $this->withToken($token)->postJson('/api/logout')->assertNoContent();

        $this->assertSame(0, $user->tokens()->count());
        $this->app['auth']->forgetGuards(); // les tests gardent l'utilisateur en mémoire, on l'oublie
        $this->withToken($token)->getJson('/api/user')->assertUnauthorized();
    }

    public function test_suppression_du_compte_avec_le_bon_mot_de_passe(): void
    {
        $user = User::factory()->create(['password' => 'motdepasse123']);
        $token = $user->createToken('api')->plainTextToken;

        $this->withToken($token)->deleteJson('/api/user', ['password' => 'motdepasse123'])
            ->assertNoContent();

        $this->assertModelMissing($user);
        $this->assertDatabaseCount('personal_access_tokens', 0);
    }

    public function test_suppression_du_compte_refusee_avec_un_mauvais_mot_de_passe(): void
    {
        $user = User::factory()->create(['password' => 'motdepasse123']);
        $token = $user->createToken('api')->plainTextToken;

        $this->withToken($token)->deleteJson('/api/user', ['password' => 'faux'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['password']);

        $this->assertModelExists($user);
    }

    public function test_les_tokens_expirent_apres_7_jours(): void
    {
        $this->assertSame(10080, config('sanctum.expiration'));

        $user = User::factory()->create();
        $token = $user->createToken('api')->plainTextToken;

        $this->travel(10081)->minutes();

        $this->withToken($token)->getJson('/api/user')->assertUnauthorized();
    }

    public function test_cors_autorise_le_front_local(): void
    {
        $this->withHeaders([
            'Origin' => 'http://localhost:5173',
            'Access-Control-Request-Method' => 'POST',
        ])->options('/api/login')
            ->assertHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
    }

    // Avec une seule origine autorisée, Laravel renvoie toujours celle-ci :
    // le navigateur voit qu'elle ne correspond pas au site pirate et bloque la réponse.
    public function test_cors_refuse_une_autre_origine(): void
    {
        $reponse = $this->withHeaders([
            'Origin' => 'https://site-pirate.example',
            'Access-Control-Request-Method' => 'POST',
        ])->options('/api/login');

        $this->assertNotSame(
            'https://site-pirate.example',
            $reponse->headers->get('Access-Control-Allow-Origin'),
        );
        $this->assertNotSame('*', $reponse->headers->get('Access-Control-Allow-Origin'));
    }
}
