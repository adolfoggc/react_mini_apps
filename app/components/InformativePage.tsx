import LinkBackTo from "./LinkButton"

export default function InformativePage({topics, link_text, link_href, title, subtitle}: InformativePageProps) {
  return (
    <div className="text-center p-4 bg-indigo-950 text-white min-h-screen content-center">
      <h1 className="text-4xl m-4">{title}</h1>
      <p className="text-xl m-4">{subtitle}</p>
      <div className="flex flex-row">
        <div className="basis-1/3"></div>
        <div className="basis-1/3">
          <ul className="text-lg list-disc text-left">
            {
              topics.map((topic: Topic) => 
                <li key={topic.id}>
                  {topic.text}
                </li>    
              )
            }
          </ul>
        </div>
        <div className="basis-1/3"></div>
      </div>
      <LinkBackTo link_href={link_href} link_text={link_text} />
    </div>
  )
}

export interface InformativePageProps {
  topics: Topic[]
  link_text: string
  link_href: string
  title: string
  subtitle: string
}

interface Topic {
  id: number
  text: string
}
