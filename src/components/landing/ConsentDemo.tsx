import { useState } from "react";
import { Check, Eye, LockKeyhole, RotateCcw, ShieldCheck, X } from "lucide-react";

type Permission = "pending" | "approved" | "revoked";

export function ConsentDemo() {
  const [permission, setPermission] = useState<Permission>("pending");

  return (
    <div className="consent-card" data-testid="consent-demo">
      <div className="flex items-center justify-between border-b border-charcoal-line px-6 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-primary-soft">
            <LockKeyhole className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-charcoal-foreground">Sharing request</p>
            <p className="mt-0.5 text-xs text-charcoal-muted">The Sunday Album</p>
          </div>
        </div>
        <span className={`permission-status status-${permission}`}>
          {permission === "pending" && "Awaiting approval"}
          {permission === "approved" && "VIEW active"}
          {permission === "revoked" && "Access revoked"}
        </span>
      </div>

      <div className="px-6 py-7 sm:px-8 sm:py-9">
        <div className="flex items-center gap-4">
          <div className="avatar-initials">AM</div>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold text-charcoal-foreground">Alex Morgan</p>
            <p className="mt-1 truncate text-sm text-charcoal-muted">alex@example.com</p>
          </div>
        </div>

        <div className="my-7 rounded-2xl border border-charcoal-line bg-charcoal-raised p-5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Eye className="h-5 w-5 text-primary-soft" />
              <div>
                <p className="text-sm font-semibold text-charcoal-foreground">View only</p>
                <p className="mt-1 text-xs leading-5 text-charcoal-muted">No editing. No resharing.</p>
              </div>
            </div>
            <span className="rounded-full border border-charcoal-line px-3 py-1 text-[0.62rem] font-bold tracking-[0.14em] text-charcoal-muted">
              VIEW
            </span>
          </div>
        </div>

        <div aria-live="polite" className="min-h-[52px]">
          {permission === "pending" && (
            <p className="text-sm leading-6 text-charcoal-muted">
              Nothing is visible until Alex explicitly approves this request.
            </p>
          )}
          {permission === "approved" && (
            <p className="flex items-start gap-2 text-sm leading-6 text-charcoal-muted">
              <ShieldCheck className="mt-1 h-4 w-4 shrink-0 text-primary-soft" />
              Alex approved VIEW access. The owner can revoke it at any moment.
            </p>
          )}
          {permission === "revoked" && (
            <p className="flex items-start gap-2 text-sm leading-6 text-charcoal-muted">
              <X className="mt-1 h-4 w-4 shrink-0 text-primary-soft" />
              Access is closed immediately. The memories remain private.
            </p>
          )}
        </div>

        <div className="mt-7">
          {permission === "pending" && (
            <button type="button" className="button-gold w-full" onClick={() => setPermission("approved")}>
              <Check className="h-4 w-4" />
              Approve VIEW access
            </button>
          )}
          {permission === "approved" && (
            <button type="button" className="button-outline-dark w-full" onClick={() => setPermission("revoked")}>
              Revoke access
            </button>
          )}
          {permission === "revoked" && (
            <button type="button" className="button-outline-dark w-full" onClick={() => setPermission("pending")}>
              <RotateCcw className="h-4 w-4" />
              Replay the preview
            </button>
          )}
        </div>
      </div>
      <p className="border-t border-charcoal-line px-6 py-4 text-center text-[0.65rem] tracking-[0.08em] text-charcoal-muted sm:px-8">
        INTERACTIVE PREVIEW · NO REAL DATA
      </p>
    </div>
  );
}
