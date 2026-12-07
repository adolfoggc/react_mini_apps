"use client"

import Link from 'next/link'

export default function Home() {
  
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between p-7 bg-white dark:bg-black sm:items-start">
        <h1>Micro apps</h1>
        <nav>
          <Link href="/wordle">Game Wordle</Link>
        </nav>
      </main>
    </div>
  );
}
