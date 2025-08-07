import getCollection, { ENTRIES_COLLECTION } from "@/db";

export default async function getUrlFromDB(alias: string): Promise<string | null> {
  if (!alias) {
    return null;
  }

  const entriesCollection = await getCollection(ENTRIES_COLLECTION);
  // read document from db using alias
  const doc = await entriesCollection.findOne({ alias });

  if (!doc) {
    return null;
  }

  console.log("here");

  // return original url
  return doc.original;
}
