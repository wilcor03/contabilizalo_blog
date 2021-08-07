@component('mail::message')
<img src="https://contabilizalo.com/images/email/automatiza_banner.png" />
<div style="text-align: left;">
<br>
<p>Hola, <strong>{{ strtoupper($suscriber->name) }},</strong></p>
<p>Soy <strong>Wilmer Cordoba</strong> de <i>ConTabilizalo.com</i> y quiero contarte una breve experiencia que tuve gracias a <strong>Excel</strong>.</p>
<p style="text-align: left;">

En definitiva, Excel. Es una de las más poderosas herramientas para el análisis y manipulación de datos, sin embargo su poder no llega hasta ahí; Excel no son sólo fórmulas y tablas dinámicas.
</p>
<p style="text-align: left;"><strong>En mi experiencia personal</strong>, con Excel, logre no solo perfeccionar mi trabajo, sino elaborar informes complejos en segundos, manipular grandes cantidades de datos sin margen de error con un clic, imprimir facturas en bloque e incluso crear mis propias aplicaciones que compartía con mis compañeros de trabajo o hasta el gerente de la compañía; inclusive llegue a venderlas. Excel mejoró completamente mi calidad de vida y me ayudó a ganar un recurso irrecuperable, <strong>EL TIEMPO</strong>.</p>

<p style="text-align: left;">El secreto de como hacerlo, lo comparto en su totalidad, en un completo curso llamado <strong><i>EXCEL VBA PRO</i></strong> y puedes ver en qué consiste haciendo click en este enlace:</p>

@component('mail::button', ['url' => 'https://excel-vba-pro.contabilizalo.com/', 'color' => 'green'])
Qué es EXCEL VBA PRO
@endcomponent

<p style="text-align: left;"></p>

<p style="text-align: left;">Excel, es una herramienta que no solo es utilizada en una gran cantidad de empresas a nivel mundial, sino que es imprescindible, tu trabajo o incluso tu emprendimiento pueden depender de ella.</p>

<h2><i>LA PROMESA</i></h2>

<p style="text-align: left;">A veces intentas sobresalir en algún área específica de la empresa, sin embargo, hay mucha competencia u otras razones que te limitan para lograr tus objetivos profesionales. Aquí llega Excel VBA para salverte. Si pretendes sobresalir gracias al uso de Excel, tu camino va a ser más rápido y seguro, si piensas en tus compañeros de trabajo, la gran mayoría no tiene un nivel avanzado en esta herramienta, por eso esta será tu oportunidad de ser el líder.</p>

<p>Ten presente, el tiempo que inviertas puliendo tus habilidades con Excel jamás es perdido.</p>

@component('mail::button', ['url' => 'https://excel-vba-pro.contabilizalo.com/', 'color' => 'green'])
Quiero más información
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
