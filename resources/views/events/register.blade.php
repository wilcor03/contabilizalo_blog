<!DOCTYPE html>
<html lang="en">
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
  @section('title_page')
    <title>Evento en Vivo Renta Juridicas y Formato 2516</title>
  @show
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1.0"/> 
  <meta name="csrf-token" content="{{ csrf_token() }}"> 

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

    .is-countdown{
      background: transparent !important;
      border: none !important;
    }
  </style>

  <link rel="stylesheet" type="text/css" href="/bower_components/jquery.countdown.package-2.1.0/css/jquery.countdown.css"> 
</head>
<body>

  <!--<div class="navbar-fixed" style="height: 56px;">
    <nav>
      <div class="nav-wrapper #3949ab indigo darken-1">
        <a href="#" class="brand-logo">Logo</a>
        <ul id="nav-mobile" class="right hide-on-med-and-down">
          <li><a href="sass.html">Sass</a></li>
          <li><a href="badges.html">Components</a></li>
          <li><a href="collapsible.html">JavaScript</a></li>
        </ul>
      </div>
    </nav>
  </div>-->

  

    <main style="position:relative;">      
      <section>       

        <div class="card-panel #000000 black mt-0" style="padding: 0; margin: 0;">
          <div class="container">
            <div class="row white-text text-darken-2 center-text">
              <div class="col s12 m8">
                <h1 style="font-size: 1.6rem; text-align: center;">WEBINAR Gratuito sobre Renta personas Jurídicas y formato DIAN 2516</h1>   
                <!--<p>automatiza procesos como un pro en segundos</p>-->
                <img src="https://contabilizalo.com/images/evento_renta_marzo.png" class="responsive-img">
                <div>
                  <p><i>Aprende a automatizar tus liquidaciones de renta!</i></p>
                </div>
                <hr>
                <div class="row">                  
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
                        <h5 class="center-align">Registrate al evento</h5>
                        <hr>
                        <br>
                        <div class="row">
                        <form class="col s12 page-1" id="register-form" action="{{ route('events.register-pos') }}">
                          <div class="row">
                            <div class="input-field col s12">
                              <input name="name" required placeholder="Ej: wilmer ..." id="first_name" type="text" class="validate">
                              <label for="first_name">Ingresa tu nombre:</label>
                            </div>
                            <div class="input-field col s12">
                              <input name="email" required placeholder="email" id="email" type="email" class="validate">
                              <label for="email">Ingresa tu email:</label>
                            </div>

                            <div class="input-field col s12">
                              <input required name="email-confirm" placeholder="email" id="email" type="email">
                              <label for="email">Confirma tu email:</label>
                            </div>

                            <div class="input-field col s12">
                              <input placeholder="(Opcional)" id="phone" type="text" class="validate" name="phone">
                              <label for="phone">Teléfono:</label>
                            </div>
                          </div>
                        </form>

                        <div id="loading-image" style="display:none;">
                          <img width="100%" src="{{ asset('images/loading-sus.gif') }}">
                        </div>

                        <div style="display: none;" class="page-2 center-align">
                          <div class="green-text">
                            <i class="large material-icons">check_circle</i>
                          </div>
                          <h4 class="green-text">!Felicidades!</h4>
                          <h5>Estás registrado</h5><br>
                          <p class="red-text" style="font-size: 1.3rem;">Únete a nuestro grupo de <span style="color="green;">WHATSAPP</span> en donde te notificaremos el inicio de la clase.</p>
                        </div>
                        </div>

                      </div>
                      <div class="card-action">
                        <a style="width: 100%;" id="btn-submit" 
                        class="page-1 waves-effect waves-light btn-large full pulse modal-trigger blue darken-4" href="#"
                        >
                        <i class="material-icons right">keyboard_arrow_right</i>Registrarme</a>

                        <a style="width: 100%; display: none;" 
                        class="page-2 waves-effect waves-light btn-large full pulse modal-trigger green darken-4" target="_blank" href="https://chat.whatsapp.com/LnIXR5GPu0l3I3ftPw20Ca"
                        >
                        <img width="30" src="https://academy.contabilizalo.com/images/whatsapp-symbol.svg">
                        <i class="material-icons right">keyboard_arrow_right</i>Unirme al grupo                        
                      </a>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div><!-- end row -->
          </div><!-- end container-->
        </div>

        <div class="container">
          <h1>Temática de la clase en VIVO</h1>
          <div class="row">
            <div class="col m6 s12">
              <ul>
                <li>
                  <p><i class="material-icons green-text">check_circle</i> Nos centraremos en un ejercicio práctico que nos permitirá diligenciar de manera clara, precisa y concisa el Formulario DIAN 2516 gracias a Excel y nuestra herramienta de apoyo.</p>    
                </li>
                <li><i class="material-icons green-text">check_circle</i>
                  Al finalizar presentaremos las distintas opciones que nos brinda nuestra herramienta de apoyo, no solo de elaborar de manera muy simple ciertos informes, sino de liquidar la Renta para personas Jurídicas, Naturales y mucho más, de manera automatizada.
                </li>
              </ul>
              
            </div>
            <div class="col m6 s12">
              <div class="row">

                
                <div class="card indigo darken-4">
                  <div class="card-content white-text">
                    <span class="card-title">Presentador:</span>
                    <h4 class="card-title" style="font-size: 2rem;">William Dusan:</h4>
                    <p class="yellow-text">consultorcontable.com</p>
                    <p>Contador Público, Especialista en Derecho Tributario (Universidad Externado de Colombia) Certificado en Presentación de información financiera internacional Association of Chartered Certified A A, asesor tributario. CEO de www.consultorcontable.com y con experiencia en diseño de herramientas tributarias. Coautor del libros "reforma tributaria comentada" últimas 5 reformas.</p>
                  </div>                    
                </div>

                <div class="card indigo lighten-2">
                  <div class="card-content white-text">
                    <span class="card-title">Moderador:</span>
                    <h4 class="card-title">Wilmer Cordoba:</h4>
                    <p class="yellow-text">contabilizalo.com</p>
                    <p>CEO en ConTabilizalo.com con mas de 12 años de experiencia impartiendo conocimiento en la academya y en el desarrollo de sistemas contables y/o financieros en tecnologías como Excel VBA, javascript, Python y mucho más.</p>
                  </div>                    
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </section>
      <br>
      <br>
      <br>

      <div 
          style="height:100px; 
          position:fixed; width: 100%; background:grey;
          bottom: 1px;          
          background: #cb7ce5;
        "        
        >

        <div style="width: 300px; margin: auto;">
          <p style="margin:0; padding: 4px; color:#000; font-size: 19px;" class="center-align">COMENZAMOS EN...</p>
          <div style="height: 60px;" class="indigo white-text">
            <div class="defaultCountdown"></div>
          </div>
        </div>

      </div>        
    </main>

    <!--<footer class="page-footer black">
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

          </div>
        </div>
      </div>
      <div class="footer-copyright">
        <div class="container center-align">
        Todos los derechos: <a class="orange-text text-lighten-3" href="https://contabilizalo.com">ConTabilizalo.com</a>
        </div>
      </div>
    </footer> -->  

    <!--<script src="https://code.jquery.com/jquery-3.5.1.min.js" integrity="sha256-9/aliU8dGd2tb6OSsuzixeV4y/faTqgFtohetphbbj0=" crossorigin="anonymous"></script>-->

    <!--<script src="https://cdnjs.cloudflare.com/ajax/libs/materialize/1.0.0/js/materialize.min.js"></script>-->


  <!--  Scripts-->
  <script src="https://code.jquery.com/jquery-2.1.1.min.js"></script>
  <script src="https://academy.contabilizalo.com/js/materialize.js"></script>
  <script src="https://academy.contabilizalo.com/js/init.js"></script>
  <script type="text/javascript" src="/bower_components/jquery.countdown.package-2.1.0/js/jquery.plugin.js"></script> 
  <script type="text/javascript" src="/bower_components/jquery.countdown.package-2.1.0/js/jquery.plugin.js"></script> 
  <script type="text/javascript" src="/bower_components/jquery.countdown.package-2.1.0/js/jquery.countdown.js"></script>
  <script type="text/javascript" src="/bower_components/jquery.countdown.package-2.1.0/js/jquery.countdown-es.js"></script>

  <script type="text/javascript">
    $(function(){

      var miDate = new Date(2022,2,18, 20,0,0);
      console.log(miDate, 'mydate');      

      var austDay = new Date();
      austDay = new Date(austDay.getFullYear() + 1, 1 - 1, 26);      

      $('.defaultCountdown').countdown({until: miDate});
      $.ajaxSetup({
        headers: {
          'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        }
      });

      $('body').on('submit', '#register-form', function(){
        
        var url = $(this).attr('action');       
      
        $.ajax({
          url: url,
          method: 'post',
          data: $(this).serialize(),
          success: function(resp){
            console.log(resp);
            $('#loading-image').hide();
            $('.page-2').show();
          }
        });

        return false;
      });

      $('#btn-submit').click(function(e){
        e.preventDefault();

        if(!validation()){
          return false;
        }

        $('.page-1').hide();
        $('#loading-image').show();        
        $('#register-form').submit();
      });      
    });



    function validation(){
      if($("[name=email-confirm]").val() != $("[name=email]").val()){
        $("[name=email]").focus();
        alert('El EMAIL no coincide!');
        return false;
      }
      
      if($("[name=name").val() == ""){
        $("[name=name]").focus();
        alert('Diligencia el campo NOMBRE!');
        return false;
      }

      if($("[name=email").val() == ""){
        $("[name=email]").focus();
        alert('Diligencia el campo EMAIL!');
        return false;
      }

      if(!validarEmail($("[name=email").val())){
        alert('Inserta un EMAIL válido!');
        return false;
      }

      return true;
    }


    function validarEmail(valor) {      
      expr = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;

      if(!expr.test(valor)){
        return false;
      }
      return true;
    }
  </script>
  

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