import GameContainer from "./GameContainer"
import { getSecretWord } from "@/services/wordle-services"

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

export default async function Termo() {
  const wordObject = await getSecretWord()

  return (
    <GameContainer secretWord={wordObject["word"]} />
  )
}
