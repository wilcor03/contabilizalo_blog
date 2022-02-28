<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Blog\Category;
use App\Models\Blog\Post;

class MyCache extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'custom:my-cache';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Command description';

    /**
     * Create a new command instance.
     *
     * @return void
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * Execute the console command.
     *
     * @return mixed
     */
    public function handle()
    {
      ###### CACHE PRINCIPAL POSTS

      $cats = Category::all();

      foreach($cats as $cat){
        if($cat->related_post_id){

          $posts = Post::postByCategory($cat->post->category_id)        
            ->orderBy('id')
            ->where('status', 'public')
            ->get();        

          $menus = [];

          foreach($posts as $post){
            array_push($menus, [
              'id' => $post->id,
              'title' => $post->title,
              'slug' => $post->slug,
              'has_videos' => (bool)$post->videos
            ]);
          }            

          $catPost = $cat->post;          
          $catPost->complements = ["menus" => $menus];
          $catPost->save();          
        }
      }     


      //ALL POSTS execpt principal posts in categories

      //$cats = Post::all();
      foreach($cats as $cat){
        foreach($cat->posts as $post){         

          //$exists = Category::where('related_post_id', $post->id)->exists();

          if($post->id == $cat->related_post_id){
            continue;
          }

          $postsInThisCateg = Post::where('category_id', $post->category_id)
                                  ->where('id', '<>', $cat->related_post_id)
                                  ->orderBy('id', 'asc')
                                  ->get();

          //prev POST ##################
          $filtered   = $postsInThisCateg->filter(function($value, $key) use($post){
            return $value->id < $post->id;
          });

          $maxID    = $filtered->max('id');

          $prevPost = $filtered->first(function ($value, $key) use($maxID){
            return $value->id === $maxID;
          });
          

          //END prev POST ################

          ####### NEXT POST

          $filtered   = $postsInThisCateg->filter(function($value, $key) use($post){
            return $value->id > $post->id;
          });

          $minID    = $filtered->min('id');  

          $nextPost = $filtered->first(function ($value, $key) use($minID){
            return $value->id === $minID;
          });
          
          ###### END NEXT POST


          $r_posts = [];

          foreach($post->postsBelongs as $rp){
            array_push($r_posts, [
              'id' => $rp->id,
              'title' => $rp->title,
              'slug' => $rp->slug,
              'has_videos' => (bool)$rp->videos
            ]);
          }

          //data for all posts except principal category post

          if($cat->post){
            $principal_post = [
              'id'    => $cat->post->id,
              'title' => $cat->post->title,
              'slug'  => $cat->post->slug
            ];  
          }

          if($nextPost){
            $npost = [
              'id'    => $nextPost->id,
              'title' => $nextPost->title,
              'slug'  => $nextPost->slug
            ];
          }
          
          if($prevPost){
            $ppost= [
              'id'    => $prevPost->id,
              'title' => $prevPost->title,
              'slug'  => $prevPost->slug
            ];
          }

          $data = [
            'related_posts' => $r_posts,
            'id' => $post->id,
            'title' => $post->title,
            'slug' => $post->slug,
            'has_videos' => (bool)$post->videos,
            'principal_post' => isset($principal_post) ? $principal_post : null,
            'prev_post'   => isset($ppost) ? $ppost : null,
            'next_post'   => isset($npost) ? $npost : null,
          ];

          $post->complements = $data;
          $post->save();

          
        } 
      }
    }
}
