<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;

use Illuminate\Support\Facades\Mail;
use App\Mail\CourseSuscriber;
use Carbon\Carbon;
use Illuminate\Support\Str;

class Custom extends Command
{
  /**
   * The name and signature of the console command.
   *
   * @var string
   */
  protected $signature = 'custom:custom';

  /**
   * The console command description.
   *
   * @var string
   */
  protected $description = 'Command description';

  /**
   * Create a new command instance.
   *
   * @return void
   */
  public function __construct()
  {
    parent::__construct();
    $ch = curl_init();
    Self::setConfigCH($ch);
    $this->cookie_file = "/tmp/".time();
  }

  /**
   * Execute the console command.
   *
   * @return mixed
   */
  public function handle()
  {    
    $url = "https://academy.contabilizalo.com/payment/events/manual";   


    $name = $this->ask('name');
    $email = $this->ask('email');
    $membership = (int)$this->ask('membership');

    $params = [
      'name' => $name,
      'email' => $email,
      'membership' => $membership      
    ];

    $resp = $this->getData($url, true, $params);

    $data = [
      'name' => $name,
      'email' => $email,
      'membership' => $membership,
      'password' => json_decode($resp)->pass
    ];

    Mail::to($data['email'])->queue(new CourseSuscriber($data));
    //Mail::to($data['email'])->queue(new CourseSuscriber($data));

    print_r($data);
  }


  private function getData($url, $is_POST = FALSE, $params = []){
    $ch = $this->ch;
    $cookie_file = $this->cookie_file;
    curl_setopt($ch, CURLOPT_URL, $url);
    curl_setopt($ch, CURLOPT_USERAGENT, 'Mozilla/4.0 (compatible; MSIE 5.01; Windows NT 5.0');
    curl_setopt($ch, CURLOPT_HTTPHEADER, array("Accept-Language: es-es,en", "Content-Type: application/json"));
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    curl_setopt($ch, CURLOPT_FOLLOWLOCATION, 1);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, 1);
    curl_setopt($ch, CURLOPT_COOKIEFILE, $cookie_file);
    curl_setopt($ch, CURLOPT_COOKIEJAR, $cookie_file); 
    curl_setopt($ch, CURLOPT_POST, $is_POST);
    if($is_POST){
      curl_setopt($ch, CURLOPT_POSTFIELDS, $params);  
    }

    $result = curl_exec($ch);
    $error = curl_error($ch);           

    return $result;
  }

  private function setConfigCH($ch){
    $this->ch = $ch;
  }
}
