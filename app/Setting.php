<?php

namespace App;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $casts = [
        'opt_values'       => 'array',        
    ];

    public $timestamps = false;
}
