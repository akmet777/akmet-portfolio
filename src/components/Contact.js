"use client";
import { useState } from "react";
import emailjs from "@emailjs/browser";
import { links } from "../content";

const keys = {
  service: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
  template: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
};

export default function ContactForm({ copy }) {
  const [status, setStatus] = useState("idle");

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { name, email, message } = Object.fromEntries(new FormData(form));
    setStatus("sending");
    try {
      if (!keys.service || !keys.template || !keys.publicKey) throw new Error("EmailJS is not configured");
      await emailjs.send(
        keys.service,
        keys.template,
        { to_email: links.email, from_name: name, from_email: email, reply_to: email, subject: `Portfolio message from ${name}`, message },
        keys.publicKey,
      );
      form.reset();
      setStatus("sent");
    } catch (error) {
      console.error("Contact form:", error);
      setStatus("failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <label htmlFor="name">{copy.name}<input id="name" name="name" autoComplete="name" required /></label>
      <label htmlFor="email">{copy.email}<input id="email" name="email" type="email" autoComplete="email" required /></label>
      <label htmlFor="message" className="wide">{copy.message}<textarea id="message" name="message" rows="4" required /></label>
      <button className="btn" disabled={status === "sending"}>{status === "sending" ? copy.sending : copy.send}</button>
      <p role="status" className="wide">
        {status === "sent" && copy.sent}
        {status === "failed" && <>{copy.failed} <a href={`mailto:${links.email}`}>{links.email}</a></>}
      </p>
    </form>
  );
}
