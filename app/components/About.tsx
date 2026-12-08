import InformativePage from "@/app/components/InformativePage"

export default function About({topics, link_text, link_href, app_name}: AboutProps) {
  const title = `About the ${app_name} Development`
  const subtitle = "Here I'll list all new and improved knowledge that was necessary that I want to highlight to build this micro app:"
  return (
    <>
      <InformativePage topics={topics} link_href={link_href} link_text={link_text} title={title} subtitle={subtitle}/>
    </>
  )
}

export interface AboutProps {
  topics: Topic[]
  link_text: string
  link_href: string
  app_name: string
}

interface Topic {
  id: number
  text: string
}
