import LogoutButton from "./LogoutButton";

export default function ProxyDashboardPage() {
  return (
    <div>
      <h1>Protected Dashboard</h1>

      <p>You have passed the Proxy check!</p>

      <LogoutButton />
    </div>
  );
}
