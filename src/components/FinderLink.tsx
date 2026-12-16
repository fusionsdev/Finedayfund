import React from "react";
import { useNavigate } from "react-router-dom";

type FinderLinkProps = {className?: string;children: React.ReactNode;onClick?: () => void;};

/** Scrolls to the on-page loan finder when present, so visitors stay on the page they landed on. */
export function FinderLink({ className, children, onClick }: FinderLinkProps) {
  const navigate = useNavigate();
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    onClick?.();
    const finder = document.getElementById("match");
    if (finder) {
      finder.scrollIntoView({ behavior: "smooth", block: "start" });
      finder.querySelector<HTMLButtonElement>("button[aria-pressed]")?.focus({ preventScroll: true });
    } else {
      navigate("/#match");
    }
  }
  return <a href="/#match" onClick={handleClick} className={className}>{children}</a>;
}