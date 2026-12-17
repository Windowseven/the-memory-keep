import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, LoaderCircle } from "lucide-react";
import { submitAccessRequest } from "@/lib/access-requests.functions";

export function AccessForm() {
  const saveRequest = useServerFn(submitAccessRequest);
  const mutation = useMutation({ mutationFn: saveRequest });
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 255) {
      setStatus("error");
      setMessage("Enter a valid email address.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Please confirm that we may contact you about early access.");
      return;
    }

    mutation.mutate(
      { data: { email, trap } },
      {
        onSuccess: (result) => {
          if (!result.ok) {
            setStatus("error");
            setMessage("We couldn’t save your request. Please try again.");
            return;
          }
          setStatus("success");
          setMessage("Your private-access request has been saved.");
          setEmail("");
          setTrap("");
          setConsent(false);
        },
        onError: () => {
          setStatus("error");
          setMessage("We couldn’t save your request. Please try again.");
        },
      },
    );
  }

  const submitting = mutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-xl text-left" noValidate>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="access-company">Company</label>
        <input
          id="access-company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>
      <div className="access-input-row">
        <label htmlFor="access-email" className="sr-only">Email address</label>
        <input
          id="access-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={255}
          placeholder="Your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="min-w-0 flex-1 bg-transparent px-1 py-3 text-base text-charcoal-foreground outline-hidden placeholder:text-charcoal-muted"
          disabled={submitting}
        />
        <button type="submit" className="button-gold shrink-0" disabled={submitting}>
          {submitting ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : status === "success" ? (
            <Check className="h-4 w-4" />
          ) : (
            <ArrowRight className="h-4 w-4" />
          )}
          {submitting ? "Saving" : "Request access"}
        </button>
      </div>
      <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-5 text-charcoal-muted">
        <input
          type="checkbox"
          checked={consent}
          onChange={(event) => setConsent(event.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-primary"
          disabled={submitting}
        />
        <span>You may contact me about MemoryVault early access. No marketing lists, ever.</span>
      </label>
      <div aria-live="polite" className="min-h-7 pt-3 text-center text-sm">
        {message && <p className={status === "error" ? "text-error-soft" : "text-primary-soft"}>{message}</p>}
      </div>
    </form>
  );
}
