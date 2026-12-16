'use client'

import Link from 'fumadocs-core/link'
import type * as PageTree from 'fumadocs-core/page-tree'
import { useTreeContext } from 'fumadocs-ui/contexts/tree'
import * as React from 'react'

interface Section {
  name: React.ReactNode
  key: string
  pages: PageTree.Item[]
}

function orderSections(sections: Section[]) {
  return [...sections].sort((a, b) => {
    const aIsComponents = a.pages.some((page) => page.url === '/docs/components/activity-log')
    const bIsComponents = b.pages.some((page) => page.url === '/docs/components/activity-log')
    if (aIsComponents) return -1
    if (bIsComponents) return 1
    return 0
  })
}

function isListedPage(page: PageTree.Item) {
  return (
    page.url !== '/docs/components' &&
    !page.url.startsWith('/docs/templates/') &&
    !page.url.startsWith('/docs/hooks/')
  )
}

/**
 * Every page in a named sidebar section, grouped under the same headings as
 * content/docs/meta.json. Read from the page tree, so the index always matches the sidebar.
 */
export function ComponentIndex() {
  const { full } = useTreeContext()

  const sections: Section[] = []
  let current: Section | undefined
  const addPages = (nodes: PageTree.Node[]) => {
    for (const node of nodes) {
      if (node.type === 'separator') {
        current = { name: node.name, key: node.$id ?? String(node.name), pages: [] }
        sections.push(current)
      } else if (node.type === 'page' && isListedPage(node) && current) {
        current.pages.push(node)
      } else if (node.type === 'folder') {
        const index = node.index
        if (index && isListedPage(index) && current) {
          current.pages.push(index)
        }
        addPages(node.children)
      }
    }
  }

  addPages(full.children)
  const visibleSections = orderSections(sections.filter((section) => section.pages.length > 0))

  return (
    <div className="not-prose flex flex-col gap-10">
      {visibleSections.map((section) => {
        const headingId = `component-index-${String(section.key).replace(/\W+/g, '-')}`
        return (
          <section key={section.key} aria-labelledby={headingId}>
            <h2 id={headingId} className="mb-4 text-lg font-semibold tracking-tight">
              {section.name}
            </h2>
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {section.pages.map((page) => (
                <li key={page.url}>
                  <Link
                    href={page.url}
                    className="text-fd-foreground hover:text-fd-primary font-medium underline-offset-4 hover:underline"
                  >
                    {page.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
