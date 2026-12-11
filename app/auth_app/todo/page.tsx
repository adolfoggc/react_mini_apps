import Todo from "@/app/components/Todo"

export default function Home(){
  const topics = [
    {id: 1, text: "No itens yet"}
  ]

  return(
    <Todo app_name={'Auth App'} topics={topics} />
  )
}
