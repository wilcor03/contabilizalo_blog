<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
  @section('title_page')
    <title>ConTabilizalo: Contabilidad, Excel y Programación</title>
  @show
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1.0"/>  

  @yield('head')

  <!-- CSS  -->
  <link href="https://fonts.googleapis.com/icon?family=Material+Icons" rel="stylesheet">
  <link href="https://academy.contabilizalo.com/css/materialize.css" type="text/css" rel="stylesheet" media="screen,projection"/>
  <link href="https://academy.contabilizalo.com/css/style.css" type="text/css" rel="stylesheet" media="screen,projection"/> 

  <style type="text/css">
    .container{
      width: 85% !important;
    }
    .logo{
      background: white;
      padding: 10px;
      margin-top: 7px;
      border-radius: 6px;
      box-shadow: 1px 3px 9px #000;
    }
  </style>

  
</head>
<body>
  
  <ul id="dropdown1" class="dropdown-content">
    <li>
      <a href="https://academy.contabilizalo.com/dashboard"><i class="material-icons prefix">email</i>ACADEMIA</a>
    </li>
    <!--<li class="divider" tabindex="-1"></li>
    <li>
      <a href="#!"
      onclick="event.preventDefault();
                 document.getElementById('logout-form').submit();"
      >Salir</a>
    </li>-->
  </ul>
  <div class="navbar-fixed" style="height: 56px;">
    <nav class="#3949ab indigo darken-1" role="navigation">
      <div class="nav-wrapper container"><a id="logo-container" href="/" class="brand-logo">
        <img src="https://contabilizalo.com/logocontabilizalo-300x82.png" width="135" class="logo">
      </a>
        <ul class="right hide-on-med-and-down">
          <li><a href="/conta/quienes-somos">Quienes somos</a></li>
          <li><a href="/conta/blog">Blog</a></li> 
          <li><a href="#our-courses">CURSOS</a></li>
          <li style="background: orange;">
            <a href="https://academy.contabilizalo.com/dashboard">
              <i class="material-icons left">store</i> 
              ACADEMIA
            </a>
          </li>          
        </ul>        

        <ul id="nav-mobile" class="sidenav">
          <li><a href="/conta/blog">Blog</a></li>
          <li><a href="/conta/quienes-somos">Quienes somos</a></li>
        </ul>
        <a href="#" data-target="slide-out" class="sidenav-trigger"><i class="material-icons">menu</i></a>
      </div>
    </nav>
  </div>

    <ul id="slide-out" class="sidenav" style="background:black;">
      <li><div class="user-view">
        <div class="background center-align" style="background: white; padding-top: 10px;">
          <img src="https://contabilizalo.com/logocontabilizalo-300x82.png" width="135">
        </div>
        <br>
      </div></li>
      <li><a class="white-text" href="/conta/blog">Blog</a></li>      
      <li><a class="white-text" href="/conta/quienes-somos">Quienes somos</a></li>
      <li><a class="white-text" href="#our-courses">CURSOS</a></li>
      <li>
        <a href="https://academy.contabilizalo.com/dashboard" class="white-text">
          <i class="material-icons left white-text">account_box</i> ACADEMIA
        </a>
      </li>      
        
    </ul>

    <main>      
      <section>
        @yield('content')      
      </section>
    </main>

   <footer class="page-footer black">
    <div class="container">
      <div class="row">
        <div class="col m6 s12" style="padding-top: 10px; border-right: 1px solid;">
          <img class="logo" style="max-width: 120px;" src="https://contabilizalo.com/logocontabilizalo-300x82.png">

          <h5>Siguenos en redes</h5>
          <hr>

          <div class="row">
            <div class="col s6">
              <a target="_blank" class="orange-text text-lighten-3" href="https://www.youtube.com/c/Contabilizalo">                
                <img class="responsive-img" src="/images/youtube.svg" style="background: white; border-radius: 27px;">
              </a>
            </div>
            <div class="col s6">
              <a target="_blank" class="orange-text text-lighten-3" href="https://www.facebook.com/ConTabilizaloCom/">
                <img style="border-radius: 27px;" class="responsive-img" src="/images/facebook-2015.svg">
              </a>
            </div>
          </div>
        </div>
        
        <div class="col m6 s12">
          <h6 class="center-align grey-text text-lighten-1">Enterate de nuestros boletines, novedades, clases en vivo y más</h6>

          <div class="row">
            <div class="input-field col s8 text-white">
              <i class="material-icons prefix">email</i>
              <input style="color:white;" placeholder="Ingresa tu correo electrónico" id="first_name" type="text" class="validate">
            </div>
            <div class="input-field col s4 text-white">
              <a class="waves-effect waves-light btn">Registrarme</a>
            </div>
          </div>
          <h5 class="yellow-text"><i class="material-icons">star</i> Enlaces de interés</h5>
          <div class="row">
            <div class="input-field col s12 m6 text-white">              
              <ul>
                <li>
                  <a href="/curso-de-contabilidad-gratis" title="Curso contabilidad gratis">
                  <i class="material-icons">keyboard_arrow_right</i> Contabilidad básica</a>
                </li>
                <li><a href="/curso-de-contabilidad-gratis-en-colombia" title="Curso online de contabilidad">
                  <i class="material-icons">keyboard_arrow_right</i> Contabilidad intermedia</a></li>
                <li><a href="/publicaciones-contabilizalo" title="publicaciones contabilizalo"><i class="material-icons">keyboard_arrow_right</i> Contabilidad publicaciones</a></li>
                <li><a href="/curso-nomina-y-laboral-gratis-en-video-online" title="Información laboral contabilizalo"><i class="material-icons">keyboard_arrow_right</i> Laboral</a></li>
                <li><a href="/niif" title="Normas internacionales de información financiera"><i class="material-icons">keyboard_arrow_right</i> NIIF</a></li>
              </ul>
            </div>
            <div class="input-field col s12 m6 text-white">              
              <ul>
                <li><a href="/sitio-web-desde-cero-con-wordpress" title="Curso online Wordpress Gratis">
                  <i class="material-icons">keyboard_arrow_right</i> Curso Wordpress</a></li>
                <li><a href="/curso-de-excel-gratis" title="Curso básico de Excel online gratuito">
                  <i class="material-icons">keyboard_arrow_right</i> Excel básico</a></li>
                <li><a href="/curso-de-excel-avanzado-gratis" title="Curso avanzado de Excel gratuito">
                  <i class="material-icons">keyboard_arrow_right</i> Excel intermedio</a></li>
                <li><a href="/clases-en-vivo-excel-masters-pro-contabilizalo-live-01" title="Eventos en vivo de Excel">
                  <i class="material-icons">keyboard_arrow_right</i> En vivos</a></li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
    <div class="footer-copyright">
      <div class="container center-align">
      Todos los derechos: <a class="orange-text text-lighten-3" href="https://contabilizalo.com">ConTabilizalo.com</a>
      </div>
    </div>
  </footer>   

    <!--<script src="https://code.jquery.com/jquery-3.5.1.min.js" integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=" crossorigin="anonymous"></script>-->

    <!--<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>-->


  <!--  Scripts-->
  <script src="https://code.jquery.com/jquery-2.1.1.min.js"></script>
  <script src="https://academy.contabilizalo.com/js/materialize.js"></script>
  <script src="https://academy.contabilizalo.com/js/init.js"></script>

  @stack('scripts')

  <script type="text/javascript">
      document.addEventListener('DOMContentLoaded', function() {
        var elems = document.querySelectorAll('.sidenav');
        var instances = M.Sidenav.init(elems);
      });

      document.addEventListener('DOMContentLoaded', function() {
        var elems = document.querySelectorAll('.dropdown-trigger');
        var instances = M.Dropdown.init(elems);
      });
    </script>

  </body>
</html>