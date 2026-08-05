import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { X, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

type Contact = "phone" | "email";

export function RequestPackageButton({
  packageName,
  packagePrice,
  className,
  children = "Request this package",
}: {
  packageName: string;
  packagePrice?: string;
  className?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && (
        <RequestPackageDialog
          packageName={packageName}
          packagePrice={packagePrice}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

function RequestPackageDialog({
  packageName,
  packagePrice,
  onClose,
}: {
  packageName: string;
  packagePrice?: string;
  onClose: () => void;
}) {
  const [method, setMethod] = useState<Contact>("phone");
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const v = value.trim();
    if (method === "phone" && v.replace(/\D/g, "").length < 9) {
      setError("Please enter a reachable phone number.");
      return;
    }
    if (method === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError("That email address doesn't look right.");
      return;
    }
    setError(null);

    const message =
      `Hello ${site.name}, I would like to request the ${packageName} package` +
      (packagePrice ? ` (${packagePrice})` : "") +
      `. You can reach me on ${method}: ${v}.`;

    window.open(
      `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setSent(true);
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-end justify-center bg-navy-deep/60 p-4 backdrop-blur-sm sm:items-center"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="request-package-title"
        className="w-full max-w-md rounded-2xl border border-border bg-card p-7 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-ember uppercase">
              Request a package
            </span>
            <h2
              id="request-package-title"
              className="mt-1 font-display text-2xl font-bold text-navy-deep"
            >
              {packageName}
            </h2>
            {packagePrice && (
              <p className="text-sm text-muted-foreground">{packagePrice}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
          >
            <X className="size-5" />
          </button>
        </div>

        {sent ? (
          <div className="mt-6">
            <p className="text-sm text-navy">
              Your request for <strong>{packageName}</strong> is ready in WhatsApp — press
              send and our care coordinator will get back to you.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 w-full rounded-full bg-navy px-6 py-3 text-sm font-bold text-primary-foreground"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6" noValidate>
            <fieldset>
              <legend className="text-sm font-semibold text-navy">
                How should we reach you?
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {(["phone", "email"] as const).map((m) => (
                  <label
                    key={m}
                    className={`flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold capitalize transition-colors ${
                      method === m
                        ? "border-navy bg-navy/5 text-navy"
                        : "border-border text-muted-foreground hover:border-navy/40"
                    }`}
                  >
                    <input
                      type="radio"
                      name="method"
                      value={m}
                      checked={method === m}
                      onChange={() => {
                        setMethod(m);
                        setValue("");
                        setError(null);
                      }}
                    />
                    {m}
                  </label>
                ))}
              </div>
            </fieldset>

            <label
              htmlFor="contact-value"
              className="mt-5 block text-sm font-semibold text-navy"
            >
              {method === "phone" ? "Phone number" : "Email address"}
            </label>
            <input
              id="contact-value"
              ref={inputRef}
              type={method === "phone" ? "tel" : "email"}
              inputMode={method === "phone" ? "tel" : "email"}
              autoComplete={method === "phone" ? "tel" : "email"}
              value={value}
              maxLength={120}
              onChange={(e) => setValue(e.target.value)}
              placeholder={method === "phone" ? "07xx xxx xxx" : "you@example.com"}
              className="mt-1.5 w-full rounded-lg border border-input bg-background px-4 py-3 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20"
            />
            {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}

            <button
              type="submit"
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-navy px-6 py-3.5 text-sm font-bold text-primary-foreground transition-colors hover:bg-navy-deep"
            >
              <MessageCircle className="size-4 text-gold" aria-hidden />
              Send request
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Or call{" "}
              <a href={site.phoneHref} className="font-semibold text-navy underline">
                {site.phone}
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
