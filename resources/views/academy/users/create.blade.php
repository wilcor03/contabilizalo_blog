@extends('layouts.Blog.cerulean_bwacth_back_end')

@section('content')
<div class="container">
<br>
<br>
<br>
	<section>
		
	</section>
</div>
@endsection
@section('scripts')
<script type="text/javascript">
	$(function(){
		$.post('https://academy.contabilizalo.com/payment/events/manual', 
			{user: 'wilcor21@gmail.com', name:"don wilmitor"},
			function(data){
				console.log(data, 'the data');
			});
	});
</script>
@endsection