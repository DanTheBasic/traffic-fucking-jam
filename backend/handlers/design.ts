// Backend handler: เสิร์ฟหน้าต้นแบบดีไซน์จากโฟลเดอร์ design/ โดยตรง

import { readFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";

export async function getDesignPage() {
  try {
    const filePath = path.join(process.cwd(), "design", "index.html");
    const html = await readFile(filePath, "utf8");

    return new NextResponse(html, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch {
    return NextResponse.json(
      { error: "ไม่พบไฟล์ design/index.html" },
      { status: 404 },
    );
  }
}
