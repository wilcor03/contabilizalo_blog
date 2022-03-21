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
