import { redirect } from "next/navigation";

/** Public gathering page deferred; setup site stays legal-only. */
export default function GatheringPage() {
  redirect("/church/founding");
}
