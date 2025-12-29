import { PrismaClient } from "@prisma/client";
import { addUser, deleteUser, logout } from "../action";
import { redirect } from "next/navigation";
import UserForm from "@/components/UserForm"


const prisma = new PrismaClient();

export default async function DashboardPage() {

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8 font-sans">
      

      <header className="flex justify-between items-center mb-10 pb-6 border-b border-gray-800">
        <div>
          <h1 className="text-3xl font-bold text-green-500">Admin Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">Kelola data user sistem PKMC</p>
        </div>
        <div className="bg-gray-800 px-4 py-2 rounded-lg text-sm font-mono border border-gray-700">
          Total User: <span className="text-green-400 font-bold">{users.length}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        

        <div className="lg:col-span-1">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-lg sticky top-8">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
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
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="p-8 text-center text-gray-500 italic">
                      Belum ada data user. Silakan tambah di sebelah kiri.
                    </td>
                  </tr>
                ) : (
                  users.map((user) => (
                    <tr key={user.id} className="hover:bg-gray-700/50 transition-colors group">
                      <td className="p-5">
                        <div className="font-bold text-white">{user.name}</div>
                        <div className="text-xs text-gray-500">ID: {user.id}</div>
                      </td>
                      <td className="p-5 text-gray-300 font-mono text-sm">
                        {user.email}
                      </td>
                      <td className="p-5 text-center">
                        <form action={deleteUser.bind(null, user.id)}>
                          <button 
                            className="text-red-500 hover:text-white hover:bg-red-600 px-3 py-1 rounded text-xs font-bold border border-red-500/30 transition-all"
                            title="Hapus User"
                          >
                            HAPUS
                          </button>
                        </form>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
      <div className="mt-20 pt-10 border-t border-gray-800 flex justify-center">
        <form action={logout}>
          <button className="bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-3 border border-red-600/20 hover:border-red-600">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15M12 9l-3 3m0 0 3 3m-3-3h12.75" />
            </svg>
            Keluar dari Dashboard
          </button>
        </form>
      </div>
    </main>
  );
}