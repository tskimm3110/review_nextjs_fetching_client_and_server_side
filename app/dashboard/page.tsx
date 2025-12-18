import Image from "next/image";
import PostCard from "../components/PostCard";
import PostCardList from "../components/PostCardList";
import PostCardListClient from "../components/PostCardListClient";
import UserClient from "../components/UserClient";
import UserFromServer from "../components/UserServer";

export default function Page() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-semibold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Courses</h2>
            <Image
              src="/next.svg"
              alt="Next.js logo"
              width={40}
              height={40}
            />
          </div>

          <p className="text-3xl font-bold">12</p>
          <p className="text-sm text-gray-500">Available courses</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Total Price</h2>
            <span className="text-sm bg-green-100 text-green-700 px-3 py-1 rounded-full">
              Active
            </span>
          </div>

          <p className="text-3xl font-bold">$150</p>
          <p className="text-sm text-gray-500">Current package</p>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Students</h2>
            <span className="text-blue-600 text-sm">View all</span>
          </div>

          <p className="text-3xl font-bold">320</p>
          <p className="text-sm text-gray-500">Enrolled students</p>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-2xl border border-gray-200 p-5">
        <h2 className="text-lg font-medium mb-4">Recent Courses</h2>

        <table className="w-full text-sm text-left">
          <thead className="text-gray-500 border-b">
            <tr>
              <th className="py-2">Course</th>
              <th className="py-2">Price</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="py-3">React Basics</td>
              <td className="py-3">$50</td>
              <td className="py-3 text-green-600">Active</td>
            </tr>
            <tr className="border-b">
              <td className="py-3">Next.js</td>
              <td className="py-3">$100</td>
              <td className="py-3 text-green-600">Active</td>
            </tr>
            <tr>
              <td className="py-3">Tailwind CSS</td>
              <td className="py-3">$30</td>
              <td className="py-3 text-yellow-600">Pending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div>

<UserFromServer/>
<UserClient/>
<PostCard 
  userId={1} 
  id={101} 
  title="React Basics" 
  body="Learn the basics of React.js step by step." 
/>      

<PostCard 
  userId={2} 
  id={102} 
  title="React Basics" 
  body="Learn the basics of React.js step by step." 
/>     

{/* <PostCardList/> */}

<PostCardListClient/>
</div>
    </div>
  );
}
