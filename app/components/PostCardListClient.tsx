"use client"
import React, { useEffect, useState } from 'react'
import { loadPosts } from './PostCardList';
import PostCard from './PostCard';

export default function PostCardListClient() {
    const [data,setData] = useState<any[]>([])
    const [count,setCount] = useState(0);
    

    useEffect(
       ()=>{
         async function fetchData(){
            const res = await fetch("https://jsonplaceholder.typicode.com/posts");
            const load = await res.json();
            setData(load)
        }
        fetchData()
       }
        ,[])

  return (
    <div>
        <button onClick={()=>setCount(count+1)}>Click Me</button>
        <h1>{count}</h1>
        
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
