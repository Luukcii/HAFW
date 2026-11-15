// "/" — this site is the Faction War, so the front door opens straight onto it.
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/war");
}
