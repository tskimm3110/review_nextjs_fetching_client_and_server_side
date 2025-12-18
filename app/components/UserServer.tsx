import UserCard from "./UserCard";

export type ProfileResponse = {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
};

export async function profile(): Promise<ProfileResponse[]> {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
     return await res.json()
}

export default  async function UserFromServer() {
    const  data = await profile();
    console.log(data)
  return (
    <div>
      <h2 className="font-bold text-center my-10 text-2xl">Fetching From Server</h2>

    <div className="grid grid-cols-3 space-y-5 ">
        {
            data.map((profile)=>(
                <UserCard key={profile.id} name={profile.name + " ( Server ) "} username={profile.username} email={profile.email}/>
            ))
        }
    </div>
    </div>
  )
}
