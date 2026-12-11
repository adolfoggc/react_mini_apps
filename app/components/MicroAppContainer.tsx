"use client"

import Navbar from "./Navbar"
import { usePathname } from "next/navigation"
import { ReactNode } from 'react'

export default function MicroAppContainer({app_name, children}: MicroAppContainerProps) {
  const pathname = usePathname()

  return (
    <>
      <div className="text-center p-4 bg-indigo-950 text-white min-h-screen content-center grid">
        <Navbar about_href={`${pathname}/about`} todo_href={`${pathname}/todo`}/>
        <h1 className="text-4xl m-4">{app_name}</h1>
        { children }
      </div>
    </>
  )
}

interface MicroAppContainerProps {
  app_name: string
  children: ReactNode
}
