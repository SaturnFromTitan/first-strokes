import z from "zod";

const subjectSchema = z
  .string()
  .min(1)
  .max(255)
  .regex(/^[a-zA-Z1-9]+$/, "Subject cannot contain whitespace");

export default function Card({
  subject,
  onClick,
}: {
  subject: string;
  onClick: (subject: string) => void;
}) {
  const validatedSubject = subjectSchema.parse(subject);

  return (
    <button
      className="block rounded-lg bg-cover bg-center bg-no-repeat p-30 shadow-sm transition-transform duration-300 hover:scale-105 hover:rotate-1"
      style={{
        backgroundImage: `url(https://placehold.co/400x400?text=${encodeURIComponent(validatedSubject)})`,
      }}
      onClick={() => onClick(subject)}
    />
  );
}
