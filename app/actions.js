"use server";

import { redirect } from "next/navigation";
import { addInquiry } from "../lib/store";

export async function submitInquiry(formData) {
  const input = Object.fromEntries(formData.entries());
  await addInquiry(input);
  redirect("/contact-us?sent=1");
}
