import Card from "~/components/Card";

export default function Selection({
  onClick,
}: {
  onClick: (subject: string) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-6">
      <Card subject="Avatar 1" onClick={onClick} />
      <Card subject="Avatar 2" onClick={onClick} />
      <Card subject="Avatar 3" onClick={onClick} />
      <Card subject="Avatar 4" onClick={onClick} />
      <Card subject="Avatar 5" onClick={onClick} />
      <Card subject="Avatar 6" onClick={onClick} />
    </div>
  );
}
