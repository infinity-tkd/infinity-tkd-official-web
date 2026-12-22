import type { ElementType, ReactNode } from 'react'

/** Parts the Khmer policy pages share (app/km/privacy, terms, safeguarding, anti-doping, equality). */

/** The list of sections beside the text: [id, title], the first being the summary. */
export function PolicySidebar({ sections }: { sections: readonly (readonly [string, string])[] }) {
  return (
    <>
      {sections.map(([id, title]) => (
        <a key={id} href={`#${id}`} className="sidebar-link">
          {title}
        </a>
      ))}
    </>
  )
}

/** The box at the top that says the whole policy in a few sentences. */
export function PolicySummary({ icon: Icon, title, children }: { icon: ElementType; title: string; children: ReactNode }) {
  return (
    <div id="summary" className="mb-8 space-y-4 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center gap-2 text-xs font-bold text-brand-red">
        <Icon className="h-4 w-4" aria-hidden="true" /> {title}
      </div>
      {children}
    </div>
  )
}

/** Short cards inside the summary. */
export function PolicyCards({ cards }: { cards: readonly (readonly [string, string])[] }) {
  return (
    <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
      {cards.map(([title, text]) => (
        <div key={title} className="rounded-xl border border-zinc-200 bg-white p-3.5 text-xs leading-relaxed dark:border-zinc-800 dark:bg-zinc-900">
          <span className="mb-0.5 block font-bold text-zinc-900 dark:text-white">{title}</span>
          <span className="text-zinc-500">{text}</span>
        </div>
      ))}
    </div>
  )
}

/** Both addresses, the email and the phone number, at the end of a policy. */
export function PolicyContact() {
  return (
    <div className="space-y-2 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-xs dark:border-zinc-800 dark:bg-zinc-950">
      <p className="font-bold text-zinc-900 dark:text-white">អុីនហ្វីនីធី តេក្វាន់ដូ</p>
      <p className="text-zinc-500">សាខាគោកឃ្លាង (ទីស្នាក់ការកណ្តាល) &bull; គោកឃ្លាង ខណ្ឌសែនសុខ រាជធានីភ្នំពេញ</p>
      <p className="text-zinc-500">សាខាអូឡាំពិក &bull; ពហុកីឡដ្ឋានជាតិអូឡាំពិក មហាវិថី Charles de Gaulle រាជធានីភ្នំពេញ</p>
      <p className="text-zinc-500">
        អ៊ីមែល៖{' '}
        <a href="mailto:infinity.tkd.kh@gmail.com" className="font-bold text-brand-red hover:underline">
          infinity.tkd.kh@gmail.com
        </a>
      </p>
      <p className="text-zinc-500">
        ទូរស័ព្ទ៖ <a href="tel:012220124">012 220 124</a> (ក្នុងម៉ោងសិក្សា)
      </p>
    </div>
  )
}
