import { redirect } from "next/navigation";

// Digital membership was removed; keep old links and bookmarks working.
export default function Membership() {
  redirect("/perks");
}
