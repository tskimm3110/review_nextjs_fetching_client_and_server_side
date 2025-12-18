export type PostResponse = {
    userId:number ;
    id:number ;
    title:string;
    body:string;
}
export default function PostCard({
      userId = 0,
    id = 0,
    title = "Unknown",
    body = "Unknown"
}:PostResponse) {
  return (
    <article  className="flex gap-5 justify-center mt-5">
         <div className="border p-5 rounded-lg border-gray-300">
            <p>User ID : {userId}</p>
        <p>Post ID : {id}</p>
        <h2>Title : {title}</h2>
        <p>Description : {body}</p>
         </div>
       
    </article>
    )
}
