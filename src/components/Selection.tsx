import Card from "~/components/Card";

export default function Selection({
  onClick,
}: {
  onClick: (subject: string) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-6">
      <Card subject="Avatar1" onClick={onClick} />
      <Card subject="Avatar2" onClick={onClick} />
      <Card subject="Avatar3" onClick={onClick} />
      <Card subject="Avatar4" onClick={onClick} />
      <Card subject="Avatar5" onClick={onClick} />
      <Card subject="Avatar6" onClick={onClick} />
    </div>
  );
}
