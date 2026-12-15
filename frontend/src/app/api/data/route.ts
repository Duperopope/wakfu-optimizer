import { NextResponse } from "next/server";
import { readFileSync, existsSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "..", "data", "wakfuli");
const PUBLIC_DATA_DIR = join(process.cwd(), "public", "data");

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const file = searchParams.get("file");

  if (!file || !/^[a-z_]+\.json$/.test(file)) {
    return NextResponse.json({ error: "Invalid file parameter" }, { status: 400 });
  }

  // An explicit local file wins, including when it is malformed. Only an
  // absent local file falls back to the snapshot shipped with the frontend.
  const localPath = join(DATA_DIR, file);
  const filePath = existsSync(localPath) ? localPath : join(PUBLIC_DATA_DIR, file);

  if (!existsSync(filePath)) {
    return NextResponse.json({ error: `File not found: ${file}` }, { status: 404 });
  }

  try {
    const raw = readFileSync(filePath, "utf-8");
    const data = JSON.parse(raw);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Failed to parse file" }, { status: 500 });
  }
}
