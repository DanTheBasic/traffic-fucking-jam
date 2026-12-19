// GET /design -> backend/handlers/design.ts (เสิร์ฟ design/index.html)

import { getDesignPage } from "@/backend/handlers/design";

export const dynamic = "force-dynamic";

export async function GET() {
  return getDesignPage();
}
