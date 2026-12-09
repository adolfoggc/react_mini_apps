import Termo from './components/Termo'
import Navbar from '../components/Navbar';
import { Suspense } from 'react'

export default function Home() {
  
  return (
    <div className="flex flex-col flex-1 bg-indigo-950 font-sans w-full justify-between">
      <main className="grid grid-flow-row justify-items-center p-7 bg-indigo-950">
        <Navbar todo_href='/wordle/todo' about_href='/wordle/about'/>
        <Suspense>
          <Termo />
        </Suspense>
      </main>
    </div>
  )
}
