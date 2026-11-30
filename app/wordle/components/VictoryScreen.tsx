import { VictoryScreenProps } from "../interfaces"
import RestartButton from "./RestartButton"

export default function VictoryScreen({numberOfGuesses, restartHandler}: VictoryScreenProps) {
  return(
    <>
      <p className="text-xl font-semibold">
        Congratulations!
      </p>
      <p>
        {`Number of guesses: ${numberOfGuesses}`}
      </p>
      <RestartButton text="New Game!" restartHandler={restartHandler} />
    </>
  )
}
