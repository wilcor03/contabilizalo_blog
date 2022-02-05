@component('mail::message')
<img src="https://contabilizalo.com/images/email/automatiza_banner.png" />
<div style="text-align: left;">
<br>
<p>Hola, <strong>{{ strtoupper($suscriber->name) }},</strong></p>
<p>Así estuvo la clase de:</p>

<i>AUTOMATIZACIÓN DE REPORTES CONTABLES Y ADMINISTRATIVOS CON EXCEL</i></p>
<p style="text-align: left;">
<h1 style="text-align:center;">Puedes verla completa desde Aquí</h1>
</p>

<p>Hora: <strong>20:00</strong> (Hora de colombia).</p>

@component('mail::button', ['url' => 'https://youtu.be/3LCUPSJ5yXw', 'color' => 'green'])
Ver Clase >>
@endcomponent

<h1 style="text-align: center; background:red; color:white;">QUIERO QUE HAGAS PARTE DE LA <i>CONTABILIZALO ACADEMY</i></h1>
<h2 style="text-align: center; color:grey;">y seas un ConTabilizer nivel PRO</h2>

<p>✅ <strong>Aprovecha esta super oportunidad por TIEMPO LIMITADO:</strong><br>

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/memberships?promo=xpyz', 'color' => 'blue'])
Acceder a la C. Academy >>
@endcomponent

</div>

@component('mail::panel')
Te veo en clase,<br>
# Wilmer Cordoba
ConTabilizalo.com
<br>
<a href="https://www.facebook.com/ConTabilizaloCom">Siguenos en Facebook</a>
<hr>
<a style="font-size: 10px;" href="{{ route('promo.delete.suscriber', ['e' => $suscriber->email, 'id' => $suscriber->id]) }}">Salir de esta lista</a>
@endcomponent
@endcomponent
