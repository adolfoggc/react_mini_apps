"use client"
import { usePathname } from "next/navigation"
import Todo from "@/app/components/Todo"

export default function Home(){
  const topics = [
    {id: 1, text: "No itens yet"}
  ]

  const pathname = usePathname().split("/todo")
  const link_href = pathname[0]

  return(
    <Todo app_name={'Auth App'} topics={topics} />
  )
}
