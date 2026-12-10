import { ServerError } from "@/components/layout/ServerError";

export const dynamic = "force-dynamic";

/** Shown for every request while OPERATIONS_HALTED is true (see middleware.ts). */
export default function MaintenancePage() {
  return <ServerError />;
}
