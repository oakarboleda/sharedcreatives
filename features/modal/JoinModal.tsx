"use client"

import * as Dialog from "@radix-ui/react-dialog"
import { cn } from "cn"
import { type FormEvent, type ReactElement, useState } from "react"

type JoinModalProps = {
  children: ReactElement
  plan?: string
  intent?: "join" | "quote"
}

export function JoinModal({ children, plan, intent = "join" }: JoinModalProps) {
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
    setSubmitted(true)
  }

  const title = submitted
    ? isQuote
      ? "Request received."
      : "You're on the list."
    : isQuote
      ? "Request a quote"
      : "Join the collective"

  const description = submitted
    ? isQuote
      ? "A senior lead will follow up to scope timeline, budget, and the right roster."
      : "We'll reach out when the next membership window opens."
    : isQuote
      ? plan
        ? `Share a few details and we'll follow up about ${plan}.`
        : "Share a few details about your company and what you need built."
      : plan
        ? `Tell us a little about you to start the ${plan} path.`
        : "Tell us a little about you. We'll follow up when a seat opens."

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
          <Dialog.Title className="font-heading text-2xl tracking-tight sm:text-3xl">{title}</Dialog.Title>
          <Dialog.Description className="mt-3 text-base leading-relaxed text-neutral-600 dark:text-neutral-300">
            {description}
          </Dialog.Description>

          {submitted ? (
            <div className="mt-8 flex justify-end">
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
                  className="min-h-12 border border-neutral-300 bg-white px-3 text-base text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-50 dark:focus:border-cta"
                />
              </label>
              <label className="flex flex-col gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                Work email
                <input
                  required
                  type="email"
                  name="email"
                  autoComplete="email"
                  className="min-h-12 border border-neutral-300 bg-white px-3 text-base text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-50 dark:focus:border-cta"
                />
              </label>
              {isQuote ? (
                <label className="flex flex-col gap-2 text-sm text-neutral-700 dark:text-neutral-300">
                  What do you need built?
                  <textarea
                    required
                    name="project"
                    rows={4}
                    className="border border-neutral-300 bg-white px-3 py-3 text-base text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-50 dark:focus:border-cta"
                  />
                </label>
              ) : null}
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
                  {isQuote ? "Send request" : "Request invite"}
                </button>
              </div>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
