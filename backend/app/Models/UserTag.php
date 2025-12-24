<?php

namespace App\Models;

use Eloquent;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\UserTag
 *
 * @property int $id
 * @property int $user_id
 * @property string $tag
 * @method static Builder|UserTag newModelQuery()

    protected $fillable = [
        "user_id",
        "tag",
    ];
}
