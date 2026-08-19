async function getHealth() {
  const res = await fetch("http://localhost:8000/", { cache: "no-store" });
  return res.json();
}

export default async function Home() {
  const data = await getHealth();
  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="text-xl">Backend says: {JSON.stringify(data)}</p>
    </main>
  );
}