import Link from "next/link";

export default function GameLayout({children}: {children: React.ReactNode}) {
  return <main className="mx-auto max-w-2xl px-6 py-12 sm:py-20">
    <header className="mb-10 flex items-center gap-3 border-b border-zinc-300 pb-5 dark:border-zinc-700">
      <span aria-hidden className="size-5 rotate-12 rounded bg-violet-600 shadow-[4px_4px_0_#22d3ee]" />
      <strong className="text-xl tracking-tight">Solar Rift</strong>
      <span className="ml-auto text-sm">Sami El-Imam</span>
    </header>
    <article className="leading-7 [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:tracking-tight [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_p]:mt-3 [&_a]:underline [&_a]:underline-offset-4">
      {children}
    </article>
    <footer className="mt-12 flex flex-wrap gap-5 border-t border-zinc-300 pt-6 text-sm underline underline-offset-4 dark:border-zinc-700">
      <Link href="/solar-rift/privacy">Privacy policy</Link>
      <Link href="/solar-rift/support">Game support</Link>
      <a href="mailto:hello@debutpage.com">hello@debutpage.com</a>
    </footer>
  </main>;
}
