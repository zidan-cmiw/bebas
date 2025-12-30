"use server";

import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";


const prisma = new PrismaClient();


export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) return { error: "Email atau Password salah!" };

  
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return { error: "Email atau Password salah!" };
  }

  (await cookies()).set("pkmc_session", user.id.toString(), {
    httpOnly: true, path: "/", maxAge: 15 * 60 
  });

  redirect("/dashboard");
}


export async function addUser(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;


  const hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: { 
      name, 
      email, 
      password: hashedPassword 
    },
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

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const newUser = await prisma.user.create({
      data: { 
        name, 
        email, 
        password: hashedPassword 
      },
    });

    (await cookies()).set("pkmc_session", newUser.id.toString(), {
      httpOnly: true, path: "/", maxAge: 15 * 60 
    });

    return { success: true };
  } catch (error: any) {
    if (error.code === 'P2002') return { error: "Email sudah terdaftar!" };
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

  let dataToUpdate: any = { name, email };

  if (password && password.length > 0) {
    const hashedPassword = await bcrypt.hash(password, 10);
    dataToUpdate.password = hashedPassword;
  }

  await prisma.user.update({
    where: { id },
    data: dataToUpdate, 
  });

  redirect("/dashboard");
}