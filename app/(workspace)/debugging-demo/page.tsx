import ClientDebugDemo from "./ClientDebugDemo";

async function getUsers() {
  console.log("1. Server: API request started");

  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const users = await response.json();

  console.log("2. Server: API response received");

  return users;
}

export default async function DebuggingDemoPage() {
  const users = await getUsers();

  console.log("3. Server: Page rendered");

  return (
    <main>
      <h1>Next.js Debugging Demo</h1>

      <p>Users fetched: {users.length}</p>

      <ClientDebugDemo />
    </main>
  );
}
