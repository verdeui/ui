import { createFileRoute } from '@tanstack/react-router'

import { ProductPage } from '@/components/home/product-page'
import CleanupCoreDemo from '@/registry/free/examples/cleanup-core-demo'

const code = `import { detectKind, normalizeValues } from '@/lib/cleanup'

const kind = detectKind('Mobile', values) // 'phone'
const { results, changed, invalid } = normalizeValues(values, kind, {
  phone: { defaultCountry: 'GB' },
})

// Email typos fixed, phones as E.164, names re-cased, dates as ISO
results[0].value   // '+447400123456'
results[0].changed // true
results[0].valid   // false when the value cannot be read
results[0].reason  // why it was left alone`

export const Route = createFileRoute('/data-cleanup')({
  component: DataCleanupPage,
  head: () => ({ meta: [{ title: 'Data Cleanup | Verde UI' }] }),
})

function DataCleanupPage() {
  return (
    <ProductPage
      product="Data Cleanup"
      headline="Clean messy values before they reach your database."
      description="Repair emails, phone numbers, names and dates in place, and find the records that are really the same. The normalisers are free. The duplicate finder and the normalise panel are Pro."
      tryLabel="Try data cleanup"
      install="npx shadcn@latest add @verdeui/cleanup-core"
      docs="/docs/cleanup"
      demo={{
        title: 'Try the normalisers',
        description:
          'Pick a column of messy values and see each fix, with the reason when a value cannot be read.',
        children: <CleanupCoreDemo />,
      }}
      code={{
        title: 'Every fix says why.',
        description:
          'Each value comes back cleaned, with flags for changed, valid and the reason. Show them, or apply them without asking.',
        language: 'tsx',
        source: code,
      }}
      points={[
        {
          title: 'The kinds people actually paste.',
          body: 'Gmail typos, mobile numbers with spaces, ALL CAPS names, five date formats.',
        },
        {
          title: 'Errors are kept, not hidden.',
          body: 'A value that cannot be read stays as it was, with a reason you can show beside it.',
        },
        {
          title: 'Works without the UI.',
          body: 'The functions are plain TypeScript, so a server task can clean rows before saving them.',
        },
      ]}
      free="The cleanup engine: detect a column's kind and normalise emails, phones, names, dates and whitespace."
      pro="The duplicate finder with merge and dismiss, and the normalise panel that previews and applies fixes across a whole table."
    />
  )
}
