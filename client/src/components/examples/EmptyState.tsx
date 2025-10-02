import { EmptyState } from "../EmptyState";

export default function EmptyStateExample() {
  return <EmptyState onCreateClick={() => console.log("Create countdown clicked")} />;
}
