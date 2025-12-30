import { PrismaClient } from "@prisma/client";
import { deleteUser } from "../action"; 
import { redirect } from "next/navigation";
import UserForm from "@/components/UserForm"; 
import { cookies } from "next/headers"; 

const prisma = new PrismaClient();

export default async function DashboardPage() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("pkmc_session");
  if (!sessionId) redirect("/");

  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <main>
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">Kelola User</h1>
          <p className="text-gray-400 mt-1">Dashboard Admin</p>
        </div>
        <div className="bg-gray-800 px-4 py-2 rounded-lg text-sm font-mono border border-gray-700 text-gray-300">
          Total User: <span className="text-green-400 font-bold">{users.length}</span>
        </div>
      </header>

    
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         <div className="lg:col-span-1">
             <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg sticky top-8">
               <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                 <span className="bg-green-600 w-2 h-6 rounded-full"></span>
                 Tambah User
               </h2>
               <UserForm /> 
             </div>
         </div>
         <div className="lg:col-span-2">
             <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-lg overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-gray-900/50 text-gray-400 uppercase text-xs font-bold">
                    <tr>
                      <th className="p-5">Nama</th>
                      <th className="p-5">Email</th>
                      <th className="p-5 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700">
                    {users.map((user) => (
                        <tr key={user.id} className="hover:bg-gray-700/50 transition-colors">
                           <td className="p-5">
                              <div className="font-bold text-white">{user.name}</div>
                           </td>
                           <td className="p-5 text-gray-300 font-mono text-sm">{user.email}</td>
                           <td className="p-5 text-center flex justify-center gap-2"> 
                              <a href={`/dashboard/edit/${user.id}`} className="text-yellow-500 border border-yellow-500/30 px-2 py-1 rounded text-xs font-bold hover:bg-yellow-500 hover:text-white transition-all">EDIT</a>
                              <form action={deleteUser.bind(null, user.id)}>
                                <button className="text-red-500 border border-red-500/30 px-2 py-1 rounded text-xs font-bold hover:bg-red-500 hover:text-white transition-all">HAPUS</button>
                              </form>
                           </td>
                        </tr>
                    ))}
                  </tbody>
                </table>
             </div>
         </div>
      </div>
      


    </main>
  );
}