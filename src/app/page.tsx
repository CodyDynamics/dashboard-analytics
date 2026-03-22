import { DASHBOARD_HOME } from "@/lib/dashboard/registry"
import { redirect } from "next/navigation"

export default function Home() {
  redirect(DASHBOARD_HOME)
}
