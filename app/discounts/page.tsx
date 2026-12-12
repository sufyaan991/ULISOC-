import { redirect } from "next/navigation";

// The Discounts page is now Perks; keep old links and bookmarks working.
export default function Discounts() {
  redirect("/perks");
}
