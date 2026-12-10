"use client";

import { ServerError } from "@/components/layout/ServerError";

/**
 * Last line of defence: replaces the whole app (layout included) when a critical
 * error escapes every other error boundary. It blocks all screens and actions.
 */
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="en">
      <head>
        <title>500: Internal Server Error</title>
      </head>
      <body style={{ margin: 0 }}>
        <ServerError digest={error.digest} />
      </body>
    </html>
  );
}
