import { setThemeCookie } from "./actions";
import { cookies } from "next/headers";

export default async function CookieCreatePage() {
  const cookieStore = await cookies();

  const theme = cookieStore.get("theme")?.value;

  return (
    <div>
      <h1>Cookie Create Demo</h1>

      <p>Current theme: {theme || "Not set"}</p>

      <form action={setThemeCookie}>
        <button type="submit">Set Dark Theme Cookie</button>
      </form>
    </div>
  );
}
