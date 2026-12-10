import { translator } from "@/lib/i18n";
import { Brand } from "./Brand";

/**
 * Full-screen "everything is stopped" page. It has no navigation on purpose:
 * while it is shown, nothing can be saved, edited or checked out.
 * Always French (reception screens are French, and no session is available here).
 */
export function ServerError({ onRetry }: { onRetry: () => void }) {
  const t = translator("fr");

  return (
    <main
      role="alert"
      aria-live="assertive"
      className="flex min-h-screen items-center justify-center bg-ink-950 px-6 py-10 text-center text-white"
    >
      <div className="w-full max-w-md">
        <div className="flex justify-center">
          <Brand tone="light" />
        </div>

        <div className="mx-auto mt-10 flex h-16 w-16 items-center justify-center rounded-full border-2 border-rose-400 text-rose-300">
          <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3 2 20h20L12 3z" />
            <path d="M12 10v5M12 18h.01" />
          </svg>
        </div>

        <h1 className="mt-6 font-serif text-4xl font-semibold !text-white">{t("err.fatalTitle")}</h1>
        <p className="mt-3 text-base text-ink-200">{t("err.fatalBody")}</p>

        <button onClick={onRetry} className="btn-brass mt-8">
          {t("err.retry")}
        </button>
      </div>
    </main>
  );
}
