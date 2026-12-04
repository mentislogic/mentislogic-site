import Link from "next/link";
import { Fragment } from "react";

const PATTERN =
  /(https?:\/\/[^\s)]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+|\b\d{3}\.\d{3}\.\d{4}\b)/g;

const linkClass = "underline underline-offset-2 hover:opacity-70 break-words";

/** Turns bare URLs, emails and the business phone number in plain text into links. */
export function Linkify({ text }: { text: string }) {
  const parts = text.split(PATTERN);
  return (
    <>
      {parts.map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
        // Keep sentence punctuation out of the link.
        const m = part.match(/^(.*?)([.,;:]*)$/);
        const core = m ? m[1] : part;
        const tail = m ? m[2] : "";
        let node: React.ReactNode;
        if (/^https?:\/\//.test(core)) {
          const internal = core.replace(/^https?:\/\/(www\.)?mentislogic\.com/, "");
          node = internal.startsWith("/") ? (
            <Link href={internal} className={linkClass}>{core}</Link>
          ) : internal === "" ? (
            <Link href="/" className={linkClass}>{core}</Link>
          ) : (
            <a href={core} target="_blank" rel="noopener noreferrer" className={linkClass}>{core}</a>
          );
        } else if (core.includes("@")) {
          node = <a href={`mailto:${core}`} className={linkClass}>{core}</a>;
        } else {
          node = <a href={`tel:+1${core.replace(/\./g, "")}`} className={linkClass}>{core}</a>;
        }
        return (
          <Fragment key={i}>
            {node}
            {tail}
          </Fragment>
        );
      })}
    </>
  );
}
