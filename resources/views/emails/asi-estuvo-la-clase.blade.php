@component('mail::message')
<img src="https://contabilizalo.com/images/email/clase_14_abril_22_xml.png" />
<br>
<p><strong>HOLA, {{ strtoupper($suscriber->name) }}</strong></p>
<p>Aquí esta la REPE de la clase de anoche, se que te va a encantar!</p>
<p style="text-align: center;">TEMA:</p>
<h1 style="text-align:center; background: #0c7869; color:white; padding: 7px 3px;">
	FACTURACIÓN ELECTRÓNICA Y TRANSFORMACIÓN DE ARCHIOS XML A EXCEL, FÁCIL
</h1>
<br>
<h1 style="text-align: center;color:red; font-size: 1.7rem;">¡TE ESPERO EN CLASE!</i></h1>

@component('mail::button', ['url' => 'https://contabilizalo.com/que-es-xml-y-como-convertir-estos-archivos-a-excel', 'color' => 'red'])
Ver clase 
@endcomponent

<h1 style="text-align:center; background: #0c7869; color:white; padding: 7px 3px;">
	TU OPORTUNIDAD POR SER SUSCRIPTOR
</h1>

<p style="text-align: center;">INSCRIBETE A LA <strong>CONTABILIZALO ACADEMY CON SUPER PROMO</strong> y conviertete en un PRO de Excel y otras tecnologías.</p>

<p style="color:red; text-align: center;"><strong>Por ser un suscriptor, tienes derecho a esta super oportunidad de acceder a TODO el contenido de la CONTABILIZALO ACADEMY con un 85% OFF, en semana santa.</strong></p>

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/memberships/excel-basico-intermedio-avanzado?promo=xpyz', 'color' => 'green'])
APROVECHAR PROMOCIÓN
@endcomponent


<!--<p><strong>Enlace de acceso:</strong><br>
<a href="https://contabilizalo.com/que-es-xml-y-como-convertir-estos-archivos-a-excel">https://contabilizalo.com/que-es-xml-y-como-convertir-estos-archivos-a-excel</a>
</p>-->

@component('mail::panel')
Te veo en clase,<br>
# Wilmer Cordoba, ConTabilizalo Academy
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
<p style="text-align: center; background: #f1853b; color:white; padding: 7px 7px;">
<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }},%20quiero%20más%20información%20de%20la%20promo%20SEMANA-SANTA%20" style="color:#000;">
Whatsapp: +57 312 4910627</a> || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }},%20quiero%20más%20información%20de%20la%20promo%20SEMANA-SANTA%20" style="color:#000;">		
	Contactar:: <img width="25" src="https://academy.contabilizalo.com/images/whatsapp-symbol.svg" /></a>
</p>
<hr>
<a style="font-size: 10px;" href="{{ route('promo.delete.suscriber', ['e' => $suscriber->email, 'id' => $suscriber->id]) }}">Salir de esta lista</a>
@endcomponent

@component('mail::panel')
<div style="background: #000; padding:5px;">
<p style="color:#babcbf; font-size: 0.7rem; text-align: center;"><strong><span style="color:yellow;">ConTabilizalo Academy</span>,</strong> es una plataforma online dedicada a impartir conocimiento y generación de valor a sus estudiantes y/o socios.</p>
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
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }},%20quiero%20más%20información%20de%20la%20promo%20SEMANA-SANTA%20" style="color:yellow;">Contactar>></a>
</p>
</div>
@endcomponent
@endcomponent
