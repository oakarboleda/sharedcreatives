"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { cn } from "cn"
import { X } from "lucide-react"
import { type FormEvent, type ReactElement, useState } from "react"

type JoinModalProps = {
  children: ReactElement
  plan?: string
  intent?: "join" | "quote"
}

const CONTACT_EMAIL = "hello@sharedcreatives.com"

export function JoinModal({ children, plan, intent = "quote" }: JoinModalProps) {
  const [open, setOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const isQuote = intent === "quote"

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen)
    if (!nextOpen) {
      setSubmitted(false)
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const project = String(data.get("project") ?? "").trim()

    const subject = encodeURIComponent(
      isQuote ? (plan ? `Quote request: ${plan}` : "Project inquiry") : "Website inquiry"
    )
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        plan ? `Plan interest: ${plan}` : null,
        project ? `Project:\n${project}` : null,
      ]
        .filter(Boolean)
        .join("\n\n")
    )

    window.location.assign(`mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`)
    setSubmitted(true)
  }

  const title = submitted
    ? "Open your email app"
    : isQuote
      ? "Request a quote"
      : "Start a conversation"

  const description = submitted
    ? `Your email app should open with a message to ${CONTACT_EMAIL}. If nothing opens, email us directly.`
    : isQuote
      ? plan
        ? `Share a few details and we’ll follow up about ${plan}.`
        : "Share a few details about your company and what you need built."
      : "Share a few details and we’ll follow up about how we can help."

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-neutral-950/70" />
        <Dialog.Content
          className={cn(
            "fixed top-1/2 left-1/2 z-50 w-[min(100%-2rem,28rem)] -translate-x-1/2 -translate-y-1/2",
            "border border-neutral-200 bg-neutral-50 p-6 text-neutral-900 outline-none sm:p-8",
            "dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-50"
          )}
        >
          <Dialog.Close
            className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-900 dark:hover:bg-neutral-800 dark:hover:text-white"
            aria-label="Close dialog"
          >
            <X className="size-5" aria-hidden="true" />
          </Dialog.Close>

          <Dialog.Title className="pr-10 font-heading text-2xl tracking-tight sm:text-3xl">{title}</Dialog.Title>
          <Dialog.Description className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            {description}
          </Dialog.Description>

          {submitted ? (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono text-sm tracking-wide text-neutral-700 underline underline-offset-4 transition-colors hover:text-accent dark:text-neutral-300"
              >
                {CONTACT_EMAIL}
              </a>
              <Dialog.Close
                className={cn(
                  "inline-flex min-h-12 min-w-28 items-center justify-center border border-cta bg-cta px-5",
                  "font-mono text-sm tracking-wide text-neutral-900 uppercase transition-colors hover:border-neutral-900 hover:bg-white"
                )}
              >
                Close
              </Dialog.Close>
            </div>
          ) : (
            <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit}>
              <label className="flex flex-col gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                Name
                <input
                  required
                  name="name"
                  autoComplete="name"
                  className="min-h-12 border border-neutral-300 bg-white px-3 text-base text-neutral-900 outline-none focus-visible:border-neutral-900 focus-visible:ring-2 focus-visible:ring-cta/40 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-50 dark:focus-visible:border-cta"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                Work email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="min-h-12 border border-neutral-300 bg-white px-3 text-base text-neutral-900 outline-none focus-visible:border-neutral-900 focus-visible:ring-2 focus-visible:ring-cta/40 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-50 dark:focus-visible:border-cta"
                />
              </label>
              {isQuote ? (
                <label className="flex flex-col gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                  What do you need built?
                  <textarea
                    required
                    name="project"
                    rows={4}
                    className="border border-neutral-300 bg-white px-3 py-3 text-base text-neutral-900 outline-none focus-visible:border-neutral-900 focus-visible:ring-2 focus-visible:ring-cta/40 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-50 dark:focus-visible:border-cta"
                  />
                </label>
              ) : null}
              <p className="text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                Continues in your email app to {CONTACT_EMAIL}. See our{" "}
                <a href="/privacy" className="underline underline-offset-2 hover:text-accent">
                  Privacy Notice
                </a>
                .
              </p>
              <div className="mt-2 flex items-center justify-between gap-3">
                <Dialog.Close className="font-mono text-sm tracking-wide text-neutral-600 uppercase transition-colors hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white">
                  Cancel
                </Dialog.Close>
                <button
                  type="submit"
                  className={cn(
                    "inline-flex min-h-12 min-w-28 items-center justify-center border border-cta bg-cta px-5",
                    "font-mono text-sm tracking-wide text-neutral-900 uppercase transition-colors hover:border-neutral-900 hover:bg-white"
                  )}
                >
                  Continue in email
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
