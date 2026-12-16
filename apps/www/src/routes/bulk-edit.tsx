import { createFileRoute } from '@tanstack/react-router'

import { ProductPage } from '@/components/home/product-page'
import UseBulkEditDemo from '@/registry/free/examples/use-bulk-edit-demo'

const code = `import { useBulkEdit } from '@/hooks/use-bulk-edit'

const bulk = useBulkEdit({
  rows: invoices,
  getRowId: (row) => row.id,
  onRowsChange: setInvoices,
  validate: (row) => (row.total < 0 ? 'Total cannot be negative' : undefined),
})

bulk.toggle(id)          // or bulk.selectAll() / bulk.clear()
bulk.apply({ type: 'set', field: 'status', value: 'paid' }, 'Mark as paid')
bulk.undo()

// Types: set, clear, replace, add, multiply, prefix, suffix, case, custom
// bulk.preview(op)  // what would change, before it does`

export const Route = createFileRoute('/bulk-edit')({
  component: BulkEditPage,
  head: () => ({ meta: [{ title: 'Bulk Edit | Verde UI' }] }),
})

function BulkEditPage() {
  return (
    <ProductPage
      product="Bulk Edit"
      headline="Change hundreds of rows in one go."
      description="Select records, change one field across all of them, check the result and undo it if it is wrong. Selection and the undo history are free. The edit panel and the audit log are Pro."
      tryLabel="Try bulk edit"
      install="npx shadcn@latest add @verdeui/bulk-selection-bar"
      docs="/docs/hooks/use-bulk-edit"
      demo={{
        title: 'Try a bulk change',
        description: 'Select tasks, mark them done or add a point, then undo the change.',
        children: <UseBulkEditDemo />,
      }}
      code={{
        title: 'A change you can take back.',
        description:
          'Each change is a batch, so the history knows exactly what it wrote and can undo it without touching newer edits.',
        language: 'tsx',
        source: code,
      }}
      points={[
        {
          title: 'Typed changes.',
          body: 'Set a value, clear it, replace text, add or multiply numbers, change case, or write your own.',
        },
        {
          title: 'Checked before it lands.',
          body: 'Your own validator runs on the result, and bad rows are reported, not written.',
        },
        {
          title: 'Undo that holds.',
          body: 'Rollback is conflict-safe: a row changed by someone else keeps the newer value.',
        },
      ]}
      free="The useBulkEdit hook with typed operations, preview, apply and undo history, and the selection bar."
      pro="The bulk edit panel with a field picker and preview, the change history with an audit log export, and a data-ops template."
    />
  )
}
