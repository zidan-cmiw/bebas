"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers"


const prisma = new PrismaClient();


export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || user.password !== password) {
    return { error: "Email atau Password salah!" };
  }

  (await cookies()).set("pkmc_session", user.id.toString(), {
    httpOnly: true, 
    path: "/",      
    maxAge: 15 * 60 
  });

  redirect("/dashboard");
}


export async function addUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  await prisma.user.create({
    data: { name, email, password },
  });


  revalidatePath("/dashboard");
}


export async function deleteUser(id: number) {
  await prisma.user.delete({ where: { id } });
  revalidatePath("/dashboard");
}

export async function register(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    const newUser = await prisma.user.create({
      data: { name, email, password },
    });
    

    (await cookies()).set("pkmc_session", newUser.id.toString(), {
      httpOnly: true,
      path: "/",
      maxAge: 15 * 60
    });

    return { success: true }; 
    
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { error: "Email sudah terdaftar! Gunakan email lain." };
    }
    throw error;
  }
}


export async function logout() {
  (await cookies()).delete("pkmc_session");
  
  redirect("/");
}

export async function updateUser(formData: FormData) {
  const id = parseInt(formData.get("id") as string);
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  await prisma.user.update({
    where: { id },
    data: { name, email, password },
  });

  redirect("/dashboard");
}