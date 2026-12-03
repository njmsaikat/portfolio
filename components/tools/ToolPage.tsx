import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { BreadcrumbJsonLd, FaqJsonLd, SoftwareApplicationJsonLd } from "@/components/JsonLd";
import { servicePages } from "@/data/services";
import { site } from "@/data/site";
import { findTool, tools, type ToolSlug } from "@/data/tools";
import { getPost } from "@/lib/posts";

// Each tool has its own route folder (app/tools/<slug>/) rather than one [slug]
// route, so each page's client bundle holds only its own tool.
export function toolMetadata(slug: ToolSlug): Metadata {
  const tool = findTool(slug);
  if (!tool) return {};
  return {
    title: { absolute: tool.metaTitle },
    description: tool.metaDescription,
    alternates: { canonical: `/tools/${slug}` },
    openGraph: {
      title: tool.metaTitle,
      description: tool.metaDescription,
      url: `${site.url}/tools/${slug}`,
    },
  };
}

export async function ToolPage({ slug, children }: { slug: ToolSlug; children: ReactNode }) {
  const tool = findTool(slug);
  if (!tool) notFound();
  const posts = await Promise.all((tool.relatedPosts ?? []).map(getPost));
  const service = servicePages.find((s) => s.page.slug === tool.relatedService);
  const others = tools.filter((t) => t.slug !== tool.slug);
  const url = `${site.url}/tools/${slug}`;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: site.url },
          { name: "Tools", url: `${site.url}/tools` },
          { name: tool.name, url },
        ]}
      />
      <SoftwareApplicationJsonLd
        name={tool.headline}
        description={tool.metaDescription}
        url={url}
        pageUrl={url}
        operatingSystem="Any (web browser)"
        applicationCategory={tool.applicationCategory}
      />
      <FaqJsonLd faqs={tool.faqs} />

      <section className="mx-auto max-w-4xl px-6 pb-12 pt-24 sm:pt-28">
        <nav aria-label="Breadcrumb" className="text-sm text-[var(--color-text-muted)]">
          <Link href="/tools" className="hover:text-[var(--color-accent)]">
            Tools
          </Link>{" "}
          / <span className="text-[var(--color-text)]">{tool.name}</span>
        </nav>
        <h1 className="mt-6 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">{tool.headline}</h1>
        <p className="mt-4 max-w-2xl text-lg text-[var(--color-text-muted)]">{tool.intro}</p>
        <div className="mt-8">
          {children}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-12 [&>*]:max-w-3xl">
        {tool.sections.map((s) => (
          <div key={s.heading} className="mt-10 first:mt-0">
            <h2 className="text-2xl font-semibold tracking-tight">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p.slice(0, 40)} className="mt-4 leading-relaxed text-[var(--color-text-muted)]">
                {p}
              </p>
            ))}
          </div>
        ))}

        <h2 className="mt-14 text-2xl font-semibold tracking-tight">Common questions</h2>
        <dl className="mt-6 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {tool.faqs.map((faq) => (
            <div key={faq.question} className="py-5">
              <dt className="font-semibold">{faq.question}</dt>
              <dd className="mt-2 text-[var(--color-text-muted)]">{faq.answer}</dd>
            </div>
          ))}
        </dl>

        {(posts.length > 0 || service) && (
          <div className="mt-14">
            <h2 className="text-2xl font-semibold tracking-tight">Go further</h2>
            <ul className="mt-6 space-y-3">
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="surface-panel group block rounded-xl p-5 transition-colors hover:border-[var(--color-accent)]"
                  >
                    <span className="text-[var(--color-text-muted)]">Guide: </span>
                    <span className="font-medium group-hover:text-[var(--color-accent)]">{post.title}</span>
                  </Link>
                </li>
              ))}
              {service && (
                <li>
                  <Link
                    href={`/services/${service.page.slug}`}
                    className="surface-panel group block rounded-xl p-5 transition-colors hover:border-[var(--color-accent)]"
                  >
                    <span className="text-[var(--color-text-muted)]">Hire me: </span>
                    <span className="font-medium group-hover:text-[var(--color-accent)]">{service.page.headline}</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}

        <p className="mt-14 font-[family-name:var(--font-technical)] text-xs uppercase tracking-wide text-[var(--color-text-muted)]">
          More free tools
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {others.map((t) => (
            <li key={t.slug}>
              <Link href={`/tools/${t.slug}`} className="text-sm font-medium text-[var(--color-accent)] hover:underline">
                {t.name} &rarr;
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
