"use client";

import { useState } from "react";

export default function ProxyLoginPage() {
  const [username, setUsername] = useState("");

  const handleLogin = () => {
    if (!username.trim()) return;

    // Demo only: create a simple cookie.
    document.cookie = "demo-auth=true; path=/; max-age=3600; SameSite=Lax";

    window.location.href = "/proxy-demo/dashboard";
  };

  return (
    <div>
      <h1>Proxy Demo Login</h1>

      <input
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="Enter username"
      />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
