import LinkBackTo from "./LinkButton"

export default function About({topics, link_text, link_href, app_name}: AboutProps) {
  return (
    <div className="text-center p-4">
      <h1 className="text-4xl m-4">About the {app_name} Development</h1>
      <p className="text-xl m-4">Here I'll list all new and improved knowledge that was necessary that I want to highlight to build this micro app:</p>
      <div className="flex flex-row">
        <div className="basis-1/3"></div>
        <div className="basis-1/3">
          <ul className="text-lg list-disc text-left">
            {
              topics.map((topic) => 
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
