@component('mail::message')
<img src="https://contabilizalo.com/logocontabilizalo-300x82.png" />
<br>
# {{ strtoupper($data['name']) }}, 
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

@if(isset($data['program']))
<p><span style="color:orange;">Programa: </span>{{ $data['program'] }}</p>
@endif

@component('mail::button', ['url' => 'https://academy.contabilizalo.com/dashboard', 'color' => 'red'])
Acceder
@endcomponent

@component('mail::panel')
Saludos,<br>
# Grupo de - <a target="_blank" href="https://contabilizalo.com">ConTabilizalo Academy</a>
@endcomponent
@endcomponent
