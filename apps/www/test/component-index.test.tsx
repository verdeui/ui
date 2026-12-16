import { cleanup, render, screen, within } from '@testing-library/react'
import { FrameworkProvider } from 'fumadocs-core/framework'
import type * as PageTree from 'fumadocs-core/page-tree'
import { TreeContextProvider } from 'fumadocs-ui/contexts/tree'
import { afterEach, describe, expect, it } from 'vitest'

import { ComponentIndex } from '@/components/component-index'

afterEach(cleanup)

const page = (name: string, url: string): PageTree.Item => ({ type: 'page', name, url })

const tree: PageTree.Root = {
  name: 'Docs',
  children: [
    page('Introduction', '/docs'),
    page('All components', '/docs/components'),
    { type: 'separator', name: 'CSV Importer' },
    page('Column mapper', '/docs/components/importer-column-mapper'),
    page('Fix-errors grid (Pro)', '/docs/components/importer-fix-grid'),
    page('Import wizard', '/docs/blocks/importer-wizard'),
    page('CRM contacts import', '/docs/templates/crm-import'),
    { type: 'separator', name: <span>Components</span> },
    page('Activity log', '/docs/components/activity-log'),
    page('Copy button', '/docs/components/copy-button'),
    page('JSON viewer', '/docs/components/json-viewer'),
    { type: 'separator', name: 'Hooks' },
    page('use bulk edit', '/docs/hooks/use-bulk-edit'),
    { type: 'separator', name: 'Blocks (Pro)' },
    {
      type: 'folder',
      name: 'More blocks',
      children: [page('Records table', '/docs/blocks/records-table')],
    },
  ],
}

function renderIndex() {
  return render(
    <FrameworkProvider
      usePathname={() => '/docs/components'}
      useParams={() => ({})}
      useRouter={() => ({ push: () => {}, refresh: () => {} })}
    >
      <TreeContextProvider tree={tree}>
        <ComponentIndex />
      </TreeContextProvider>
    </FrameworkProvider>,
  )
}

describe('ComponentIndex', () => {
  it('groups every sidebar page under its sidebar section', () => {
    renderIndex()
    expect(
      screen
        .getAllByRole('region')
        .map((section) => within(section).getByRole('heading').textContent),
    ).toEqual(['Components', 'CSV Importer', 'Blocks (Pro)'])

    const general = screen.getByRole('region', { name: 'Components' })
    expect(
      within(general)
        .getAllByRole('link')
        .map((a) => a.textContent),
    ).toEqual(['Activity log', 'Copy button', 'JSON viewer'])
    expect(within(general).getByRole('link', { name: 'JSON viewer' }).getAttribute('href')).toBe(
      '/docs/components/json-viewer',
    )
    expect(
      within(screen.getByRole('region', { name: 'CSV Importer' })).getAllByRole('link'),
    ).toHaveLength(3)
    expect(screen.queryByRole('link', { name: 'CRM contacts import' })).toBeNull()
    expect(
      within(screen.getByRole('region', { name: 'Blocks (Pro)' })).getByRole('link', {
        name: 'Records table',
      }),
    ).toBeTruthy()
  })

  it('leaves out the overview, template, hook, and unsectioned pages', () => {
    renderIndex()
    expect(screen.queryByRole('region', { name: 'Hooks' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'use bulk edit' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'Components' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'Introduction' })).toBeNull()
  })
})
