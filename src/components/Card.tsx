export default function Card({
  subject,
  onClick,
}: {
  subject: string;
  onClick: (subject: string) => void;
}) {
  if (/\s/.test(subject)) {
    throw new Error("Subject cannot contain whitespace.");
  }

  return (
    <button
      className="block rounded-lg bg-cover bg-center bg-no-repeat p-30 shadow-sm transition-transform duration-300 hover:scale-105 hover:rotate-1"
      style={{
        backgroundImage: `url(https://placehold.co/400x400?text=${encodeURIComponent(subject)})`,
      }}
      onClick={() => onClick(subject)}
    />
  );
}
