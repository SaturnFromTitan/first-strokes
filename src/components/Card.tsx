import Link from "next/link";

export default function Card({subject}: {subject: string}) {
  return (
    <a className="block p-30 rounded-lg shadow-sm bg-no-repeat bg-center bg-cover transition-transform duration-300 hover:rotate-1 hover:scale-105"
      style={{'backgroundImage': `url(https://placehold.co/400x400?text=${encodeURIComponent(subject)})`}}
    />
  );
}
