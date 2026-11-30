import { useEffect, useState } from 'react'
import GameScreen from "./GameScreen"
import VictoryScreen from "./VictoryScreen"
import GameOverScreen from "./GameOverScreen"

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

export default function Termo() {
  const [secretWord, setSecretWord] = useState('XXXXX')
  const [numberOfGuesses, setNumberOfGuesses] = useState(0)
  const [input, setInput] = useState('')
  const [userGuesses, setUserGuesses] = useState<string[]>([])
  const [gameStatus, setGameStatus] = useState<GameStatuses>(GameStatuses.InGame)
  const words = ['SENSE', 'GENES', 'LOYAL', 'GRAND', 'SPOON', 'FORCE', 'FISTS', 'SWAMP', 'FOXES', 'VOICE',
    'QUEST', 'CHESS', 'FLASK', 'REACT', 'TAXES', 'VALID', 'JUICE'
  ]

  function increseGuessesCountHandler() {
    setNumberOfGuesses(numberOfGuesses + 1)
  }

  function updateGuessesHandler(newGuess: string) {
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

  function selectNewWord() {
    const index = Math.floor(Math.random() * words.length)
    setSecretWord(words[index])
  }

  function restartHandler() {
    setNumberOfGuesses(0)
    setUserGuesses([])
    selectNewWord()
    setGameStatus(GameStatuses.InGame)
  }

  const defaultScreenStyle = "w-full text-center p-3"

  function selectScreen(gameStatus: number){
    if(gameStatus == GameStatuses.InGame){
      return (
        <div className={`${defaultScreenStyle} bg-white`}>
          <GameScreen 
          input={input} 
          setInput={setInput}
          numberOfGuesses={numberOfGuesses}
          userGuesses={userGuesses}
          secretWord={secretWord}
          checkNewGuessHandler={checkNewGuessHandler}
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

  //just in first rendering
  useEffect(() => {
    selectNewWord()
  }, [])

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
