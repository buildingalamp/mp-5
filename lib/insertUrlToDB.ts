"use server";
import getCollection, { ENTRIES_COLLECTION } from "@/db";
import getUrlFromDB from "./getUrlFromDB";
import { URLProps } from "@/types";

export default async function insertUrlToDB(entry: URLProps): Promise<string> {
  const { original, alias } = entry;

  if (!original || !alias) {
    // check url and alias have been entered
    return "url Url or alias Url is missing";
  } else if (
    // disallow cycles
    original.startsWith("https://cs391-url-shortener.vercel.app") ||
    original.startsWith("http://localhost:3000")
  ) {
    return "Invalid URL: Cycles are not allowed";
  } else if (encodeURIComponent(alias) !== alias) {
    // check url doesn't contain invalid characters
    return "Invalid alias URL: You may only use valid URL characters";
  }

  try {
    const res = await fetch(original);
    if (res.status < 200 || res.status >= 500) {
      console.log("invalid url response", res.status);
      return "Invalid URL: Bad response " + res.status;
    }
  } catch {
    console.log("failed to fetch");
    return "Invalid URL: Could not verify URL. Please try again.";
  }

  // check alias doesn't already exist
  const existingUrl = await getUrlFromDB(alias);
  if (existingUrl) {
    return "Invalid alias URL: This alias URL already exists";
  }

  const entriesCollection = await getCollection(ENTRIES_COLLECTION);
  // create database entry
  const res = await entriesCollection.insertOne({
    alias,
    original,
    time: new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    }).format(new Date()),
  });

  return res.acknowledged ? "" : "Something went wrong. Please try again.";
}
