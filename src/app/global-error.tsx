"use client";

import { ServerError } from "@/components/layout/ServerError";
import "./globals.css";

/**
 * Last line of defence: replaces the whole app (layout included) when a critical
 * error escapes every other error boundary. It blocks all screens and actions.
 */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="fr">
      <body>
        <ServerError digest={error.digest} onRetry={reset} />
      </body>
    </html>
  );
}
