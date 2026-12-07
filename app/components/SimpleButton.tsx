import { Ref } from "react"

export default function SimpleButton({text, onClickHandler, ref}: SimpleButtonProps) {
  return (
    <button onClick={onClickHandler} className="m-1 rounded-md bg-green-500 p-2 text-white" ref={ref}>
      {text}
    </button>
  )
}

interface SimpleButtonProps {
  text: string
  ref?: Ref<HTMLButtonElement> | undefined
  onClickHandler?: () => void
}
