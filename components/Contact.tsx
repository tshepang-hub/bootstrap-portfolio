"use client";

import { useRef, useState } from "react";
import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/lib/profile";
import HoldProgressButton from "./micro/HoldProgressButton";
import Reveal from "./Reveal";

type Notification = {
  message: string;
  type: "success" | "error";
};

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [notification, setNotification] = useState<Notification | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000);
  };

  const submitForm = async () => {
    const form = formRef.current;
    if (!form) return;

    if (!form.reportValidity()) {
      showNotification("Please fill in your name, email, and message first.", "error");
      return;
    }

    if (!accessKey) {
      showNotification("Contact form is not configured yet.", "error");
      return;
    }

    setIsSubmitting(true);
    setDone(false);
    setProgress(8);

    const tick = window.setInterval(() => {
      setProgress((current) => {
        if (current === null) return 8;
        return Math.min(current + 12, 88);
      });
    }, 180);

    const formData = new FormData(form);
    formData.append("access_key", accessKey);
    formData.append("subject", `Portfolio contact from ${formData.get("name")}`);
    formData.append("from_name", "Tshepang Baloyi Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();
      window.clearInterval(tick);

      if (!data.success) {
        setProgress(null);
        showNotification("Failed to send your message. Please try again.", "error");
        return;
      }

      setProgress(100);
      setDone(true);
      showNotification("Thank you for your message! I'll get back to you soon.", "success");
      form.reset();
      window.setTimeout(() => {
        setDone(false);
        setProgress(null);
      }, 1800);
    } catch {
      window.clearInterval(tick);
      setProgress(null);
      showNotification("Something went wrong. Please try again.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="bg-neutral-50 py-20 dark:bg-neutral-900 lg:py-32">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-16 text-center">
          <h2 className="mb-6 font-heading text-4xl font-bold md:text-5xl">
            Get In <span className="text-primary-600 dark:text-primary-400">Touch</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-neutral-600 dark:text-neutral-400">
            Have a project in mind or want to collaborate? I&apos;d love to hear from
            you!
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <form
              ref={formRef}
              onSubmit={(event) => {
                event.preventDefault();
                void submitForm();
              }}
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary-500 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  disabled={isSubmitting}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary-500 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  disabled={isSubmitting}
                  className="w-full resize-none rounded-lg border border-neutral-300 bg-white px-4 py-3 transition-colors focus:border-transparent focus:ring-2 focus:ring-primary-500 disabled:opacity-60 dark:border-neutral-700 dark:bg-neutral-800"
                />
              </div>
              <HoldProgressButton
                disabled={isSubmitting}
                busy={isSubmitting || progress !== null}
                progress={progress}
                done={done}
                onConfirm={() => {
                  void submitForm();
                }}
              />
              <p className="text-center text-xs text-neutral-500 dark:text-neutral-400">
                Hold the button to send. Press Enter in a field if you prefer a standard submit.
              </p>
              <button type="submit" className="sr-only">
                Send message
              </button>
            </form>
          </Reveal>

          <Reveal delay={150}>
            <div className="space-y-8">
              <div>
                <h3 className="mb-6 font-heading text-2xl font-semibold">Let&apos;s Connect</h3>
                <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {profile.connectBlurb}
                </p>
              </div>

              <div>
                <h4 className="mb-4 font-semibold">Follow Me</h4>
                <div className="flex space-x-4">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="social-link"
                  >
                    <Github className="h-5 w-5" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="social-link"
                  >
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href={`mailto:${profile.email}`} aria-label="Email" className="social-link">
                    <Mail className="h-5 w-5" />
                  </a>
                  <a href={profile.phoneHref} aria-label="Phone" className="social-link">
                    <Phone className="h-5 w-5" />
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-neutral-600 dark:text-neutral-300">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-neutral-600 dark:text-neutral-300">{profile.phone}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                  <span className="text-neutral-600 dark:text-neutral-300">{profile.location}</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {notification && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed right-4 top-4 z-50 max-w-sm rounded-lg p-4 text-white shadow-lg ${
            notification.type === "success" ? "bg-accent-500" : "bg-red-500"
          }`}
        >
          {notification.message}
        </div>
      )}
    </section>
  );
}
