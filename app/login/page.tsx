import Image from "next/image";
import Link from "next/link";

export default function Login() {
  return (
    <div className="flex flex-col md:flex-row justify-center items-center h-screen gap-10 p-4">
              

      <form className="flex flex-col gap-4 w-64">
        <input
          type="text"
          placeholder="Username"
          className="border border-gray-300 p-2 rounded-lg"
        />
        <input
          type="password"
          placeholder="Password"
          className="border border-gray-300 p-2 rounded-lg"
        />
        <button
          type="submit"
          className="bg-black dark:bg-white  text-white p-2 rounded-lg"
        >
          Login
        </button>
      </form>

      <div className="w-64 h-64 relative">
        <Image
              src="/next.svg"
          alt="Login"
          fill
          className="object-contain"
        />
      </div>
    </div>
  );
}
