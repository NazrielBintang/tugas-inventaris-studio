"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getGears(keyword?: string) {
  const trimmed = keyword?.trim();

  return await prisma.studioGear.findMany({
    where: trimmed
      ? {
          OR: [
            { name: { contains: trimmed, mode: "insensitive" } },
            { category: { contains: trimmed, mode: "insensitive" } },
          ],
        }
      : undefined,
    orderBy: { createdAt: "desc" },
  });
}

export async function createGear(formData: FormData) {
  const name = formData.get("name") as string;
  const category = (formData.get("category") as string) || "Mikrofon";
  const stock = Number(formData.get("stock")) || 1;
  const isAvailable = formData.get("isAvailable") === "on";
  const notes = (formData.get("notes") as string) || "";

  if (!name?.trim()) return;

  await prisma.studioGear.create({
    data: {
      name: name.trim(),
      category: category.trim(),
      stock: stock < 0 ? 0 : stock,
      isAvailable,
      notes: notes.trim() || null,
    },
  });

  revalidatePath("/");
}

export async function updateGear(formData: FormData) {
  const id = Number(formData.get("id"));
  const name = formData.get("name") as string;
  const category = (formData.get("category") as string) || "Mikrofon";
  const stock = Number(formData.get("stock")) || 0;
  const isAvailable = formData.get("isAvailable") === "on";
  const notes = (formData.get("notes") as string) || "";

  if (!id || !name?.trim()) return;

  await prisma.studioGear.update({
    where: { id },
    data: {
      name: name.trim(),
      category: category.trim(),
      stock: stock < 0 ? 0 : stock,
      isAvailable,
      notes: notes.trim() || null,
    },
  });

  revalidatePath("/");
}

export async function deleteGear(formData: FormData) {
  const id = Number(formData.get("id"));
  if (!id) return;

  await prisma.studioGear.delete({
    where: { id },
  });

  revalidatePath("/");
}
