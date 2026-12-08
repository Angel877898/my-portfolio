"use client";

import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";

const links = [
  { label: "Email", href: `mailto:${profile.email}`, text: profile.email, Icon: FaEnvelope },
  { label: "GitHub", href: profile.github, text: profile.github, Icon: FaGithub },
  { label: "LinkedIn", href: profile.linkedin, text: profile.linkedin, Icon: FaLinkedin },
];

export function ContactLinks() {
  const [text, setText] = useState("");

  return (
    <div className="mt-6">
      <div className="flex flex-wrap justify-center gap-4">
        {links.map(({ label, href, text, Icon }) => (
          <a
            key={label}
            href={href}
            {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
            onMouseEnter={() => setText(text)}
            onFocus={() => setText(text)}
            className="btn"
          >
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
      </div>
      {/* Fixed height so the page doesn't jump. The links already expose their URL to screen readers. */}
      <p aria-hidden="true" className="mt-5 flex min-h-12 items-start justify-center font-mono text-xs sm:text-sm">
        <span className="text-string">$&nbsp;</span>
        {text ? (
          <span key={text} className="typing" style={{ "--chars": text.replace("https://", "").length } as React.CSSProperties}>
            {text.replace("https://", "")}
          </span>
        ) : (
          <span className="text-muted">hover a button</span>
        )}
        <span className="cursor text-accent">_</span>
      </p>
    </div>
  );
}
