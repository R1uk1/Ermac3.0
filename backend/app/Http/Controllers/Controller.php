<?php

namespace App\Http\Controllers;

use App\Helpers\ApiResponse;
use App\Http\Resources\User\UserResource;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;

            'token_type' => 'bearer',
            'expires_in' => NULL,
            'user' => UserResource::make(auth()->user()),
        ]);

    }
}
