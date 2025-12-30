import { PrismaClient } from "@prisma/client";
import { updateUser } from "@/app/action"; 
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

const prisma = new PrismaClient();

export default async function EditPage({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("pkmc_session");
  
  if (!sessionId) {
    redirect("/");
  }

  const { id } = await params;
  
  const user = await prisma.user.findUnique({
    where: { id: parseInt(id) },
  });

  if (!user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4 font-sans">
      <div className="bg-gray-800 p-8 rounded-xl border border-gray-700 shadow-2xl w-full max-w-md">
        
        <h1 className="text-2xl font-bold mb-6 flex items-center gap-2 text-yellow-500">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
          </svg>
          Edit Data User
        </h1>

        <form action={updateUser} className="flex flex-col gap-4">
          <input type="hidden" name="id" value={user.id} />

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Nama Lengkap</label>
            <input 
              name="name" 
              type="text" 
              defaultValue={user.name ?? ""}
              required 
              className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none" 
            />
          </div>
          
          <div>
            <label className="text-sm text-gray-400 mb-1 block">Email</label>
            <input 
              name="email" 
              type="email" 
              defaultValue={user.email ?? ""}
              required 
              className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none" 
            />
          </div>

          <div>
            <label className="text-sm text-gray-400 mb-1 block">Password</label>
            <input 
                name="password" 
                type="text" 
                placeholder="Isi hanya jika ingin mengganti password"
                className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:border-yellow-500 focus:outline-none" 
            />
          </div>

          <div className="flex gap-3 mt-4">
            <a href="/dashboard" className="flex-1 bg-gray-700 hover:bg-gray-600 text-white text-center py-3 rounded-lg font-bold transition-colors">
              Batal
            </a>
            <button type="submit" className="flex-1 bg-yellow-600 hover:bg-yellow-500 text-white py-3 rounded-lg font-bold transition-colors shadow-lg">
              Simpan
            </button>
          </div>
        </form>

      </div>
    </main>
  );
}