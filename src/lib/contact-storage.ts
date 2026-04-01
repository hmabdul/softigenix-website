import path from "path";
import fs from "fs";
import { put } from "@vercel/blob";
import { JSONFilePreset } from "lowdb/node";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTACTS_DB_PATH = path.join(DATA_DIR, "contacts.json");

export type ContactDoc = {
  id: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  createdAt: string;
};

type ContactsSchema = {
  contacts: ContactDoc[];
};

async function getFileDb() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  return JSONFilePreset<ContactsSchema>(CONTACTS_DB_PATH, { contacts: [] });
}

/**
 * Save contact submission.
 * - If BLOB_READ_WRITE_TOKEN is set (e.g. Vercel): stores in Vercel Blob.
 * - Otherwise: uses Lowdb (SleekDB-style JSON document store) in data/contacts.json.
 */
export async function saveContact(doc: ContactDoc): Promise<void> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const datePath = `${new Date().getFullYear()}/${String(new Date().getMonth() + 1).padStart(2, "0")}/${String(new Date().getDate()).padStart(2, "0")}`;
    const blobPath = `contacts/${datePath}/${doc.id}.json`;
    // SDK requires `public` access; UUID filename keeps URLs unguessable. Do not share blob URLs.
    await put(blobPath, JSON.stringify(doc, null, 2), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
    return;
  }

  const db = await getFileDb();
  await db.update(({ contacts }) => contacts.push(doc));
}

/**
 * Read all contacts (for checking saved data). Only works when using Lowdb (no BLOB token).
 */
export async function getContacts(): Promise<ContactDoc[]> {
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    return [];
  }
  if (!fs.existsSync(CONTACTS_DB_PATH)) {
    return [];
  }
  const db = await getFileDb();
  return db.data.contacts;
}
