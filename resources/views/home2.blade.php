@extends('layouts.AcademyLayout')

@section('head')
<meta name="description" content="{{ $post->meta_description }}"/>
<meta name="robots" content="noodp"/>
<link rel="canonical" href="{{ request()->url() }}" />
<meta property="og:locale" content="es_ES" />
<meta property="og:type" content="article" />
<meta property="og:title" content="{{ $post->title }}" />
<meta property="og:description" content="{{ $post->meta_description }}" />
<meta property="og:url" content="{{ request()->url() }}" />
<meta property="og:site_name" content="Contabilizalo" />
<meta property="article:author" content="https://www.facebook.com/pages/Contabilizalocom/559714470714981" />
<meta property="article:section" content="{{ $post->category->title }}" />
@foreach($post->meta_keyword_array as $keyword)
<meta property="article:tag" content="{{ trim($keyword) }}" />
@endforeach

<meta name="facebook-domain-verification" content="o83hphuek0j61osz4gvw7h42ysvh2d" />

<!-- Facebook Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '292038629361004');
fbq('track', 'PageView');
</script>
<noscript><img height="1" width="1" style="display:none"
src="https://www.facebook.com/tr?id=292038629361004&ev=PageView&noscript=1"
/></noscript>
<!-- End Facebook Pixel Code -->
@endsection

@section('content')
<div class="card-panel #000000 black mt-0" style="padding: 0;">
  <div class="container">
    <div class="row white-text text-darken-2 center-text">
      <div class="col s12 m8">
        <h1 style="font-size: 1.6rem; text-align: center;">Formate Online Como Experto en Excel, programación y nuevas tecnologías</h1>   
        <!--<p>automatiza procesos como un pro en segundos</p>-->
        <img src="https://academy.contabilizalo.com/images/index_banner.png" class="responsive-img">
        <div>
          <p><i>El mundo esta avanzando a pasos agigantados, no te quedes atrás!</i></p>
        </div>
        <hr>
        <div class="row">
          <div class="col">            
            <p><i class="material-icons left">school</i> +1300 Estudiantes</p>
          </div>
          <div class="col">           
            <p>
              <span></span>
              <span class="yellow-text">
              <i class="material-icons right">star</i>
              <i class="material-icons right">star</i>
              <i class="material-icons right">star</i>
              <i class="material-icons right">star</i>
              <i class="material-icons right">star</i>
              </span>
            </p>
          </div>
          <div class="col">
            <p>
              <i class="material-icons right">language</i> Español          
            </p>
          </div>        
          <div class="col">
            <div>
              <a href="#our-courses" data-url-id="" style="width: 100%;" class="waves-effect waves-light btn-small blue modal-trigger"
              data-title=""
              ><i class="material-icons right">play_circle_outline</i>Ver Todos nuestros cursos</a>
            </div>
          </div>  
        </div>        

        

        <!--<video ref="thevideo" id="coursevideo" class="responsive-video" controls autoplay>
            <source src="/videos/view/?path=courses/vba-excel/01_bienvenida/bienvenida.mp4" type="video/mp4">
        </video>-->
      </div>
      <div class="col s12 m4">
        
        <div class="row black-text">
          <div class="col s12">
            <div class="card">              
              <div class="card-content">
                <h5>Aprende en grande</h5>
                <hr>
                <div>
                  @foreach($global_advantages as $key => $opt)
                    <p>
                      {!! $opt->icon !!} 
                      <span class="grey-text darken-4">                        
                        {{ $opt->caption }}               
                      </span> 
                    </p>
                    <br>
                  @endforeach        
                </div>
              </div>
              <div class="card-action">
                <a style="width: 100%;"  class="waves-effect waves-light btn-large full pulse modal-trigger blue darken-4" href="https://academy.contabilizalo.com/memberships"
                >
                <i class="material-icons right">keyboard_arrow_right</i>Registrate ahora</a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div><!-- end row -->
  </div><!-- end container-->
