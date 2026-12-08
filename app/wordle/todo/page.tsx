import Todo from "@/app/components/Todo"

export default function Home(){
  const topics = [
    {id: 1, text: "Change the color of each char that was already used"},
    {id: 2, text: "Better organization of used chars. Maybe right guesses on right"},
    {id: 3, text: "Make used chars appear one by one after half second or so"},
    {id: 4, text: "Have a list of acceptable words to be considered as guess"}
  ]

  const link_href="/wordle", link_text="Wordle"

  return(
    <Todo app_name={'Wordle'} topics={topics} link_href={link_href} link_text={link_text}/>
  )
}
