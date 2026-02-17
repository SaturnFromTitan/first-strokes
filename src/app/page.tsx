import Card from "~/components/Card";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <div className="grid grid-cols-3 gap-6">
        <Card subject="Avatar 1"/>
        <Card subject="Avatar 2"/>
        <Card subject="Avatar 3"/>
        <Card subject="Avatar 4"/>
        <Card subject="Avatar 5"/>
        <Card subject="Avatar 6"/>
      </div>
    </main>
  );
}
