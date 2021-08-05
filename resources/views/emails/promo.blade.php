@component('mail::message')
<img src="https://contabilizalo.com/logocontabilizalo-300x82.png" />
<br>
<div style="text-align: justify;">
<br>
<p style="text-align: justify;">
<strong>{{ strtoupper($suscriber->name) }},</strong> fuiste parte de la semana de certificación gratuita en Excel.
</p>
<p style="text-align: justify;">Un viaje de más de 6,000 personas en el que espero hayas aprendido, tienes mi palabra que mi intención fue darte información de la mejor calidad posible.</p>

<p style="text-align: justify;">Dicho esto me gustaría escucharte a ti.</p>

<p style="text-align: justify;"><a href="https://docs.google.com/forms/d/e/1FAIpQLSej1EomQU6532bNzVJBZVc639uBNkKPM0CNmy3ThuvrPXxpPw/viewform">Realizar la encuesta</a></p>

<p style="text-align: justify;">Me gustaría saber de verdad que te pareció esta formación:</p>

<ul>
	<li>si te ha sido útil...</li>
	<li>si no te ha gustado...</li>
</ul>
<p style="text-align: justify;">Todo anónimo , para que tengas la libertad de darnos tu opinión.</p>

<p><strong>PD: solo demoras 1 minuto para responder esta encuesta.</strong></p>

<p style="text-align: justify;"><a href="https://docs.google.com/forms/d/e/1FAIpQLSej1EomQU6532bNzVJBZVc639uBNkKPM0CNmy3ThuvrPXxpPw/viewform">Realizar la encuesta</a></p>

@component('mail::button', ['url' => 'https://docs.google.com/forms/d/e/1FAIpQLSej1EomQU6532bNzVJBZVc639uBNkKPM0CNmy3ThuvrPXxpPw/viewform', 'color' => 'green'])
Quiero contestar la encuesta >> 
@endcomponent
</div>

@component('mail::panel')
Un fuerte abrazo,<br>
# Wilmer Cordoba
ConTabilizalo.com
<br>
<a href="https://www.facebook.com/ConTabilizaloCom">Siguenos en Facebook</a>
<hr>
<a style="font-size: 10px;" href="{{ route('promo.delete.suscriber', ['e' => $suscriber->email, 'id' => $suscriber->id]) }}">Salir de esta lista</a>
@endcomponent
@endcomponent
