"use client";

import { login, register } from "./action"; 
import { useState } from "react";

export default function AuthPage() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showRegPass, setShowRegPass] = useState(false);
  
  const [errorMessage, setErrorMessage] = useState("");
  const [popupType, setPopupType] = useState<"success" | "error">("error");

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      showPopup("Silahkan isi data login terlebih dahulu", "error");
      return;
    }

    const result = await login(formData);

    if (result?.error) {
      showPopup(result.error, "error");
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    if (!name || !email || !password) {
      showPopup("Data registrasi belum lengkap!", "error");
      return;
    }
    
    const result = await register(formData);

    if (result?.success) {
      showPopup("Registrasi Berhasil! Silakan Login.", "success"); 
      setTimeout(() => {
        setIsFlipped(false);
      }, 1500); 
    }

    if (result?.error) {
      showPopup(result.error, "error");
    }
  };


  const showPopup = (msg: string, type: "success" | "error") => {
    setErrorMessage(msg);
    setPopupType(type);
    setTimeout(() => setErrorMessage(""), 3000);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gray-900 text-white font-sans perspective-1000">


      <div className={`
        fixed top-10 left-1/2 -translate-x-1/2 z-50 
        flex items-center gap-3 px-6 py-4 
        backdrop-blur-sm text-white rounded-xl shadow-2xl border 
        transition-all duration-500 transform
        ${errorMessage ? "translate-y-0 opacity-100" : "-translate-y-20 opacity-0 pointer-events-none"}
        ${popupType === 'success' ? 'bg-green-600/90 border-green-500' : 'bg-red-500/90 border-red-400'}
      `}>
        <div className="bg-white/20 p-2 rounded-full">
          {popupType === 'success' ? (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
          )}
        </div>
        <div>
          <h4 className="font-bold text-sm">
            {popupType === 'success' ? 'Berhasil!' : 'Gagal Melanjutkan'}
          </h4>
          <p className="text-xs text-white/90">{errorMessage}</p>
        </div>
        <button onClick={() => setErrorMessage("")} className="ml-4 opacity-70 hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>


      <div className={`relative w-96 h-[600px] transition-all duration-700 [transform-style:preserve-3d] ${isFlipped ? "[transform:rotateY(180deg)]" : ""}`}>
        
        <div className="absolute inset-0 bg-gray-800 p-10 rounded-2xl shadow-2xl border border-gray-700 [backface-visibility:hidden] flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-blue-500"></div>
            <h1 className="text-3xl font-bold mb-8 text-center text-white">Welcome Back</h1>
            
            <form onSubmit={handleLoginSubmit} noValidate className="flex flex-col gap-6">
              
              <div className="relative">
                <input 
                  id="login-email" name="email" type="email" placeholder="Email Address" 
                  className="peer w-full h-12 px-4 rounded-lg bg-transparent border-2 border-gray-600 text-white placeholder-transparent focus:outline-none focus:border-green-500 transition-all" 
                />
                <label 
                  htmlFor="login-email" 
                  className="
                    absolute left-3 px-2 text-gray-400 bg-gray-800 transition-all pointer-events-none 
                    -translate-y-1/2 
                    
                    /* DEFAULT: Di Atas (Kecil) */
                    top-0 text-xs text-green-500

                    /* KALAU KOSONG (Placeholder Show): Turun ke Tengah (Besar) */
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400

                    /* KALAU FOKUS: Tetap di Atas (Kecil) */
                    peer-focus:top-0 peer-focus:text-xs peer-focus:text-green-500
                  "
                >
                  Email Address
                </label>
              </div>
              
              <div className="relative">
                <input 
                  id="login-pass" name="password" type={showLoginPass ? "text" : "password"} placeholder="Password" 
                  className="peer w-full h-12 px-4 pr-12 rounded-lg bg-transparent border-2 border-gray-600 text-white placeholder-transparent focus:outline-none focus:border-green-500 transition-all" 
                />
                <label 
                  htmlFor="login-pass" 
                  className="
                    absolute left-3 px-2 text-gray-400 bg-gray-800 transition-all pointer-events-none 
                    -translate-y-1/2 
                    
                    /* DEFAULT: Di Atas (Kecil) */
                    top-0 text-xs text-green-500

                    /* KALAU KOSONG: Turun ke Tengah (Besar) */
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400

                    /* KALAU FOKUS: Tetap di Atas */
                    peer-focus:top-0 peer-focus:text-xs peer-focus:text-green-500
                  "
                >
                  Password
                </label>
                <button type="button" onClick={() => setShowLoginPass(!showLoginPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                  {showLoginPass ? (
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                  ) : (
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                  )}
                </button>
              </div>

              <button type="submit" className="mt-2 w-full bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 text-white p-3 rounded-lg font-bold shadow-lg transform transition hover:scale-[1.02]">
                Login to Dashboard
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-6 text-center">
              Belum punya akun? <button onClick={() => setIsFlipped(true)} className="text-green-500 font-bold hover:underline">Daftar disini</button>
            </p>
        </div>

        <div className="absolute inset-0 bg-gray-800 p-10 rounded-2xl shadow-2xl border border-gray-700 [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col justify-center">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-500"></div>
            <h1 className="text-3xl font-bold mb-8 text-center text-white">Create Account</h1>
            
            <form onSubmit={handleRegisterSubmit} noValidate className="flex flex-col gap-5">
              
              <div className="relative">
                <input 
                  id="reg-name" name="name" type="text" placeholder="Full Name" 
                  className="peer w-full h-12 px-4 rounded-lg bg-transparent border-2 border-gray-600 text-white placeholder-transparent focus:outline-none focus:border-blue-500 transition-all" 
                />
                <label 
                  htmlFor="reg-name" 
                  className="
                    absolute left-3 px-2 text-gray-400 bg-gray-800 transition-all pointer-events-none 
                    -translate-y-1/2 
                    
                    /* DEFAULT: Up */
                    top-0 text-xs text-blue-500

                    /* EMPTY: Down */
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400

                    /* FOCUS: Up */
                    peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500
                  "
                >
                  Full Name
                </label>
              </div>

              <div className="relative">
                <input 
                  id="reg-email" name="email" type="email" placeholder="Email Address" 
                  className="peer w-full h-12 px-4 rounded-lg bg-transparent border-2 border-gray-600 text-white placeholder-transparent focus:outline-none focus:border-blue-500 transition-all" 
                />
                <label 
                  htmlFor="reg-email" 
                  className="
                    absolute left-3 px-2 text-gray-400 bg-gray-800 transition-all pointer-events-none 
                    -translate-y-1/2 
                    
                    /* DEFAULT: Up */
                    top-0 text-xs text-blue-500

                    /* EMPTY: Down */
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400

                    /* FOCUS: Up */
                    peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500
                  "
                >
                  Email Address
                </label>
              </div>
              
              <div className="relative">
                <input 
                  id="reg-pass" name="password" type={showRegPass ? "text" : "password"} placeholder="Password" 
                  className="peer w-full h-12 px-4 pr-12 rounded-lg bg-transparent border-2 border-gray-600 text-white placeholder-transparent focus:outline-none focus:border-blue-500 transition-all" 
                />
                <label 
                  htmlFor="reg-pass" 
                  className="
                    absolute left-3 px-2 text-gray-400 bg-gray-800 transition-all pointer-events-none 
                    -translate-y-1/2 
                    
                    /* DEFAULT: Up */
                    top-0 text-xs text-blue-500

                    /* EMPTY: Down */
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400

                    /* FOCUS: Up */
                    peer-focus:top-0 peer-focus:text-xs peer-focus:text-blue-500
                  "
                >
                  Create Password
                </label>
                <button type="button" onClick={() => setShowRegPass(!showRegPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                  {showRegPass ? (
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" /></svg>
                  ) : (
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88" /></svg>
                  )}
                </button>
              </div>

              <button type="submit" className="mt-2 w-full bg-gradient-to-r from-blue-600 to-purple-500 hover:from-blue-500 hover:to-purple-400 text-white p-3 rounded-lg font-bold shadow-lg transform transition hover:scale-[1.02]">
                Sign Up Now
              </button>
            </form>

            <p className="text-xs text-gray-500 mt-6 text-center">
              Sudah punya akun? <button onClick={() => setIsFlipped(false)} className="text-blue-500 font-bold hover:underline">Login disini</button>
            </p>
        </div>

      </div>
    </main>
  );
}