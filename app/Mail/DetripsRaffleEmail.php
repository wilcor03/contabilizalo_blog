<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use Illuminate\Contracts\Queue\ShouldQueue;

use Illuminate\Support\Str;
use App\Setting;

class DetripsRaffleEmail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * Create a new message instance.
     *
     * @return void
     */

    public $suscriber;
    //public $setting;

    public function __construct($suscriber)
    {
        $this->suscriber = $suscriber;
        //$this->setting = Setting::where('option', 'home_courses_list')->first();
    }
//promo-buss-tax
    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {        
        return $this->subject("🤗 Arrancamos! en 10 minutos daremos inicio.")->markdown('emails.reminder-renta');
    }
}
