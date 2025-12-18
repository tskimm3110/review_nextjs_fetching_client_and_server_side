"use client"
import { useEffect, useState } from "react"
import UserCard from "./UserCard"

export default function UserClient() {
    const [data,setData] = useState<any[]>([])
    useEffect(()=>{
        async function fetchData(){
            const res = await fetch("https://jsonplaceholder.typicode.com/users")
            const data = await res.json()
            setData(data);
        }
        fetchData()
    },[])
  return (
    <div>
      <h2 className="font-bold text-center my-10 text-2xl">Fetching From Client</h2>
 <div className="grid grid-cols-3 space-y-5">
       {
        data.map((user)=>(
                <UserCard key={user.id} name={user.name + "( Client )"} username={user.username} email={user.email} />
        ))
       }
    </div>
    </div>
   
  )
}
