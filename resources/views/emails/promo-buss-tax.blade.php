@component('mail::message')
<img src="https://contabilizalo.com/images/email/business_t_jueves_24.png" />
<br>
<p><strong>{{ strtoupper($suscriber->name) }},</strong></p>
<p style="color:red;">Decidimos alargarte los beneficios del mega paquete <strong>BUSINESS TAX</strong>.</p>
<p>Sabemos que no solo quieres <strong>AUTOMATIZAR</strong> la elaboración de tu declaración de renta para Personas Jurídicas, sino que quieres ser experto en Excel.</p>
<p>Es por eso que que queremos darte más tiempo para que aproveches <strong>TODOS LOS BENEFICIOS.</strong></p>

<div style="clear:both;">

<h1 style="background: green; color:white; text-align:center; padding:5px;"><em>
	OBTIENES TODO UN PAQUETE DE ORO
</em></h1>

<p>Éstas son las ventajas que adquieres si obtienes tu licencia ahora:</p>

<ul style="list-style-type: none;">
<li><span style="color:green;">+</span> Herramienta <span style="color:#4291d5;">BUSINESS TAX</span> Actualizada</li>
<li><span style="color:green;">+</span> Validador automático de RUT</li>
<li><span style="color:green;">+</span> <strong>7 CURSOS, EXCEL, VBA Y POWER BI</strong></li>
<li><span style="color:green;">+</span> Descarga de manuales y recursos</li>
<li><span style="color:green;">+</span> Soporte y Capacitación en Business TAX</li>
</ul>

<p style="color:grey;">!Y muchos beneficios más!</p>

<h1 style="text-align: center;color:red; font-size: 1.7rem;">¡Válido hasta el día jueves 24 de Marzo 11:59 PM (Hora colombiana)!</i></h1>
</div>

@component('mail::button', ['url' => 'https://www.consultorcontable.com/promo-business-tax/', 'color' => 'green'])
Adquirir beneficios >>
@endcomponent

<p><strong>William Dussán (consultorcontable.com)</strong> y <strong style="color:#4291d5;">BUSINESS TAX</strong> te ayudarán a AUTOMATIZAR la elaboración de tu declaración de renta (Personas jurídicas). En minutos!</p>
<p>Nota: <strong>aplíca para versiones ESTANDAR Y CORPORATIVA</strong></p>

@component('mail::panel')
Te veo en clase,<br>

# William Dusan 
<a href="https://consultorcontable.com">Consultorcontable.com</a>

#Wilmer Cordoba
<a href="https://contabilizalo.com">ConTabilizalo.com</a>
<br>
<a href="https://www.facebook.com/ConTabilizaloCom">Siguenos en Facebook</a> || 
<a style="color:red;" href="https://www.youtube.com/c/Contabilizalo">Suscribete a Youtube</a>
<hr>
<p style="text-align: center; background: #f1853b; color:white; padding: 7px 7px;">
<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola,%20soy%20{{ strtoupper($suscriber->name) }}%20y%20quiero%20mas%20informaci%C3%B3n%20de%20la%20herramienta%20%20PeopleTAX" style="color:#000;">
Whatsapp: +57 312 4910627</a> || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola,%20soy%20{{ strtoupper($suscriber->name) }}%20y%20quiero%20mas%20informaci%C3%B3n%20de%20la%20herramienta%20%20PeopleTAX" style="color:#000;">		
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
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola,%20soy%20{{ strtoupper($suscriber->name) }}%20y%20quiero%20mas%20informaci%C3%B3n%20de%20la%20herramienta%20%20PeopleTAX" style="color:yellow;">Contactar>></a>
</p>
</div>
@endcomponent
@endcomponent
