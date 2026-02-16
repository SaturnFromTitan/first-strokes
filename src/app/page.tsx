import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center">
      <div className="grid grid-cols-3 gap-6">
        <img src="https://placehold.co/600x400?text=Avatar 1"></img>
        <img src="https://placehold.co/600x400?text=Avatar 2"></img>
        <img src="https://placehold.co/600x400?text=Avatar 3"></img>
        <img src="https://placehold.co/600x400?text=Avatar 4"></img>
        <img src="https://placehold.co/600x400?text=Avatar 5"></img>
        <img src="https://placehold.co/600x400?text=Avatar 6"></img>
      </div>
    </main>
  );
}
