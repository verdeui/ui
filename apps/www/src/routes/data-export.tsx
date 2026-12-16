import { createFileRoute } from '@tanstack/react-router'

import { ProductPage } from '@/components/home/product-page'
import ExportButtonDemo from '@/registry/free/examples/export-button-demo'

const code = `import { useExport } from '@/hooks/use-export'
import { ExportButton } from '@/components/export-button'

const columns = [
  { id: 'name', key: 'name', header: 'Name' },
  { id: 'email', key: 'email', header: 'Email' },
  { id: 'joined', key: 'joined', header: 'Joined' },
]

// One click, or a menu of scopes and formats.
<ExportButton
  fileName="contacts"
  columns={columns}
  formats={['csv', 'excel', 'tsv']}
  scopes={[{ id: 'all', label: 'All contacts', rows: contacts }]}
/>

// Large exports load page by page, with progress and cancel.
const exporter = useExport({ columns, fileName: 'orders' })
await exporter.run(fetchOrders)

// exporter.status  'running' | 'done' | 'cancelled' | 'error'
// exporter.cancel()`

export const Route = createFileRoute('/data-export')({
  component: DataExportPage,
  head: () => ({ meta: [{ title: 'Data Export | Verde UI' }] }),
})

function DataExportPage() {
  return (
    <ProductPage
      product="Data Export"
      headline="Export the rows your users see."
      description="Let people download the rows on screen, in the columns and format they need. CSV, tab-separated and Excel CSV are free. Real .xlsx and PDF files, the full dialog and saved presets are Pro."
      tryLabel="Try data export"
      install="npx shadcn@latest add @verdeui/export-button"
      docs="/docs/export"
      demo={{
        title: 'Try the export button',
        description:
          'Pick a scope (all four contacts, or the two you selected), then a format: CSV, Excel CSV or TSV. Your browser downloads a real file you can open, with dates and accented names kept as they are.',
        children: <ExportButtonDemo />,
      }}
      code={{
        title: 'Your columns, your formats.',
        description:
          'Give the hook your column list once. The button and the hook handle column choice, dates, numbers and file names for you.',
        language: 'tsx',
        source: code,
      }}
      points={[
        {
          title: 'Excel CSV opens correctly.',
          body: 'A byte-order mark and the semicolon delimiter keep accents and decimals right.',
        },
        {
          title: 'Only what the user picked.',
          body: 'All rows, the selection or the current view, with counts in the menu.',
        },
        {
          title: 'Long exports do not block the page.',
          body: 'Rows arrive page by page, with progress and a cancel button.',
        },
      ]}
      free="The CSV engine, the useExport hook and the export button: column choice, scopes, formats and progress."
      pro="Real .xlsx and PDF files, the export dialog with a filter and a preview, saved presets and a reports page template."
    />
  )
}
