import Termo from './components/Termo'
import Navbar from '../components/Navbar';
import { Suspense } from 'react'

export default function Home() {
  
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-indigo-950 font-sans">
      <main className="flex flex-1 w-full flex-col items-center justify-between p-7 bg-indigo-950">
        <Navbar />
        <Suspense>
          <Termo />
        </Suspense>
      </main>
    </div>
  );
}
