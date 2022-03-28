@component('mail::message')
<img src="https://contabilizalo.com/images/email/email_ale_accedes_a_todo.png" />
<br>
<p><strong>{{ strtoupper($suscriber->name) }}, Queremos que seas parte de la familia ConTabilizalo Academy</strong></p>
<p style="text-align: center;">Accede a TODOS nuestros cursos, los de ahora y los futuros con esta super OPORTUNIDAD y asegura tu aprendizaje en <strong>Excel</strong> y otras super tecnologías.</p>
<h2 style="text-align:center; font-size: 24px; color:red;">¡SOLO POR HOY! <span style="font-size: 30px; color:green;">85%</span> de ahorro!</h2>

<h1 style="text-align:center; background: #f1853b; color:white; padding: 7px 3px;">
	ACCEDE A TODOS NUESTROS CURSOS:
</h1>
<div>
	<div style="max-width:49%; float: left;">
		@foreach($setting['opt_values']['list_1'] as $set)
		<div>	
			<div style="max-width: 70%; margin: auto;">
				<img src="https://academy.contabilizalo.com/{{ $set['imgs_path']['mockup']}}">
			</div>
			<h2 style="text-align:center;margin-top: 10px; color:orange;">{{ $set['title'] }}</h2>	
			<p style="text-align:center;">
				{{ Str::limit($set['complements']['mockup_desc'], 100) }}
			</p>
			
		</div>
		@endforeach
	</div>

	<div style="max-width: 49%; float: left;">
		@foreach($setting['opt_values']['list_2'] as $set)
		<div>	
			<div style="max-width: 70%; margin: auto;">
				<img src="https://academy.contabilizalo.com/{{ $set['imgs_path']['mockup']}}">
			</div>
			<h2 style="text-align:center;margin-top: 10px; color:orange;">{{ $set['title'] }}</h2>	
			<p style="text-align:center;">
				{{ Str::limit($set['complements']['mockup_desc'], 100) }}
			</p>			
		</div>
		@endforeach
	</div>
</div>

<hr>	
<div style="clear:both;">

<h1 style="background: green; color:white; text-align:center;">Tendrás acceso a TODO el contenido de la <em><strong>CONTABILIZALO ACADEMY <span style="color:yellow;">DE POR VIDA:</span></strong></em></h1>
<ul>
<li>+ Actualizaciones de por vida</li>
<li>+ Descargas</li>
<li>+ Acceso 24/7</li>
<li>+ Clases en vivo</li>
<li>+ Certificado por cada curso</li>
<li>+ Acceso desde cualquier país</li>
<li>+ Aprende a tu ritmo</li>
</ul>

<p style="color:grey;">!Y muchos beneficios más!</p>

<h1 style="text-align: center;color:red; font-size: 1.7rem;">¡El reloj corre, pero aún estás a tiempo!</i></h1>

<p style="text-align: center;">✅ Cosas nuevas te esperan en EXCEL y tecnologías del futuro.<br>

</div>

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/memberships?promo=alm&sus='.$suscriber->email, 'color' => 'green'])
Obtener beneficios >>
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
<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}%20y%20quiero%20la%2085-PROMO" style="color:#000;">
Whatsapp: +57 312 4910627</a> || 
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}%20y%20quiero%20la%2085-PROMO" style="color:#000;">		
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
	<a href="https://api.whatsapp.com/send?phone=573124910627&text=Hola%20mi%20nombre%20es%20{{ strtoupper($suscriber->name) }}%20y%20quiero%20la%2085-PROMO" style="color:yellow;">Contactar>></a>
</p>
</div>
@endcomponent
@endcomponent
