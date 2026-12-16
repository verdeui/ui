import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { FrameworkProvider } from 'fumadocs-core/framework'
import { afterEach, describe, expect, it } from 'vitest'

import { products } from '@/components/home/products'
import { ProductsDropdown, ProductsList, siteLinks } from '@/components/home/site-chrome'

afterEach(cleanup)

describe('siteLinks', () => {
  it('opens with Products: a dropdown in the header, a list in the mobile menu', () => {
    expect(siteLinks[0]).toMatchObject({ type: 'custom', on: 'nav' })
    expect(siteLinks[1]).toMatchObject({ type: 'menu', on: 'menu', text: 'Products' })
  })

  it('links components, docs and pricing', () => {
    const urls = siteLinks.flatMap((item) => ('url' in item && item.url ? [item.url] : []))
    expect(urls).toEqual(['/docs/components', '/docs', '/pricing'])
  })
})

describe('ProductsList', () => {
  it('lists every product, each linking to its page', () => {
    render(
      <FrameworkProvider
        usePathname={() => '/'}
        useParams={() => ({})}
        useRouter={() => ({ push: () => {}, refresh: () => {} })}
      >
        <ProductsList />
      </FrameworkProvider>,
    )
    expect(screen.getAllByRole('listitem')).toHaveLength(products.length)
    const links = screen.getAllByRole('link')
    expect(links.map((a) => a.getAttribute('href'))).toEqual(products.map((p) => p.url))
    expect(screen.queryByText('Coming soon')).toBeNull()
  })
})

describe('ProductsDropdown', () => {
  it('opens from the keyboard and offers every product as a link', () => {
    render(
      <FrameworkProvider
        usePathname={() => '/'}
        useParams={() => ({})}
        useRouter={() => ({ push: () => {}, refresh: () => {} })}
      >
        <ul>
          <ProductsDropdown />
        </ul>
      </FrameworkProvider>,
    )
    fireEvent.keyDown(screen.getByRole('button', { name: 'Products' }), { key: 'Enter' })
    const items = screen.getAllByRole('menuitem')
    expect(items).toHaveLength(products.length)
    expect(items.map((item) => item.getAttribute('href'))).toEqual(products.map((p) => p.url))
    expect(items.filter((item) => item.getAttribute('aria-disabled') === 'true')).toHaveLength(0)
  })
})
