<?php

namespace App\Models;

use Eloquent;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

/**
 * App\Models\UserTimestamp
 *
 * @property int $user_id
 * @property string|null $bots
 * @property string|null $banks
 * @property string|null $stealers
 * @property string|null $crypt
 * @property string|null $shops
 * @property string|null $email

 * @method static Builder|UserTimestamp whereCreditCards($value)
 * @method static Builder|UserTimestamp whereEmails($value)
 * @method static Builder|UserTimestamp whereEvents($value)
 * @method static Builder|UserTimestamp wherePermissionlessBots($value)
 * @method static Builder|UserTimestamp whereSmartInjections($value)
 * @mixin Eloquent
 */
class UserTimestamp extends Model
{
    public $timestamps = false;

    protected $fillable = [
        "bots",
        "banks",
        "stealers",
        "crypt",
        "shops",
        "emails",
        "wallets",
        "credit_cards",
        "permissionless_bots",
        "events",
        "smart_injections",
    ];

    protected $primaryKey = "user_id";
}
