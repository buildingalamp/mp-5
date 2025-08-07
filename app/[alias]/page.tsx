import getUrlFromDB from "@/lib/getUrlFromDB";
import {redirect} from "next/navigation";

export default async function RedirectToOriginalURL({params,}: {params: Promise<{alias: string}>;}) {
  const {alias} = await params;

  console.log("alias: ", alias);

  // get original url from DB using alias
  const original = await getUrlFromDB(alias);

  // redirect to url
  if (original) {
    redirect(original);
  }

  // if url doesn't exist, redirect to home page
  redirect("/");
}
