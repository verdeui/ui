import type { ReactNode } from 'react'
import { DynamicCodeBlock } from 'fumadocs-ui/components/dynamic-codeblock'
import Link from 'fumadocs-core/link'
import { HomeLayout } from 'fumadocs-ui/layouts/home'

import { CopyButton } from '@/components/copy-button'
import { SiteFooter, frame, siteLinks } from '@/components/home/site-chrome'
import { Button } from '@/components/ui/button'
import { baseOptions } from '@/lib/layout.shared'

export type ProductPageProps = {
  /** Product name, shown above the headline. */
  product: string
  headline: string
  description: string
  /** Label for the button that scrolls to the live demo. */
  tryLabel: string
  /** The free item to install first, as one CLI line. */
  install: string
  /** The live demo on this page: a free registry item running in the tab. */
  demo: { title: string; description: string; children: ReactNode }
  /** The code that goes with the demo. */
  code: { title: string; description: string; language: string; source: string }
  /** Three short reasons, shown beside the code. */
  points: { title: string; body: string }[]
  /** What the free items cover. */
  free: string
  /** What the Pro items add. */
  pro: string
  /** The docs page for this product. */
  docs: string
}

/**
 * The layout every product page shares: hero with the install command, a live demo, the code
 * that goes with it, what free and Pro cover, and the footer. The CSV Importer page has its own
 * spreadsheet hero instead (see `sheet-hero.tsx`).
 */
export function ProductPage({
  product,
  headline,
  description,
  tryLabel,
  install,
  demo,
  code,
  points,
  free,
  pro,
  docs,
}: ProductPageProps) {
  return (
    <HomeLayout {...baseOptions()} links={siteLinks}>
      <main className="flex flex-1 flex-col">
        <section aria-labelledby="hero-title" className="border-b">
          <div className={`${frame} pt-20 pb-16 sm:pt-28`}>
            <div className="max-w-5xl">
              <p className="text-primary font-mono text-xs font-medium tracking-[0.16em] uppercase">
                {product}
              </p>
              <h1
                id="hero-title"
                className="mt-4 max-w-4xl text-[clamp(2.75rem,7vw,5rem)] leading-[0.95] font-semibold tracking-[-0.035em] text-balance font-stretch-82%"
              >
                {headline}
              </h1>
              <p className="text-muted-foreground mt-6 max-w-xl text-lg leading-relaxed text-pretty">
                {description}
              </p>

              <div className="bg-card mt-8 flex max-w-xl items-stretch overflow-hidden rounded-md border shadow-sm">
                <span className="text-muted-foreground bg-muted/60 hidden items-center border-r px-3 font-mono text-xs sm:flex">
                  $
                </span>
                <code className="flex min-w-0 flex-1 items-center overflow-x-auto px-3 py-2.5 font-mono text-[13px] whitespace-nowrap">
                  {install}
                </code>
                <span className="flex items-center border-l px-1">
                  <CopyButton value={install} label="Copy install command" />
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#demo">{tryLabel}</a>
                </Button>
                <Button asChild size="lg" variant="outline" className="bg-background">
                  <Link href={docs}>Read the docs</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="demo" aria-labelledby="demo-title" className={`${frame} scroll-mt-16 py-20`}>
          <div className="mb-8 max-w-2xl">
            <h2 id="demo-title" className="text-3xl font-semibold tracking-tight font-stretch-88%">
              {demo.title}
            </h2>
            <p className="text-muted-foreground mt-3 text-pretty">{demo.description}</p>
          </div>
          <div className="max-w-5xl">{demo.children}</div>
        </section>

        <section aria-labelledby="code-title" className="bg-muted/40 border-y">
          <div className={`${frame} py-20`}>
            <div className="grid max-w-5xl gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <div className="max-w-md">
                <h2
                  id="code-title"
                  className="text-3xl font-semibold tracking-tight font-stretch-88%"
                >
                  {code.title}
                </h2>
                <p className="text-muted-foreground mt-3 text-pretty">{code.description}</p>
                <ul className="mt-6 space-y-3 text-sm">
                  {points.map((point) => (
                    <li key={point.title}>
                      <span className="font-medium">{point.title}</span>{' '}
                      <span className="text-muted-foreground">{point.body}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 [&_figure]:my-0">
                <DynamicCodeBlock lang={code.language} code={code.source} />
              </div>
            </div>
          </div>
        </section>

        <section aria-labelledby="plans-title" className={`${frame} py-20`}>
          <div className="max-w-5xl">
            <div className="mb-8 max-w-2xl">
              <h2
                id="plans-title"
                className="text-3xl font-semibold tracking-tight font-stretch-88%"
              >
                Free to start, Pro when you need more
              </h2>
              <p className="text-muted-foreground mt-3 text-pretty">
                The core of {product} is open source. Pro adds the blocks that take the longest to
                build yourself, for a one-time price.
              </p>
            </div>
            <dl className="grid gap-6 sm:grid-cols-2">
              <div className="bg-card rounded-lg border p-6">
                <dt className="font-medium">Free</dt>
                <dd className="text-muted-foreground mt-2 text-sm leading-relaxed">{free}</dd>
              </div>
              <div className="bg-card rounded-lg border p-6">
                <dt className="font-medium">Pro</dt>
                <dd className="text-muted-foreground mt-2 text-sm leading-relaxed">{pro}</dd>
              </div>
            </dl>
            <p className="text-muted-foreground mt-6 text-sm">
              Building more than one screen? All Access covers every Verde UI product.{' '}
              <Link href="/pricing" className="text-foreground underline underline-offset-4">
                Compare plans
              </Link>
            </p>
          </div>
        </section>

        <SiteFooter />
      </main>
    </HomeLayout>
  )
}
