"use client"

import Link from 'next/link'
import Termo from './wordle/components/Termo';

export default function Home() {
  
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between p-7 bg-white dark:bg-black sm:items-start">
        <h1>Simple Games</h1>
        <nav>
          <Link href="/wordle">Wordle</Link>
        </nav>
        <Termo />
      </main>
    </div>
  );
}
