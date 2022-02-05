@component('mail::message')
<img src="https://contabilizalo.com/images/email/automatiza_banner.png" />
<div style="text-align: left;">
<br>
<p>Hola, <strong>{{ strtoupper($suscriber->name) }},</strong></p>
<p>Empezamos en 5 minutos <strong>ConTabilizalo.com</strong>
<br><br>
<i>AUTOMATIZACIÓN DE REPORTES CONTABLES Y ADMINISTRATIVOS CON EXCEL</i></p>
<p style="text-align: left;">
<h1 style="text-align:center;">A continuación te comparto el enlace para que puedas verla de principio a fin.</h1>
</p>

<p>Hora: <strong>20:00</strong> (Hora de colombia).</p>

@component('mail::button', ['url' => 'https://event.webinarjam.com/channel/ContabilizaloLIve', 'color' => 'green'])
ACCEDER A CLASE >>
@endcomponent

<p><strong>Acceso a la clase:</strong> <a href="https://event.webinarjam.com/channel/ContabilizaloLIve">https://event.webinarjam.com/channel/ContabilizaloLIve</a></p>


<h1 style="text-align: center;">Contenido y cronograma</h1>

<p>✅ <strong>TEMARIO:</strong><br>
- Por que Excel es un software por excelencia
<br>
- Automatización de informes
<br>
- Tablas dinámicas
<br>
- Dashboard
<br>
- y conversión de datos avanzada.
</p>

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
