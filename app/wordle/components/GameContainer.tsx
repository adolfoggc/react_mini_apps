"use client"

import { useState } from 'react'
import GameScreen from "./GameScreen"
import VictoryScreen from "./VictoryScreen"
import GameOverScreen from "./GameOverScreen"
import { useRouter } from 'next/navigation'

export default function GameContainer({secretWord}: GameContainerProps) {
  const [numberOfGuesses, setNumberOfGuesses] = useState(0)
  const [input, setInput] = useState('')
  const [userGuesses, setUserGuesses] = useState<string[]>([])
  const [gameStatus, setGameStatus] = useState<GameStatuses>(GameStatuses.InGame)
  const [usedChars, setUsedChars] = useState<string[]>([])
  const router = useRouter()

  function increseGuessesCountHandler() {
    setNumberOfGuesses(numberOfGuesses + 1)
  }

  function newCharsArray(newWord: string){
    let newChars = new Set()
    for(let i = 0; i < newWord.length; i++){
      if(!usedChars.includes(newWord[i])){
        newChars.add(newWord[i])
      }
    }

    return Array.from(newChars)
  }

  function updateGuessesHandler(newGuess: string) {
    const newChars = newCharsArray(newGuess)
    setUsedChars([...usedChars, newChars].flat())
    setUserGuesses([...userGuesses, newGuess])
  }

  function checkNewGuessHandler(newGuess: string) {
    if(userGuesses[5] == undefined) {
      updateGuessesHandler(newGuess)
      increseGuessesCountHandler()
      setInput('')
    }

    if(input == secretWord){
      setGameStatus(GameStatuses.Won)
    } else if (numberOfGuesses == 5) {
      setGameStatus(GameStatuses.Lost)
    }
  }

  function restartHandler() {
    setNumberOfGuesses(0)
    setUserGuesses([])
    setGameStatus(GameStatuses.InGame)
    router.refresh()
    console.log("reset...?")
  }

  const defaultScreenStyle = "w-full text-center p-3"

  function selectScreen(gameStatus: number){
    if(gameStatus == GameStatuses.InGame){
      return (
        <div className={`${defaultScreenStyle} bg-indigo-950`}>
          <GameScreen 
          input={input} 
          setInput={setInput}
          numberOfGuesses={numberOfGuesses}
          userGuesses={userGuesses}
          secretWord={secretWord}
          checkNewGuessHandler={checkNewGuessHandler}
          usedChars={usedChars}
        />
        </div>
      ) 
    } else if (gameStatus == GameStatuses.Won){
      return (
        <div className={`${defaultScreenStyle} bg-green-500 text-white p-3 m-2`}>
          <VictoryScreen numberOfGuesses={numberOfGuesses} restartHandler={restartHandler}/>
        </div>
      )
    } else {
      return (
        <div className={`${defaultScreenStyle} bg-red-500 text-white p-3 m-2`}>
          <GameOverScreen secretWord={secretWord} restartHandler={restartHandler}/>
        </div>
      )
    }
  }

  return (
    <>
      {
        selectScreen(gameStatus)
      }
    </>
  )
}

enum GameStatuses {
  'InGame' = 0, 
  'Won' = 1, 
  'Lost' = -1
}

interface GameContainerProps {
  secretWord: string
}
