@extends('layouts.Blog.cerulean_bwacth_back_end')

@section('content')
<br>
<br>
<br>
<br>

@php
print_r(session('info'));
@endphp

<form method="POST" action="/admin/emails/alumns">
	@csrf
  <div class="form-group">
    <label for="exampleInputEmail1">name</label>
    <input required name="name" type="text" class="form-control" id="exampleInputEmail1" placeholder="Nombre">
  </div>
  <div class="form-group">
    <label for="exampleInputPassword1">email</label>
    <input required name="email" type="email" class="form-control" id="exampleInputPassword1" placeholder="email">
  </div>  
  <select required class="form-control" name="membership">
	  <option value="1">1 GRATIS</option>
	  <option value="2">2 SILVER NORMAL</option>
	  <option value="3">3 GOLDEN NORMAL</option>
	  <option value="4">4 PLATINUM NORMAL</option>
	  <option value="5">5 GOLDEN 39 USD</option>
	  <option value="6">6 PLATINUM 79 USD</option>
	  <option value="7">7 SILVER ALUMNOS 14.99</option>
	  <option value="8">8 GOLDEN ALUMNOS 29.99</option>
	  <option value="9">9 PLATINUM PROMO ALUMNOS 49.99</option>
	  <option value="10">10 CONSULTOR ACCESO A UN CURSO</option>
	  <option value="10">11 PLATINUM EMPRESAS</option>
	</select>
  
  <button type="submit" class="btn btn-default">Submit</button>
</form>
@endsection