"use client";
import { type ChangeEvent, type FormEvent, useState } from "react";
import axios from "axios";
import { FiArrowUpRight, FiMail } from "react-icons/fi";

import AppWrap from "@/app/wrapper/AppWrap";
import MotionWrap from "@/app/wrapper/MotionWrap";
import "./Footer.scss";

const Footer = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const { name, email, message } = formData;

  const handleChangeInput = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormStatus("idle");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus("sending");
    try {
      await axios.post("/api/email", {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        website: formData.website,
      });
      setFormData({ name: "", email: "", message: "", website: "" });
      setFormStatus("success");
    } catch {
      setFormStatus("error");
    }
  };
  return (
    <div className="app__footer-layout">
      <div className="app__footer-copy">
        <p className="app__footer-kicker">Get in touch</p>
        <h2 className="app__footer-title">Let&apos;s build something useful.</h2>
        <p className="app__footer-intro p-text">
          Have an idea or a challenge in enterprise AI, analytics, or data
          platforms? I&apos;d be glad to hear from you.
        </p>
        <a href="mailto:anuragabcr@gmail.com" className="app__footer-email">
          <span className="app__footer-email-icon" aria-hidden="true">
            <FiMail />
          </span>
          <span className="app__footer-email-copy">
            <span>Email me</span>
            <strong>anuragabcr@gmail.com</strong>
          </span>
          <FiArrowUpRight className="app__footer-email-arrow" aria-hidden="true" />
        </a>
      </div>

      <form
        className="app__footer-form"
        onSubmit={handleSubmit}
        aria-busy={formStatus === "sending"}
      >
        <div className="app__footer-form-heading">
          <h3>Send a message</h3>
          <p>Share a few details and I&apos;ll get back to you.</p>
        </div>
        <div className="app__footer-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            autoComplete="off"
            tabIndex={-1}
            value={formData.website}
            onChange={handleChangeInput}
          />
        </div>
        <div className="app__footer-form-row">
          <div className="app__footer-field">
            <label htmlFor="contact-name">Your name</label>
            <input
              id="contact-name"
              className="p-text"
              type="text"
              name="name"
              autoComplete="name"
              maxLength={120}
              required
              value={name}
              onChange={handleChangeInput}
            />
          </div>
          <div className="app__footer-field">
            <label htmlFor="contact-email">Your email</label>
            <input
              id="contact-email"
              className="p-text"
              type="email"
              name="email"
              autoComplete="email"
              maxLength={254}
              required
              value={email}
              onChange={handleChangeInput}
            />
          </div>
        </div>
        <div className="app__footer-field">
          <label htmlFor="contact-message">Your message</label>
          <textarea
            id="contact-message"
            className="p-text"
            name="message"
            maxLength={4000}
            required
            value={message}
            onChange={handleChangeInput}
          />
        </div>
        <button type="submit" disabled={formStatus === "sending"}>
          {formStatus === "sending" ? "Sending…" : "Send message"}
        </button>
        {formStatus === "success" && (
          <p className="app__footer-status" role="status">
            Thanks for reaching out. Your message has been sent.
          </p>
        )}
        {formStatus === "error" && (
          <p className="app__footer-status is-error" role="alert">
            The message could not be sent. Please email me directly instead.
          </p>
        )}
      </form>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Footer, "app__footer"),
  "contact",
  "app_whitebg"
);
