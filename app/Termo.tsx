import { useEffect, useState, useRef } from 'react'
import { 
  inputProps, 
  UserAttemptContainerProps, 
  RestartButtonProps, 
  VictoryScreenProps,
  GameOverScreenProps, 
  GameScreenProps } from './TermoInterfaces'

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

function InputContainer({ input, setInput, checkNewGuessHandler }: inputProps) {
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

function UserAttemptContainer({userGuesses, secretWord, containerId}: UserAttemptContainerProps) {
  let containerWord = '     '
  const rightPosition = 'bg-green-500'
  const wrongPosition = 'bg-amber-500'
  const wrongChar = 'bg-gray-700'
  let charactheresStatus = []
  let index = 0

  if(userGuesses.length <= containerId) {
    charactheresStatus = [
      wrongChar,
      wrongChar,
      wrongChar,
      wrongChar,
      wrongChar
    ]
  } else {
    containerWord = userGuesses[containerId]

    for(;index<5; index++) {
      if(containerWord[index] == secretWord[index]){
        charactheresStatus.push(rightPosition)
      } else if(secretWord.includes(containerWord[index])){
        charactheresStatus.push(wrongPosition)
      } else {
        charactheresStatus.push(wrongChar)
      }
    }
  }

  return (
    <div className="flex flex-row justify-center text-3xl font-bold ">
      {
        charactheresStatus.map((status, i) => (
          <div className={`${status} text-sky-100 h-13 w-13 text-center p-2 m-2 rounded-md`} key={i}>{containerWord[i]}</div>
        ))
      }
    </div>
  )
}

function RestartButton({restartHandler, text}: RestartButtonProps) {
  let textColor = "text-green-500"
  if(text != 'New Game!') {
    textColor = "text-red-500"
  }

  return (
    <button onClick={restartHandler} className={`p-2 bg-white ${textColor} mt-4 rounded-md`}>{text}</button>
  )
}

function VictoryScreen({numberOfGuesses, restartHandler}: VictoryScreenProps) {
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

function GameOverScreen({secretWord, restartHandler}: GameOverScreenProps) {
  return (
    <>
      <p className="text-xl font-semibold">Game Over!!!</p>
      <p>{`The secret word was ${secretWord}!`}</p>
      <RestartButton text="Try Again!" restartHandler={restartHandler} />
    </>
  )
}

function GameScreen({input, setInput, numberOfGuesses, userGuesses, secretWord, checkNewGuessHandler}: GameScreenProps) {
  return (
    <>
      <h1 className="text-center text-4xl">Guess The Secret Word</h1>
      <h2 className="text-center text-xl">{`Chances left: ${6 - numberOfGuesses}`}</h2>
      <InputContainer input={input} setInput={setInput} checkNewGuessHandler={checkNewGuessHandler}/>
      {
        Array.from({length: 6}, (_, i) => (
          <UserAttemptContainer userGuesses={userGuesses} secretWord={secretWord} containerId={i} key={i}/>
        ))
      }
    </>
  )
}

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
