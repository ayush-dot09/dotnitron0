import { redirect } from "next/navigation";

export default function CatchAllRoute() {
  // Redirect to the home page
  redirect("/");

  return null;
}
