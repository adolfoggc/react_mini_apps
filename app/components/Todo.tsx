import InformativePage from "@/app/components/InformativePage"

export default function Todo({topics, link_text, link_href, app_name}: TodoProps) {
  const title = `What's missing in ${app_name}?`
  const subtitle = `Here is what I think that still missing in ${app_name}`
  return (
    <InformativePage topics={topics} link_href={link_href} link_text={link_text} title={title} subtitle={subtitle}/>
  )
}

export interface TodoProps {
  topics: Topic[]
  link_text: string
  link_href: string
  app_name: string
}

interface Topic {
  id: number
  text: string
}
