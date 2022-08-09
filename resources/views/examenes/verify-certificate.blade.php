@extends('layouts.Blog.cerulean_bwacth')

@section('content')
	<h1>VERIFICACIÓN DE CERTIFICACIÓN</h1>
	@if(request()->has('tt'))
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual y en vivo impartida entre los días 27 de marzo de 2021 y el día 3 de Abril de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 6 horas y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>
				<li>Respondió un cuestionario de 12 preguntas relacionadas con los temas tratados y las aprobó satisfactoriamente.</li>
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && !request()->has('day'))
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el día 18 de mayo de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 1 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20210626')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el día 26 de junio de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 1 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> introducción a Excel, Power Query, Power Pivot y elaboración de Dashboard en Excel</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20210628')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el día 28 de junio de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 1 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> introducción a Excel, macros y programación de formularios VBA con Excel.</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20211016')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el día 16 de Octubre de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 1 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> introducción a Excel, macros y automatización con POWER QUERY.</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20211023')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el día 22 y 23 de Octubre de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 2 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> Manejo e implementación de Tablas dinámicas y Dashboards en Excel.</li>
			</ul>
		</p>
	@endif


	@if(request()->has('wb') && request()->day == '20211119')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante los días 17, 18 y 19 de Noviembre de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 3,5 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> Manejo e implementación de Tablas dinámicas, Dashboards y Power Query en Excel.</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20211215')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante los días 15 y 16 de Diciembre de 2021 de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 3 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> Manejo de inventarios en Excel y Análisis de datos.</li>
			</ul>
		</p>
	@endif
	@if(request()->has('wb') && request()->day == '20220325')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el Día 25 de marzo de 2022, de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 2 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong> Manejo de inventarios en Excel y Análisis de datos.</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20220429')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el Día 27 y hasta el 29 de abril de 2022, de manera Gratuita.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 5 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>La persona asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar, youtube y Facebook</li>
				<li><strong>Temas tratados:</strong></li>
				<li>Formulas y funciones de Excel</li>
				<li>Táblas dinámicas</li>
				<li>Automatización con Power Query</li>
			</ul>
		</p>
	@endif

	@if(request()->has('wb') && request()->day == '20220622')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como asistente efectivo a la capacitación virtual durante el Día 24 y hasta el 27 de mayo de 2022.
		</p>
		<p>
			Esta capacitación se llevó a cabo durante aproximadamente 8 hora(s) y se impartió a través de la modalidad de Webinar.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>asistió y/o se retroalimento del contenido impartido y publicado a través de la plataforma de Webinar</li>
				<li><strong>Temas tratados:</strong></li>
				<li>Formulas y funciones de Excel</li>
				<li>Táblas dinámicas intermedias</li>
				<li>Validación de datos</li>
				<li>Automatización con Power Query</li>
				<li>Diseño de Dashboards</li>
				<li>Introducción a macros</li>				
			</ul>
		</p>
	@endif
	@if(request()->has('wb') && request()->day == '99999999')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como estudiante del curso de Excel 0 a Profesional
		</p>
		<p>
			Esta capacitación se llevo a cabo de manera online.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>Adquirío el conocimiento relacionado en nuestra plataforma ConTabilizalo Academy</li>
				<li><strong>Temas tratados:</strong></li>
				<li>Formulas y funciones de Excel</li>
				<li>Táblas dinámicas intermedias</li>
				<li>Validación de datos</li>
				<li>Automatización con Power Query</li>
				<li>Diseño de Dashboards</li>
				<li>Introducción a macros</li>				
			</ul>
		</p>
	@endif
	@if(request()->has('wb') && request()->day == 'c-grabadora-m')
		<p class="text-muted">
			la persona: <strong>{{ Str::upper($student->name) }}</strong> reposa en nuestra base de datos como estudiante del curso de Grabadora de Macros en Excel
		</p>
		<p>
			Esta capacitación se llevo a cabo de manera online.
		</p>
		<p>
			La certificación impartida por <strong>ConTabilizalo</strong> da fé de que la persona:
			<ul>				
				<li>Adquirío el conocimiento relacionado en nuestra plataforma ConTabilizalo Academy</li>
				<li><strong>Temas tratados:</strong></li>
				<li>Grabadora de macros</li>
				<li>Uso Intermedio de Código VBA Excel</li>
				<li>Referencias relativas y absolutas en Macros</li>
				<li>Creación de sistemas intermedios con macros</li>
				<li>Interacción con celdas, hojas, libros con macros</li>
			</ul>
		</p>
	@endif

<div class="alert alert-info">
	<p>
		Responsable: <strong>WILMER CORDOBA</strong>
	</p>
	<small>CEO ConTabilizalo</small>
	<p><a href="https://contabilizalo.com">www.contabilizalo.com</a></p>
</div>
	
@endsection