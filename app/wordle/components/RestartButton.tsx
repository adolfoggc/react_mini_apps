import { RestartButtonProps } from "../interfaces"

export default function RestartButton({restartHandler, text}: RestartButtonProps) {
  let textColor = "text-green-500"
  if(text != 'New Game!') {
    textColor = "text-red-500"
  }

  return (
    <button onClick={restartHandler} className={`p-2 bg-white ${textColor} mt-4 rounded-md`}>{text}</button>
  )
}
