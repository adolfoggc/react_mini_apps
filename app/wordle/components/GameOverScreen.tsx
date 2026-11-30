import { GameOverScreenProps } from "../interfaces"
import RestartButton from "./RestartButton"

export default function GameOverScreen({secretWord, restartHandler}: GameOverScreenProps) {
  return (
    <>
      <p className="text-xl font-semibold">Game Over!!!</p>
      <p>{`The secret word was ${secretWord}!`}</p>
      <RestartButton text="Try Again!" restartHandler={restartHandler} />
    </>
  )
}
