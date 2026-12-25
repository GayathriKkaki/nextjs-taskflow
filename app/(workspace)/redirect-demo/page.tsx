import { loginAction } from "./actions";

export default function RedirectDemoPage() {
  return (
    <main>
      <h1>Login Demo</h1>

      <form action={loginAction}>
        <div>
          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" required />
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" required />
        </div>

        <button type="submit">Login</button>
      </form>
    </main>
  );
}
