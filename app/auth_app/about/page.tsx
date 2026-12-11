import About from "@/app/components/About"

export default function Home(){
  const topics = [
    {id: 1, text: "Hooks (usePathaname)"},
    {id: 2, text: "Children component and type" }
  ]

  return(
    <About app_name={'Auth App'} topics={topics} />
  )
}
