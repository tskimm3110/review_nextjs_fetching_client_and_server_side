import Image from "next/image";
type UserCardProps = {
  id?: number;
  name?: string;
  username?: string;
  email?: string;
};
export default function UserCard({
      id = 0,
  name = "Unknown",
  username = "Unknown",
  email = "Unknown",
}:UserCardProps) {
  return (
      
       <div className="flex flex-row">
         <div className="flex items-center   space-x-4">
            <Image src={"/profile.webp"} width={50} height={50} className="rounded-2xl" alt="Profile"/>
            <div className="flex-auto">
                <div className="text-base text-slate-900 font-semibold dark:text-slate-200">
                    {name}
                </div>
                <div className="mt-0.5 dark:text-slate-300">
                    {username}
                </div>
                 <div className="mt-0.5 dark:text-slate-300">
                    {email}
                </div>
            </div>
        </div>
       </div>
  )
}
