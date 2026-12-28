<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS)
    |--------------------------------------------------------------------------
    |
    | Seules les adresses du front listées dans FRONTEND_URL peuvent appeler
    | l'API depuis un navigateur. Plusieurs adresses : séparées par des virgules
    | (ex. http://localhost:5173,https://mon-front.vercel.app).
    |
    */

    'paths' => ['api/*'],

    'allowed_methods' => ['*'],

    'allowed_origins' => array_map('trim', explode(',', env('FRONTEND_URL', 'http://localhost:5173'))),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // Mode token Bearer : pas de cookies entre le front et l'API
    'supports_credentials' => false,

];
