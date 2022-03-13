@extends('layouts.Blog.cerulean_bwacth_back_end')

@section("content")
<br><br>
<br><br>
<div>
	Total: {{ $regs->total() }}	 || Paginate: {{ $regs->links() }}	
	<br>
</div>
<br>
<div class="table-responsive">
<table class="table"> 
	<thead>
		<th>NOMBRE</th>
		<th>EMAIL</th>
	</thead>
	<tbody>
		@foreach($regs as $reg)
		<tr>			
			<td>{{ $reg->name }}</td>
			<td>{{ $reg->email }}</td>
		</tr>
		@endforeach
	</tbody>
</table>
{{ $regs->links() }}
</div>
@endsection