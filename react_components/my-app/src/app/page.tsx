import Card from "./components/Card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to My App</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card
          title="Explorando React"
          description="Una guía completa para comenzar con React."
          imageUrl="/images/react.png"
        />
        <Card
          title="Next.js Avanzado"
          description="Domina las características avanzadas de Next.js."
          imageUrl="/images/nextjs.png"
        />
        <Card
          title="Estilizando con Tailwind CSS"
          description="Aprende a usar Tailwind CSS para diseñar aplicaciones modernas."
          imageUrl="/images/tailwind.png"
        />

      </div>
    </main>
  );
}
