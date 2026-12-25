import { cookies } from "next/headers";

export default async function CookieReadPage() {
  const cookieStore = await cookies();

  const theme = cookieStore.get("theme")?.value;

  return (
    <div>
      <h1>Cookie Read Demo</h1>

      <p>Theme: {theme || "No theme cookie found"}</p>
    </div>
  );
}
