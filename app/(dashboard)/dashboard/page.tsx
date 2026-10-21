import { redirect } from "next/navigation";

// The host's cards are the dashboard.
export default function DashboardPage() {
  redirect("/dashboard/cards");
}
