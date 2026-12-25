"use client";

export default function ClientDebugDemo() {
  const handleClick = async () => {
    console.log("4. Client: Button clicked");

    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    const data = await response.json();

    console.log("5. Client: API response", data);
  };

  return <button onClick={handleClick}>Call Client API</button>;
}
