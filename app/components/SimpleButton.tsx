export default function SimpleButton({text, onClickHandler}: SimpleButtonProps) {
  return (
    <button onClick={onClickHandler} className="bg-green-500 text-white font-strong">
      {text}
    </button>
  )
}

interface SimpleButtonProps {
  text: string
  onClickHandler?: () => void
}
