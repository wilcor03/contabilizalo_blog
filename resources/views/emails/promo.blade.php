@component('mail::message')
<img src="https://contabilizalo.com/images/email/automatiza_banner.png" />
<div style="text-align: left;">
<br>
<p>Hola, <strong>{{ strtoupper($suscriber->name) }},</strong></p>
<p>🟢 Aquí tendrás acceso a la primera clase del Evento en vivo <strong>ConTabilizalo.com</strong> <i>EXCEL MASTERS PRO</i></p>
<p style="text-align: left;">
<h1 style="text-align:center;">A continuación te comparto el enlace para que puedas verla de principio a fin.</h1>
</p>

@component('mail::button', ['url' => 'https://contabilizalo.com/taller-practico-clase-1-27-agosto-funciones-tablas-dinamicas-y-mas', 'color' => 'green'])
Ver clase >>
@endcomponent

<p style="text-align: left;">
Si quieres estar enterado de las novedades de este y más eventos únete a nuestra comunidad en <strong><i>TELEGRAM</i></strong>, suscribirte a nuestro canal de <strong><i>YOUTUBE</i></strong> y activa la campanita de notificación:
</p>

@component('mail::button', ['url' => 'https://t.me/soycontabilizer', 'color' => 'green'])
Unirme a TELEGRAM ▶︎▶︎
@endcomponent

@component('mail::button', ['url' => 'https://youtu.be/r3DkUwlrzIo', 'color' => 'red'])
Suscribirme a YOUTUBE ▶︎▶︎
@endcomponent

<ul>
<li>En TELEGRAM te notificaré de las novedades del evento</li>
<li>En YOUTUBE desarrollaremos el taller día a día en vivo</li>
</ul>

<h1 style="text-align: center;">Contenido y cronograma</h1>

<p>✅ <strong>Clase #1-27 de agosto:</strong>
Lo que debes saber de Excel aprenderás los fundamentos básicos que necesitas para aprender a dominar Excel, aprenderás a crear formulas, tablas dinámicas y manejo de información, crear formatos y más.
</p>
<p>✅ <strong>Clase #2-28 de agosto:</strong>
Manipulando datos como un pro en esta clase aprenderás el poder de las macros, cómo utilizar power query para analizar, automatizar y transformar datos.</p>

<p>✅ <strong>Clase #3-29 de agosto:</strong>
Pasando al siguiente nivel en esta clase aprenderás a usar a tu favor power pivot y DAX.</p>

<p>✅ <strong>Clase #4-30 de agosto:</strong>
Dominando los Dashboard conocerás el mundo de las dashboard y quien gana la batalla entre Excel vs Power BI.</p>
</p>
<p style="text-align: left;">
	<a href="https://contabilizalo.com/clases-en-vivo-excel-masters-pro-contabilizalo-live-01">▶︎▶︎ Ver todas las clases impartidas hasta el momento de EXCEl MASTERS PRO</a><br>	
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
