@component('mail::message')
<img src="https://academy.contabilizalo.com/images/emails/promo_for_excel_vba_suscribers.png" />
<br>
<p><strong>{{ strtoupper($suscriber->name) }}, queremos premiarte!</strong></p>
<p>Ya eres alumno de <em style="color:#f1853b;"><strong>EXCEL</strong></em>, en <strong>ConTabilizalo - Hotmart</strong> y por ser parte de la familia queremos que aproveches esta opción POR TIEMPO LIMITADO!</p>
<h1 style="text-align:center; background: #f1853b; color:white; padding: 7px 3px;">¡CONVIERTETE HOY EN UN ALUMNO PLATINUM!</h1>

<p style="color:grey; text-align:center;">Tendrás acceso a TODO el contenido de la <em><strong>CONTABILIZALO ACADEMY <span style="color:red;">DE POR VIDA:</span></strong></em></p>

<ul>
<li>Excel 0 a 100 (Power Query, Power Pivot)</li>
<li>Curso Completo de Power BI + DAX</li>
<li>Curso Completo de Macros (Sin Programar)</li>
<li>Curso completo Excel VBA</li>
<li>Curso Completo de WEB Scraping</li>
<li>+ Actualizaciones de por vida</li>
<li>+ Descargas</li>
<li>+ Acceso 24/7</li>
<li>+ Clases en vivo</li>
<li>+ Certificado por cada curso</li>
</ul>

<p style="color:grey;">!Y muchos beneficios más!</p>

<h1 style="text-align: center;color:red; font-size: 1.7rem;">¡El reloj corre, pero aún estás a tiempo!</i></h1>

<p style="text-align: center;">✅ Cosas nuevas te esperan en EXCEL y tecnologías del futuro.<br>

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/memberships?promo=alm&sus='.$suscriber->email, 'color' => 'blue'])
Me interesa
@endcomponent

@component('mail::panel')
Te veo en clase,<br>
# Wilmer Cordoba, ConTabilizalo Academy
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
<br>
<a href="https://www.facebook.com/ConTabilizaloCom">Siguenos en Facebook</a> || 
<a style="color:red;" href="https://www.youtube.com/c/Contabilizalo">Suscribete a Youtube</a>
<hr>
<p style="text-align: center; background: #f1853b; color:white; padding: 7px 7px;">
<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}%20[Alumno],%20EXCEL%20y%20quiero%20ser%20PLATINUM" style="color:#000;">
Whatsapp: +57 312 4910627</a> || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}%20[Alumno],%20EXCEL%20y%20quiero%20ser%20PLATINUM" style="color:#000;">		
	Contactar:: <img width="25" src="https://academy.contabilizalo.com/images/whatsapp-symbol.svg" /></a>
</p>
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
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}%20[Alumno],%20EXCEL%20y%20quiero%20ser%20PLATINUM" style="color:yellow;">Contactar>></a>
</p>
</div>
@endcomponent
@endcomponent
