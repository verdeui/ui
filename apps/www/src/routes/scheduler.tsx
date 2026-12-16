import { createFileRoute } from '@tanstack/react-router'

import { ProductPage } from '@/components/home/product-page'
import SchedulerTimelineDemo from '@/registry/free/examples/scheduler-timeline-demo'

const code = `import { useScheduler } from '@/hooks/use-scheduler'
import { SchedulerTimeline } from '@/components/scheduler-timeline'

const scheduler = useScheduler({
  resources,
  defaultEvents: events,
  defaultView: 'week',
  timeZone: 'Europe/London',
})

<SchedulerTimeline
  resources={scheduler.resources}
  events={scheduler.events}
  range={scheduler.range}
  timeZone={scheduler.timeZone}
  conflictIds={scheduler.conflictIds}
/>

// scheduler.next() / previous() / today()
// scheduler.moveEvent(id, { start })   // moves the whole series
// scheduler.events                 // repeats already expanded`

export const Route = createFileRoute('/scheduler')({
  component: SchedulerPage,
  head: () => ({ meta: [{ title: 'Resource Scheduler | Verde UI' }] }),
})

function SchedulerPage() {
  return (
    <ProductPage
      product="Resource Scheduler"
      headline="Schedules for people, rooms and equipment."
      description="A timeline that shows who is busy and when, with repeating events, clashes and time zones handled. The timeline is free. Drag-and-drop, availability and booking are Pro."
      tryLabel="Try the scheduler"
      install="npx shadcn@latest add @verdeui/scheduler-timeline"
      docs="/docs/scheduler"
      demo={{
        title: 'Try the timeline',
        description:
          'Move between days and weeks, with shifts, repeats and clashes. Browse each resource, jump back to today, and see overlapping bookings before they become a problem.',
        children: <SchedulerTimelineDemo />,
      }}
      code={{
        title: 'One hook, any view.',
        description:
          'The engine does the date maths and the clash checks. The hook keeps the view state, and the timeline draws it.',
        language: 'tsx',
        source: code,
      }}
      points={[
        {
          title: 'Time zones and daylight saving.',
          body: 'Built on Intl, so a booking shows the right hour in every zone and across DST changes.',
        },
        {
          title: 'Repeats, without the busywork.',
          body: 'Daily, weekly by weekday, monthly, until a date or a count, with exceptions.',
        },
        {
          title: 'No date library.',
          body: 'Nothing extra to install or upgrade: the code is plain TypeScript in your repo.',
        },
      ]}
      free="The scheduler engine, the useScheduler hook and the timeline view: days, weeks, lanes, clashes and working hours."
      pro="Drag to move and resize on the board, availability and time off, a booking flow, plus roster, room and clinic templates."
    />
  )
}
