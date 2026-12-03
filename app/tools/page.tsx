import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { site } from "@/data/site";
import { tools, type Tool } from "@/data/tools";

const description =
  "Free tools that run in your browser: a Bangladesh payment gateway fee calculator, Django secret key and Docker Compose generators, a Bijoy to Unicode converter, a JWT decoder, a cron explainer and a timestamp converter.";

export const metadata: Metadata = {
  title: "Free tools for developers and online businesses",
  description,
  alternates: { canonical: "/tools" },
  openGraph: {
    title: "Free tools | Saikat Roy",
    description,
    url: `${site.url}/tools`,
  },
};

const categories: Tool["category"][] = ["Payments", "Bangla", "Django", "Developer"];

export default function ToolsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: site.url },
          { name: "Tools", url: `${site.url}/tools` },
        ]}
      />
      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="max-w-2xl">
          <p className="eyebrow">Free tools</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Free tools for developers and online businesses</h1>
          <p className="mt-3 text-[var(--color-text-muted)]">
            Small tools for the jobs that come up when building backends and taking payments online in Bangladesh.
            Each one runs entirely in your browser: no sign-up, no tracking of what you enter, and nothing you type is
            sent to a server.
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mt-14">
            <h2 className="font-[family-name:var(--font-technical)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
              {category}
            </h2>
            <ul className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {tools
                .filter((t) => t.category === category)
                .map((tool) => (
                  <li key={tool.slug} className="flex">
                    <Link
                      href={`/tools/${tool.slug}`}
                      className="surface-panel group flex w-full flex-col rounded-xl p-6 transition-colors hover:border-[var(--color-accent)]"
                    >
                      <h3 className="font-semibold group-hover:text-[var(--color-accent)]">{tool.name}</h3>
                      <p className="mt-2 flex-1 text-sm text-[var(--color-text-muted)]">{tool.summary}</p>
                      <span className="mt-4 text-sm font-medium text-[var(--color-accent)]">
                        Open tool <span className="inline-block transition-transform group-hover:translate-x-1">&rarr;</span>
                      </span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
