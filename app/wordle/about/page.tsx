import About from "@/app/components/About"

export default function Home(){
  const topics = [
    {id: 1, text: "Server Rendering and the use of functions to pass info from services/wordle to the wordle app"},
    {id: 2, text: "Hooks (useEffect, useState)"},
    {id: 3, text: "Use of Random generation and await io()"}
  ]

  const link_href="/wordle", link_text="Wordle"

  return(
    <About app_name={'Wordle'} topics={topics} link_href={link_href} link_text={link_text}/>
  )
}
