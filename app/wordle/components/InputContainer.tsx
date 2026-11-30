import { inputProps } from "../interfaces"
import { useRef } from 'react'

export default function InputContainer({ input, setInput, checkNewGuessHandler }: inputProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  return (
    <div className="w-full flex flex-row justify-center text-xl m-4">
      <input className='bg-gray-700 m-1 text-white rounded-md' 
        ref={inputRef}
        value={input} 
        onChange={
          (event) => {
           if(event.target.value.length <= 5){
              setInput(event.target.value.toUpperCase())
           }
          }
      }/>
      <button onClick={() => {
        checkNewGuessHandler(input)
        inputRef.current?.focus()
      }} className="m-1 rounded-md bg-green-500 p-2 text-white">Guess!</button>
    </div>
  )
}
