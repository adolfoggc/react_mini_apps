import CharContainer from "./CharContainer"
import InputContainer from "./InputContainer"
import UserAttemptContainer from "./UserAttemptContainer"
import { GameScreenProps } from "@/types/wordle"

export default function GameScreen({input, 
  setInput, 
  numberOfGuesses, 
  userGuesses, 
  secretWord, 
  checkNewGuessHandler, 
  usedChars}: GameScreenProps) 
  {
    return (
      <>
        <h1 className="text-center text-4xl text-white">Guess The Secret Word</h1>
        <h2 className="text-center text-xl text-white">{`Chances left: ${6 - numberOfGuesses}`}</h2>
        <InputContainer input={input} setInput={setInput} checkNewGuessHandler={checkNewGuessHandler}/>
        {
          Array.from({length: 6}, (_, i) => (
            <UserAttemptContainer userGuesses={userGuesses} secretWord={secretWord} containerId={i} key={i}/>
          ))
        }
        <div className="justify-center text-3xl font-bold flex mt-5">
          {
            usedChars.map (char => 
              <CharContainer key={char} char={char} status="bg-gray-900" />
            )
          }
        </div>
      </>
  )
}
