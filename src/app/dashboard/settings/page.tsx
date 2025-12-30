import { PrismaClient } from "@prisma/client";
import { cookies } from "next/headers";
import { updateUser } from "@/app/action";
import { redirect } from "next/navigation";

const prisma = new PrismaClient();

export default async function SettingsPage() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get("pkmc_session")?.value;

  if (!sessionId) redirect("/");

  let user = null;
  try {
    user = await prisma.user.findUnique({
      where: { id: parseInt(sessionId) },
    });
  } catch (e) {
    redirect("/");
  }

  if (!user) redirect("/");

  return (
    <main>
      <h1 className="text-3xl font-bold text-white mb-2">Pengaturan Akun</h1>
      <p className="text-gray-400 mb-8">Update informasi profil kamu disini.</p>

      <div className="bg-gray-800 rounded-xl border border-gray-700 shadow-xl overflow-hidden max-w-2xl">
        
        <div className="bg-green-600 p-6 flex items-center gap-4">
          <div className="bg-white/20 p-3 rounded-full text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Profil & Keamanan</h2>
            <p className="text-green-100 text-sm">Update nama, email, dan passwordmu.</p>
          </div>
        </div>

        <div className="p-8">
          <form action={updateUser} className="flex flex-col gap-5">
           
            <input type="hidden" name="id" value={user.id} />

            <div>
              <label className="block text-gray-400 text-sm mb-2">Nama Lengkap</label>
              <input 
                name="name" type="text" 
                defaultValue={user.name ?? ""} 
                className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Email Address</label>
              <input 
                name="email" type="email" 
                defaultValue={user.email ?? ""} 
                required
                className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors"
              />
            </div>

            <div>
              <label className="block text-gray-400 text-sm mb-2">Password Baru (Opsional)</label>
                <input 
                    name="password" 
                    type="text" 
                    placeholder="Isi hanya jika ingin mengganti password"
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                />
                <p className="text-xs text-gray-500 mt-2">*Kosongkan jika tidak ingin merubah password.</p>
            </div>

            <button type="submit" className="mt-4 bg-green-600 hover:bg-green-500 text-white py-3 rounded-lg font-bold shadow-lg transition-all flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
              Simpan Perubahan
            </button>
          </form>
        </div>

      </div>
    </main>
  );
}