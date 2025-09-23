import Author from "@/components/author/Author";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-8">
      <h1 className="text-5xl font-bold">Authors App</h1>
      <Author />
    </main>
  );
}
