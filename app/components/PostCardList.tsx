import PostCard, { PostResponse } from "./PostCard";
export async function loadPosts() : Promise<PostResponse[]>{
     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      return data;
} 
export default async function  PostCardList() {
    
     const data = await loadPosts();
    
  return (
    <div>
        {data.map((post)=>(
        <PostCard     
        key={post.id} 
        userId={post.userId}
        id={post.id} 
        title={post.title}
        body={post.body}/>
    ))}
    </div>
  )
}
