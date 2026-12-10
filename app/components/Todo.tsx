"use client"

import InformativePage from "@/app/components/InformativePage"
import { usePathname } from "next/navigation"

export default function Todo({topics, app_name}: TodoProps) {
  const title = `What's missing in ${app_name}?`
  const subtitle = `Here is what I think that still missing in ${app_name}`
  const pathname = usePathname().split('/todo')
  const link_href = pathname[0]
  return (
    <InformativePage topics={topics} link_href={link_href} app_name={app_name} title={title} subtitle={subtitle}/>
  )
}

export interface TodoProps {
  topics: Topic[]
  app_name: string
}

interface Topic {
  id: number
  text: string
}
