@component('mail::message')
<img src="https://contabilizalo.com/logocontabilizalo-300x82.png" />
<br>
# hola, {{ strtoupper($data['name']) }}.
<p>Bienvenido a nuestra plataforma de estudio</p>
<p>Estos son tus datos de acceso a:</p>

@component('mail::panel')
<strong><i>CONTABILIZALO ACADEMY</i></strong>
@endcomponent


@if(isset($data['email']))
<p><span style="color:orange;">Usuario: </span>{{ $data['email'] }}</p>
@endif

@if(isset($data['password']))
<p><span style="color:orange;">Contraseña: </span>{{ $data['password'] }}</p>
@endif

<span>- Puedes acceder 24/7</span><br>
<span>- Desde qualquier lugar del mundo</span>

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/dashboard', 'color' => 'red'])
Acceder >>
@endcomponent

<p>Únete a nuestra comunidad de TELEGRAM para estar informado de clases en vivo, eventos, nuevas actualizaciones y mucho más.</p>

@component('mail::button', ['url' => 'https://t.me/soycontabilizer', 'color' => 'blue'])
Unirme a TELEGRAM >>
@endcomponent

@component('mail::panel')
Saludos,<br>
# Grupo de - <a target="_blank" href="https://contabilizalo.com">ConTabilizalo Academy</a>
@endcomponent
@endcomponent
