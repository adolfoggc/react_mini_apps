import About from "@/app/components/About"

export default function Home(){
  const topics = [
    {id: 1, text: "Hooks (usePathaname)"},
  ]

  return(
    <About app_name={'Auth App'} topics={topics} />
  )
}
