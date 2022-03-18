@component('mail::message')
<img src="https://contabilizalo.com/images/email/evento_hoy_william_dusan.png" />
<div style="text-align: left;">
<br>
<p>Hola, <strong>{{ strtoupper($suscriber->name) }},</strong></p>
<p>Hoy es nuestra cita con William Dusan en WEBINAR, <strong>a las 8:00 PM (Hora de Colombia)</strong></p>

<h1 style="background: green; color:white; text-align: center;">
<i>RENTA PERSONAS JURÍDICAS Y DILIGENCIAMIENTO FORMATO DIAN 2516</i>
</h1>
<p style="text-align: left;">
<h1 style="text-align:center;">No faltes, puedes ingresar 5 minutos antes de que arranquemos; en este enlace:</h1>
</p>

<p>Dia: Viernes 18 de Marzo de 2022.</p>
<p>Hora: <strong>8:00 PM</strong> (Hora de Colombia).</p>
<p>🔴 EN VIVO!</p>
@component('mail::button', ['url' => 'https://youtu.be/2jKdVizJgV8', 'color' => 'green'])
Acceso a la clase
@endcomponent

<h1 style="text-align: center; background:red; color:white;">Únete a nuestro grupo de Whatsapp. Así te notificaremos cuando vaya a iniciar la clase</i></h1>

@component('mail::button', ['url' => 'https://chat.whatsapp.com/LnIXR5GPu0l3I3ftPw20Ca', 'color' => 'blue'])
Unirme al grupo Whatsapp >>
@endcomponent

</div>

@component('mail::panel')
Te veo en clase,<br>

# William Dusan 
<a href="https://consultorcontable.com">Consultorcontable.com</a>

#Wilmer Cordoba
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
@endcomponent

@component('mail::panel')
<div style="background: #000; padding:5px;">
<p style="color:#babcbf; font-size: 0.7rem; text-align: center;"><strong><span style="color:yellow;">ConTabilizalo y Consultorcontable</span>,</strong> son una plataforma online dedicada a impartir conocimiento y generación de valor a sus estudiantes, visitantes y/o socios.</p>
<p style="color:#babcbf; font-size: 0.6rem; text-align: center;">De esta manera ofrecemos contenido de alto valor de fácil acceso a personas que deseen aprender desde cero, reforzar sus conocimientos y potencializar sus estudios y/o carreras.</p>
<p style="color:#babcbf; font-size: 0.6rem; text-align: center;">Trabajamos en ayudarte a adquirir de la manera efectiva conocimientos en Excel, programación y tecnologías del futuro.</p>
<hr>
<p style="color:#babcbf; font-size: 0.6rem; text-align: center;">
	Siguenos en redes: <a style="color:yellow;" href="https://www.youtube.com/c/Contabilizalo">Youtube</a> | <a style="color:yellow;" href="https://www.facebook.com/ConTabilizaloCom">Facebook</a>
</p>
<br>
<p style="color:#babcbf; font-size: 0.6rem; text-align: center;">Respetamos tu privacidad, todos tus datos están seguros con nosotros. Si deseas dejar de recibir estos correos, haz clic aquí:
<a style="font-size: 10px; text-align: center; color:yellow;" href="{{ route('promo.delete.suscriber', ['e' => $suscriber->email, 'id' => $suscriber->id]) }}">Salir de esta lista</a>
</p>
<p style="text-align: center; color:#98ff98;">Whatsapp: +57 312 4910627 || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}" style="color:yellow;">Contactar>></a>
</p>
</div>
@endcomponent
@endcomponent
