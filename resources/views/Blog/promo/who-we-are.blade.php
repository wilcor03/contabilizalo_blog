@extends('layouts.AcademyLayout')
@section('title_page')
  <title>Que es ConTabilizalo - Quienes somos</title>
@show
@section('content')
	  <div class="section no-pad-bot" id="index-banner">
	    <div class="container">
      	<h1 class="center #4db6ac teal-text text-lighten-2">¿QUIENES SOMOS?</h1>
	    </div>
	  </div>

	  <div class="container">
	  	<p class="grey-text">En <a href="{{ url('/') }}">ConTabilizalo.com</a> llevamos mas de 12 años impartiendo conocomiento en areas contables, administrativas, laborales y más.</p>
	  	<p class="grey-text">Nuestra premisa es hacer que quines acceden a nuestros contenidos los entiendan y asimilen de manera didáctica y sensilla. Por esta razón, nos apoyamos en nuestro canal de <a href="https://www.youtube.com/c/Contabilizalo" target="_blank" class="red-text red-darken-2">YouTube</a> que ya cuenta con mas de 43.000 suscriptores y nuestro <a href="/">Sitio Web</a>, desde donde podrás acceder a mucho conocimiento gratuito, descarga de formatos, material de apoyo, links, herramientas y mucho mas.</p>

	  	<div class="row">
		    <div class="col s12 m6">
		      <div class="card red darken-1">
		        <div class="card-content white-text">
		          <span class="card-title"><i class="material-icons">ondemand_video</i> VISITA NUESTRO CANAL</span>
		          <p>Encuentra capacitación gratuita en: Excel, Contabilidad, Laboral, y mucho más.</p>
		        </div>
		        <div class="card-action">
		          <a class="white-text" href="https://www.youtube.com/c/Contabilizalo">Visitar Canal >></a>		          
		        </div>
		      </div>
		    </div>

		    <div class="col s12 m6">
		      <div class="card green darken-1">
		        <div class="card-content white-text">
		          <span class="card-title"><i class="material-icons">web</i>VISITA NUESTRO BLOG</span>
		          <p>Encuentra formatos, descarga de formatos, videos explicativos, herramientas y más.</p>
		        </div>
		        <div class="card-action">
		          <a class="white-text" href="/">Visitar Blog >></a>		          
		        </div>
		      </div>
		    </div>

		  </div><!-- end row -->
	  </div>
@endsection

	  <!--<footer class="page-footer orange">
	    <div class="container">
	      <div class="row">
	        <div class="col l6 s12">
	          <div class="fb-page"
		          data-href="https://www.facebook.com/Contabilizalocom-559714470714981/" 
		          data-width="340"
		          data-hide-cover="false"
		          data-show-facepile="true"
		          data-adapt-container-width="true">		          
		         </div>

	        </div>
	        <div class="col l3 s12">
	          
	        </div>
	        <div class="col l3 s12">
	          <h5 class="white-text">Explorar</h5>
	          <ul>
	            <li><a class="white-text" href="/curso-de-contabilidad-gratis">Contabilidad Básica</a></li>
	            <li><a class="white-text" href="/curso-de-contabilidad-gratis-en-colombia">Contabilidad Avanzada</a></li>
	            <li><a class="white-text" href="/curso-de-excel-gratis">Excel Básico</a></li>
	            <li><a class="white-text" href="/curso-de-excel-avanzado-gratis">Excel Profesional</a></li>
	          </ul>
	        </div>
	      </div>
	    </div>
	    <div class="footer-copyright">
	      <div class="container">
	      Todos los derechos: <a class="orange-text text-lighten-3" href="https://contabilizalo.com">ConTabilizalo.com</a>
	      </div>
	    </div>
	  </footer>


    <script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>
    <script type="text/javascript">
    	document.addEventListener('DOMContentLoaded', function() {
		    var elems = document.querySelectorAll('.sidenav');
		    var instances = M.Sidenav.init(elems);
		  });
    </script>-->
