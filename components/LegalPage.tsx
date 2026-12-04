import { Linkify } from "./Linkify";
import { Footer } from "./Footer";
import type { LegalBlock } from "@/lib/legal/types";

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function LegalPage({
  title,
  updated,
  blocks,
}: {
  title: string;
  updated: string | null;
  blocks: LegalBlock[];
}) {
  const toc = blocks.filter(([t]) => t === "h2").map(([, text]) => text);

  // Group consecutive list items.
  const groups: Array<LegalBlock | { list: string[] }> = [];
  for (const b of blocks) {
    if (b[0] === "li") {
      const last = groups[groups.length - 1];
      if (last && "list" in last) last.list.push(b[1]);
      else groups.push({ list: [b[1]] });
    } else groups.push(b);
  }

  return (
    <div className="min-h-screen pt-32 bg-white">
      <section className="py-16 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-h2 font-heading mb-3">{title}</h1>
          {updated && <p className="text-small text-gray-500 mb-12">{updated}</p>}

          {toc.length > 2 && (
            <nav aria-label="Table of contents" className="glass-white rounded-sm p-8 mb-14">
              <h2 className="text-h4 font-heading mb-4">Contents</h2>
              <ul className="space-y-2 text-small text-gray-700">
                {toc.map((t) => (
                  <li key={t}>
                    <a href={`#${slug(t)}`} className="hover:text-black underline-offset-2 hover:underline">
                      {t}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="space-y-5 text-body text-gray-700">
            {groups.map((g, i) => {
              if ("list" in g) {
                return (
                  <ul key={i} className="list-disc pl-6 space-y-2">
                    {g.list.map((li, j) => (
                      <li key={j}>
                        <Linkify text={li} />
                      </li>
                    ))}
                  </ul>
                );
              }
              const [type, text] = g;
              if (type === "h2")
                return (
                  <h2 key={i} id={slug(text)} className="text-h3 font-heading text-black pt-10">
                    {text}
                  </h2>
                );
              if (type === "h3")
                return (
                  <h3 key={i} className="text-h4 font-heading text-black pt-4">
                    {text}
                  </h3>
                );
              return (
                <p key={i} className="leading-relaxed">
                  <Linkify text={text} />
                </p>
              );
            })}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