</div>
<div class="container">
  <h2 style="font-size: 1.5rem;" class="center-align">
    No te compartimos un curso, te enseñamos DESDE CERO los pasos del éxito!
  </h2>
  <br>

  <div class="row">
    <div class="col s12 m6">      
    
      <div class="card">
        <div class="card-image">
          <img src="https://academy.contabilizalo.com/images/web-route.png">
          <span class="card-title">
            Desarrollador Web Full Stack
          </span>
        </div>
        <div class="card-content">
          <p>Para lograr crear cosas asombrosas gracias a la programación, como aplicaciones WEB, de escritorio y demás, es necesario dominar no una sino varias tecnologías, en esta ruta aprenderás todo lo necesario para que construyas lo que te pidan o lo que imagines.</p>
          <ul>
            <li>HTML5</li>
            <li>CSS3</li>
            <li>Javascript</li>
            <li>PHP</li>
            <li>y otras tecnologías más...</li>
          </ul>
        </div>
        <div class="card-action">          
          <a href="/memberships">PRÓXIMAMENTE >></a>
        </div>
      </div>

    </div>

    <div class="col s12 m6">      
    
      <div class="card">
        <div class="card-image">
          <img src="https://academy.contabilizalo.com/images/excel-route.png">
          <span class="card-title">
            Ruta Experto en Excel
          </span>
        </div>
        <div class="card-content">
          <p>Excel ya no son solo formulas y tablas dinámicas, ahora hay mucho más, en la ruta del Experto en Excel aprenderás todo lo necesario para que te admiren en las empresas o crees tus propios proyectos bajo esta poderosa herramienta. Si, desde cero, no es necesario que sepas nada.</p>

          <ul>
            <li>Formulas y funciones</li>
            <li>Tablas dinámicas</li>
            <li>Power Query</li>            
            <li>Power Pivot</li>
            <li>Macros y mucho más...</li>
          </ul>
        </div>
        <div class="card-action">
          <a href="https://academy.contabilizalo.com/ruta/ruta-excel-full-pro">QUE CONTIENE ESTA RUTA</a>
        </div>
      </div>

    </div>
    
  </div>  

  <h5 class="center-align" id="our-courses">Cursos a los que tendrás acceso de INMEDIATO</h5>

  <div class="row">
    <div class="col s12 m6">
      <ul class="collection">
        @foreach($coursesLists->list_1 as $course)
        <li onclick="window.location.href='https://academy.contabilizalo.com/courses/{{ $course->slug }}';" class="collection-item hoverable avatar" style="cursor:pointer;">
          <img src="https://academy.contabilizalo.com{{ $course->imgs_path->thumbnail }}" alt="" class="circle">
          <span class="title">{{ $course->title }}</span>
          <p>
            <a href="https://academy.contabilizalo.com/courses/{{ $course->slug }}">Vista previa
              @if(in_array($course->id, $publicFreeCourses))
                <span class="badge">GRATIS</span>
              @endif
            </a>
          <br>
            <span class="red-text">
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
            </span>
            <!--<span>{{ json_decode($course->cache)->qualification }}</span>-->
          </p>
          <a href="https://academy.contabilizalo.com/courses/{{ $course->slug }}" class="secondary-content"><i class="material-icons">remove_red_eye</i></a>
        </li>
        @endforeach
      </ul>
    </div>
    <div class="col s12 m6">
      <ul class="collection">
        @foreach($coursesLists->list_2 as $course)
        <li onclick="window.location.href='https://academy.contabilizalo.com/courses/{{ $course->slug }}';" class="collection-item hoverable avatar" style="cursor:pointer;">
          <img src="https://academy.contabilizalo.com{{ $course->imgs_path->thumbnail }}" alt="" class="circle">
          <span class="title">{{ $course->title }}</span>
          <p>
            <a href="https://academy.contabilizalo.com/courses/{{ $course->slug }}">Vista previa
              @if(in_array($course->id, $publicFreeCourses))
                <span class="badge">GRATIS</span>
              @endif
            </a>
          <br>
            <span class="red-text">
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
             <i class="material-icons">grade</i>
            </span>
            <!--<span>{{ json_decode($course->cache)->qualification }}</span>-->
          </p>
          <a href="https://academy.contabilizalo.com/courses/{{ $course->slug }}" class="secondary-content"><i class="material-icons">remove_red_eye</i></a>
        </li>
        @endforeach
      </ul>
    </div>
  </div>

  <div class="row">
    <div class="col s12 m6">
      <div class="card" style="box-shadow: none;">
        <div class="card-content">
          <h3>Aprende a tu ritmo</h3>
          <p>Nuestros cursos ya se encuentran disponibles en la plataforma de capacitación, por lo que podrás acceder a ellos cuando desees y desde donde desees.</p>
        </div>
      </div>
    </div>

    <div class="col s12 m6">
      <img class="responsive-img" src="https://academy.contabilizalo.com/images/aprende_a_tu_ritmo.png">
    </div>

  </div>

  <div class="row">
    <div class="col s12 m6">
      <img class="responsive-img" src="https://academy.contabilizalo.com/images/te_damos_la_guia.png">
    </div>

    <div class="col s12 m6">
      <div class="card" style="box-shadow: none;">
        <div class="card-content">
          <h3>Te damos la guía</h3>
          <p>Una de las principales razones por las que abandonamos nuestros estudios, es debido a la falta de una correcta guía. En <strong>ConTabilizalo Academy</strong>, no solo te compartimos un curso en video, te damos los pasos que te ayudarán a lograr tu objetivo.</p>
        </div>
      </div>
    </div>

  </div>

  <div class="row">   

    <div class="col s12 m6">
      <div class="card" style="box-shadow: none;">
        <div class="card-content">
          <h3>Clases en Vivo</h3>
          <p>Nuestros contenidos se encuentran pricipalmente en video, sin embargo, con base en las preguntas de nuestros estudiantes realizamos clases en vivo para despejar dudas según el curso que se encuentre adelantando.</p>
        </div>
      </div>
    </div>

    <div class="col s12 m6">
      <img class="responsive-img" src="https://academy.contabilizalo.com/images/clases_en_vivo.png">
    </div>

  </div><!-- end row -->

</div><!-- end second container-->

@endsection

@section('scripts')
  <script type="text/javascript" src="{{ asset('js/cookie.js') }}"></script>
  <script type="text/javascript"
        src="//www.google.com/cse/brand?form=cse-search-box-form-id&inputbox=cse-search-input-box-id">
  </script>
  <!-- End of Google branding watermark -->

  <!-- Element code snippet -->
  <script type="text/javascript">
    function executeQuery() {
      var input = document.getElementById('cse-search-input-box-id');
      var element = google.search.cse.element.getElement('searchresults-only0');
      if (input.value == '') {
        element.clearAllResults();
      } else {
        element.execute(input.value);
      }
      return false;
    }
  </script>  
@endsection