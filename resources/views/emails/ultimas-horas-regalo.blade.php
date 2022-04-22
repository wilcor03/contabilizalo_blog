@component('mail::message')
<img src="https://contabilizalo.com/images/email/email_ale_accedes_a_todo.png" />
<br>
<p><strong>¡HOLA, {{ strtoupper($suscriber->name) }}!</strong></p>
<p>Aún estas a tiempo de aprovechar esta oportunidad única y aprender con la Contabilizalo Academy a precio especial, accede a TODOS los cursos por el precio más bajo que existe:</p>

<p style="color:red;"><strong>Por ser un suscriptor, tienes derecho a esta super oportunidad de acceder a TODO el contenido de la CONTABILIZALO ACADEMY con un 85% MENOS, en semana santa.</strong></p>

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/memberships?promo=alm&sus='.$suscriber->email, 'color' => 'green'])
LO QUIERO
@endcomponent

<p>Con tu suscripción <strong>PLATINUM</strong> podrás acceder de manera ilimitada y vitalícia a TODO nuestro contenido:</p>

@component('mail::panel')
Te veo en clase,<br>
# Wilmer Cordoba, ConTabilizalo Academy
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
<p style="text-align: center; background: #f1853b; color:white; padding: 7px 7px;">
<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }},%20quiero%20más%20información%20de%20la%20promo%20SEMANA-SANTA%20" style="color:#000;">
Whatsapp: +57 312 4910627</a> || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }},%20quiero%20más%20información%20de%20la%20promo%20SEMANA-SANTA%20" style="color:#000;">		
	Contactar:: <img width="25" src="https://contabilizalo.com/images/logo-whats-ok.png" /></a>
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
