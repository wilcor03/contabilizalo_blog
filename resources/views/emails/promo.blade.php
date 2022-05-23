@component('mail::message')
<img src="https://contabilizalo.com/images/email/curso_online_excel_vivo.png" />
<br>
<p><strong>{{ strtoupper($suscriber->name) }}</strong></p>
<p>Queremos darte la oportunidad de dominar <strong>Excel</strong> en tan solo 4 días, 100% en vivo.</p>
<h1 style="text-align:center; background: green; color:white; padding: 7px 3px;">
	<i>LO QUE NECESITAS APRENDER DE EXCEL PARA EL TRABAJO</i>
</h1>
<p>Algunas veces quisieras aprender Excel para lograr ese trabajo que tanto has buscado o reforzar tus habilidades con esta herramienta.</p>
<p>En este curso 100% Online te enseñaré todo lo necesario para que cuando estés en frente de un libro de <strong>Excel</strong> lo domines a la perfección.</p>
<div style="font-size: 0.8em;">
<h2 style="text-align: center; color:red;">¿QUE APRENDERÁS EN ESTE CURSO?</h2>
<h3 style="color:green;">CLASE 1 (24 mayo):</h3>
<ul>
<li>Interfaz de Excel</li>
<li>Funciones que debes dominar</li>
<li>Anidamiento de funciones de Excel</li>
</ul>
<h3 style="color:green;">CLASE 2 (25 mayo):</h3>
<ul>
<li>Inserción de Filtros básicos</li>
<li>Uso práctico de Filtros Avanzados</li>
<li>Validación de datos</li>
<li>Automatización Power Query</li>
</ul>
<h3 style="color:green;">CLASE 3 (26 mayo):</h3>
<ul>
<li>Formatos condicionales y estilos</li>
<li>Tablas dinámicas</li>
<li>Combinación de Tablas dinámicas</li>
</ul>
<h3 style="color:green;">CLASE 4 (27 mayo):</h3>
<ul>
<li>Introducción a gráficos</li>
<li>Desarrollo de Dashboards avanzados</li>
<li>Comienzo con macros de Excel</li>
</ul>
</div>
<p>Aprenderás esto y mucho más, 100% en vivo para que podamos interactuar!</p>

<h2>NOTA: las clases inician el día 24 de Mayo de 2022. Por lo que tienes poco tiempo para suscribirte y los cupos son limitados!</h2>

<h2 style="text-align: center;">APARTA TU CUPO Y TE VERÉ EN CLASE!</h2>

@component('mail::button', ['url' => 'https://balooweb.com/excel-en-vivo/', 'color' => 'red'])
INSCRIBETE AQUÍ >>
@endcomponent

@component('mail::panel')
Saludos,<br>
# Wilmer Cordoba, ConTabilizalo Academy
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
<br>
<a href="https://www.facebook.com/ConTabilizaloCom">Siguenos en Facebook</a> || 
<a style="color:red;" href="https://www.youtube.com/c/Contabilizalo">Suscribete a Youtube</a>
<hr>
<p style="text-align: center; background: #f1853b; color:white; padding: 7px 7px;">
<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}" style="color:#000;">
Whatsapp: +57 312 4910627</a> || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}" style="color:#000;">		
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
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}" style="color:yellow;">Contactar>></a>
</p>
</div>
@endcomponent
@endcomponent
