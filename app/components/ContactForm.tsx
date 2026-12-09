"use client";

import { useState, type FormEvent } from "react";
import { InkLink } from "./InkLink";
import styles from "../cook.module.css";

/** FormSubmit AJAX — zero-config email to Hyrum’s inbox. */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/hyrum@cryopets.com";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot — bots fill this; humans never see it.
    if (String(data.get("_honey") ?? "").trim()) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setError("");

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });

      if (!res.ok) {
        setStatus("error");
        setError("couldn’t send. try again.");
        return;
      }

      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
      setError("couldn’t send. try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className={styles.contactForm} role="status">
        <p className={styles.formThanks}>sent.</p>
        <p className={styles.formThanksNote}>we&rsquo;ll write back.</p>
      </div>
    );
  }

  return (
    <form className={styles.contactForm} onSubmit={onSubmit}>
      <input type="hidden" name="_subject" value="Temple of Divine Wisdom" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input
        className={styles.formHoney}
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <label className={styles.formField}>
        <span className={styles.formLabel}>name</span>
        <input
          className={styles.formInput}
          type="text"
          name="name"
          autoComplete="name"
          required
          maxLength={120}
          disabled={status === "sending"}
        />
      </label>
      <label className={styles.formField}>
        <span className={styles.formLabel}>email</span>
        <input
          className={styles.formInput}
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={200}
          disabled={status === "sending"}
        />
      </label>
      <label className={styles.formField}>
        <span className={styles.formLabel}>message</span>
        <textarea
          className={`${styles.formInput} ${styles.formTextarea}`}
          name="message"
          required
          maxLength={5000}
          rows={3}
          disabled={status === "sending"}
        />
      </label>
      <InkLink
        as="button"
        type="submit"
        className={styles.formSubmit}
        intensity="light"
        disabled={status === "sending"}
      >
        {status === "sending" ? "sending…" : "send"}
      </InkLink>
      {status === "error" && error ? (
        <p className={styles.formError} role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}
