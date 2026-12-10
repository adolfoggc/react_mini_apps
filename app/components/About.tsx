"use client"

import InformativePage from "@/app/components/InformativePage"
import { usePathname } from "next/navigation"

export default function About({topics, app_name}: AboutProps) {
  const title = `About the ${app_name} Development`
  const subtitle = "Here I'll list all new and improved knowledge that was necessary that I want to highlight to build this micro app:"
  const pathname = usePathname().split("/about")
  const link_href = pathname[0]
  
  return (
    <>
      <InformativePage topics={topics} link_href={link_href} app_name={app_name} title={title} subtitle={subtitle}/>
    </>
  )
}

export interface AboutProps {
  topics: Topic[]
  app_name: string
}

interface Topic {
  id: number
  text: string
}
