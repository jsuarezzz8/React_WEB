import { Card } from "@/components/Card";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <h1 className="text-4xl font-bold">Aplicación 1 Componentes</h1>
        <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card
                title="Título de la tarjeta"
                description="Descripción de la tarjeta"
                imageUrl="/imagen1.jpg"
            />
            <Card
                title="Otra tarjeta"
                description="Otra descripción"
                imageUrl="/imagen2.jpg"
            />
            <Card
                title="Tarjeta más"
                description="Más descripción"
                imageUrl="/imagen3.jpg"
            />
        </div>
    </main>
  );
}
