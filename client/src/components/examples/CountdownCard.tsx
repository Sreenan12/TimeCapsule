import { CountdownCard } from "../CountdownCard";

export default function CountdownCardExample() {
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 45);

  return (
    <CountdownCard
      id="example-1"
      name="My Birthday"
      targetDate={futureDate.toISOString()}
      theme="midnight"
      fontFamily="Inter"
      onEdit={(id) => console.log("Edit countdown:", id)}
      onDelete={(id) => console.log("Delete countdown:", id)}
    />
  );
}
