import Todo from "@/app/components/Todo"

export default function Home(){
  const topics = [
    {id: 1, text: "Implement backend"}
  ]

  return(
    <Todo app_name={'Auth App'} topics={topics} />
  )
}
