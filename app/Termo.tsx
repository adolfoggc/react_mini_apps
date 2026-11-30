import { useEffect, useState } from 'react'

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

function InputContainer({ input, setInput, checkNewGuessHandler }: inputProps) {
  return (
    <div className="w-full flex flex-row justify-center text-xl">
      <input className='bg-gray-700 m-1 text-sky-100 rounded-md' 
        value={input} 
        onChange={
          (event) => {
           if(event.target.value.length <= 5){
              setInput(event.target.value.toUpperCase())
           }
          }
      }/>
      <button onClick={() => (checkNewGuessHandler(input))} className="m-1 rounded-md bg-green-500 p-2">Guess!</button>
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
          <div className={`${status} text-sky-100 h-13 w-13 text-center p-2 m-2`} key={i}>{containerWord[i]}</div>
        ))
      }
    </div>
  )
}

function RestartButton({restart, text}: RestartButtonProps) {
  return (
    <button onClick={restart} className="">{text}</button>
  )
}

function VictoryScreen({numberOfGuesses, restart}: VictoryScreenProps) {
  return(
    <>
      <p>
        Congratulations!!!
      </p>
      <p>
        {`Number of guesses: ${numberOfGuesses}`}
      </p>
      <RestartButton text="New Game!" restart={restart} />
    </>
  )
}

function GameOverScreen({secretWord, restart}: GameOverScreenProps) {
  return (
    <>
      <p>Game Over!!!</p>
      <p>{`The secret word was ${secretWord}!`}</p>
      <RestartButton text="Try Again!" restart={restart} />
    </>
  )
}

function GameScreen({input, setInput, numberOfGuesses, userGuesses, secretWord, checkNewGuessHandler}: GameScreenProps) {
  return (
    <>
      <h1 className="text-center text-4xl">Guess The Secret Word</h1>
      <h2 className="text-center text-xl">{`Chances left: ${6 - numberOfGuesses}`}</h2>
      <br></br>
      <InputContainer input={input} setInput={setInput} checkNewGuessHandler={checkNewGuessHandler}/>
      <br></br>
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

  function restart() {
    setNumberOfGuesses(0)
    setUserGuesses([])
    selectNewWord()
    setGameStatus(GameStatuses.InGame)
  }

  function selectScreen(gameStatus: number){
    if(gameStatus == GameStatuses.InGame){
      return <GameScreen 
        input={input} 
        setInput={setInput}
        numberOfGuesses={numberOfGuesses}
        userGuesses={userGuesses}
        secretWord={secretWord}
        checkNewGuessHandler={checkNewGuessHandler}
      />
    } else if (gameStatus == GameStatuses.Won){
      return <VictoryScreen numberOfGuesses={numberOfGuesses} restart={restart}/>
    } else {
      return <GameOverScreen secretWord={secretWord} restart={restart}/>
    }
  }

  //just in first rendering
  useEffect(() => {
    selectNewWord()
  }, [])


  return (
    <>
      <div className="w-full text-center">
        {
          selectScreen(gameStatus)
        }
      </div>
      <div className="w-full text-center">
        <VictoryScreen numberOfGuesses={numberOfGuesses} restart={restart}/>
      </div>
      <div className="w-full text-center">
        <GameOverScreen secretWord={secretWord} restart={restart}/>
      </div>
      <div>
        <GameScreen 
          input={input} 
          setInput={setInput}
          numberOfGuesses={numberOfGuesses}
          userGuesses={userGuesses}
          secretWord={secretWord}
          checkNewGuessHandler={checkNewGuessHandler}
        />
      </div>
    </>
  )
}

interface inputProps {
  input: string,
  setInput: React.Dispatch<React.SetStateAction<string>>,
  checkNewGuessHandler: (newGuess: string) => void
}

interface UserAttemptContainerProps {
  userGuesses: string[],
  secretWord: string, 
  containerId: number
}

interface VictoryScreenProps {
  numberOfGuesses: number
  restart: () => void
}

interface GameOverScreenProps {
  secretWord: string
  restart: () => void
}

interface RestartButtonProps {
  restart: () => void
  text: string
}

interface GameScreenProps {
  input: string
  setInput: React.Dispatch<React.SetStateAction<string>>
  numberOfGuesses: number
  userGuesses: string[] | []
  secretWord: string
  checkNewGuessHandler: (newGuess: string) => void
}

enum GameStatuses {
  'InGame' = 0, 
  'Won' = 1, 
  'Lost' = -1
}
