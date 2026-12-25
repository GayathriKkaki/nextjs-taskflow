"use client";

export default function LogoutButton() {
  const handleLogout = () => {
    document.cookie = "demo-auth=; path=/; max-age=0; SameSite=Lax";

    window.location.href = "/proxy-demo/login";
  };

  return <button onClick={handleLogout}>Logout</button>;
}
