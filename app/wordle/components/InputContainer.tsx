import { inputProps } from "../interfaces"
import SimpleButton from "@/app/components/SimpleButton"
import { useRef } from 'react'

export default function InputContainer({ input, setInput, checkNewGuessHandler }: inputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  function onClickHandler() {
    if(input.length == 5) {
      checkNewGuessHandler(input)
      inputRef.current?.focus()
    }
  }

  return (
    <div className="w-full flex flex-row justify-center text-xl m-4">
      <input className='bg-gray-900 m-1 text-white rounded-md px-4' 
        ref={inputRef}
        value={input} 
        onChange={
          (event) => {
           if(event.target.value.length <= 5){
              setInput(event.target.value.toUpperCase())
           }
          }
      }/>
      <SimpleButton text="Guess!" onClickHandler={onClickHandler} />
    </div>
  )
}
