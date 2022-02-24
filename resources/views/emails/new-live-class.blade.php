@component('mail::message')
<img src="https://contabilizalo.com/images/email/clase_en_vivo_24_febrero.png" />
<br>
<p><strong>HOLA, {{ strtoupper($suscriber->name) }}</strong></p>
<p>Hoy tendremos clase en vivo (GRATUITA) en nuestro canal de <span style="color:white; background: red; padding: 6px;border-radius: 6px;">YouTube</span><strong> (ConTabilizaloCom)</strong> y queremos que asistas.</p>
<p style="text-align: center;">TEMA:</p>
<h1 style="text-align:center; background: #0c7869; color:white; padding: 7px 3px;">
	POWER PIVOT Y TABLAS DINÁMICAS CON SUPER PODERES
</h1>
<br>
<ul>
<li><strong>DÍA: 24 de Febrero de 2022.</strong></li>
<li><strong>HORA: 7:00 PM (Hora Colombiana)</strong></li>
<li><strong>Donde:</strong> por nuestro canal de Youtube (ConTabilizalo)</li>
<li><strong>link de acceso:</strong> <a href="https://youtu.be/Pu0YtFKHfI4">https://youtu.be/Pu0YtFKHfI4</a></li>
</ul>
<br>
<p><strong>¿Que debo hacer para acceder?.</strong> Solo ingresar en el siguiente enlace a las 7:00 PM hora colombiana</p>

<ul>
	<li>Hora Costa Rica, México: <strong>6:00PM</strong></li>
	<li>Hora Colombia, Perú, Ecuador, Panamá: <strong>7:00PM</strong></li>
	<li>Hora Bolivia, Venezuela: <strong>8:00PM</strong></li>
	<li>Hora Chile, Uruguay, Paraguay, Argentina: <strong>9:00PM</strong></li>	
</ul>

<h1 style="text-align: center;color:red; font-size: 1.7rem;">¡TE VEO EN CLASE!</i></h1>

<p style="text-align: center;">✅ Guarda este correo para acceder a la hora indicada.<br>

@component('mail::button', ['url' => 'https://youtu.be/Pu0YtFKHfI4', 'color' => 'red'])
Acceso a la clase
@endcomponent

<p><strong>Enlace de acceso:</strong><br>
<a href="https://youtu.be/Pu0YtFKHfI4">https://youtu.be/Pu0YtFKHfI4</a>
</p>

@component('mail::panel')
Te veo en clase,<br>
# Wilmer Cordoba, ConTabilizalo Academy
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
<br>
<a href="https://www.facebook.com/ConTabilizaloCom">Siguenos en Facebook</a> || 
<a style="color:red;" href="https://www.youtube.com/c/Contabilizalo">Suscribete a Youtube</a>

<hr>
<a style="font-size: 10px;" href="{{ route('promo.delete.suscriber', ['e' => $suscriber->email, 'id' => $suscriber->id]) }}">Salir de esta lista</a>
@endcomponent

@component('mail::panel')
<div style="background: #000; padding:5px;">
<p style="color:#babcbf; font-size: 0.7rem; text-align: center;"><strong><span style=color:yellow;">ConTabilizalo Academy</span>,</strong> es una plataforma online dedicada a impartir conocimiento y generación de valor a sus estudiantes y/o socios.</p>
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
