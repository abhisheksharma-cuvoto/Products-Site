import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-semibold text-center py-10">Home Page</h1>

      <ul className="flex items-center gap-4">
        <li className="px-4 py-2 border hover:bg-zinc-800 cursor-pointer">
          <Link href={"/product-client"}>Product - Client</Link>
        </li>
        <li className="px-4 py-2 border hover:bg-zinc-800 cursor-pointer">
          <Link href={"/product-server"}>Product - Server</Link>
        </li>
      </ul>
    </div>
  );
}
