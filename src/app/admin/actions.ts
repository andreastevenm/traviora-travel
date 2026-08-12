"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// ==== Package Actions ====
export async function addPackage(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const duration = formData.get("duration") as string;
  const hotel = formData.get("hotel") as string;
  const transport = formData.get("transport") as string;
  const guide = formData.get("guide") as string;
  const isPopular = formData.get("isPopular") === "on";

  await prisma.package.create({
    data: {
      title,
      description,
      price,
      duration,
      hotel,
      transport,
      guide,
      isPopular,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
  redirect("/admin/packages");
}

export async function deletePackage(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.package.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

export async function updatePackage(formData: FormData) {
  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const duration = formData.get("duration") as string;
  const hotel = formData.get("hotel") as string;
  const transport = formData.get("transport") as string;
  const guide = formData.get("guide") as string;
  const isPopular = formData.get("isPopular") === "on";

  await prisma.package.update({
    where: { id },
    data: {
      title,
      description,
      price,
      duration,
      hotel,
      transport,
      guide,
      isPopular,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
  redirect("/admin/packages");
}

export async function reorderPackages(ids: string[]) {
  const updates = ids.map((id, index) => {
    return prisma.package.update({
      where: { id },
      data: { order: index },
    });
  });
  await prisma.$transaction(updates);
  revalidatePath("/");
  revalidatePath("/admin/packages");
  revalidatePath("/packages");
}

// ==== Destination Actions ====
export async function addDestination(formData: FormData) {
  const name = formData.get("name") as string;
  const location = formData.get("location") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const image = formData.get("image") as string;

  await prisma.destination.create({
    data: {
      name,
      location,
      description,
      price,
      image,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
  redirect("/admin/destinations");
}

export async function deleteDestination(formData: FormData) {
  const id = formData.get("id") as string;
  await prisma.destination.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
}

export async function updateDestination(formData: FormData) {
  const id = formData.get("id") as string;
  const name = formData.get("name") as string;
  const location = formData.get("location") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const image = formData.get("image") as string;

  await prisma.destination.update({
    where: { id },
    data: {
      name,
      location,
      description,
      price,
      image,
    },
  });

  revalidatePath("/");
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
  redirect("/admin/destinations");
}

export async function reorderDestinations(ids: string[]) {
  const updates = ids.map((id, index) => {
    return prisma.destination.update({
      where: { id },
      data: { order: index },
    });
  });
  await prisma.$transaction(updates);
  revalidatePath("/");
  revalidatePath("/admin/destinations");
  revalidatePath("/destinations");
}
