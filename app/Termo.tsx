import { useEffect, useState } from 'react'

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

function InputContainer({userGuesses, setUserGuesses, attempt, setAttempt}: inputProps) {
  const[input, setInput] = useState('')
  function updateGuess() {
    if(userGuesses[5] == undefined) {
      setAttempt(attempt + 1)
      setUserGuesses([...userGuesses, input])
      setInput('')
    }
    if(input == )
  }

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
      <button onClick={updateGuess} className="m-1 rounded-md bg-green-500 p-2">Guess!</button>
    </div>
  )
}

function UserAttemptContainer({userGuesses, secretWord, containerNumber}: UserAttemptContainerProps) {
  let myWord = ""
  const rightPosition = 'bg-green-500'
  const wrongPosition = 'bg-amber-500'
  const wrongChar = 'bg-gray-700'
  let attemptStatus = []
  let index = 0

  if( userGuesses.length <= containerNumber) {
    myWord = '     '
    attemptStatus = [
      wrongChar,
      wrongChar,
      wrongChar,
      wrongChar,
      wrongChar
    ]
  } else {
    myWord = userGuesses[containerNumber]

    for(;index<5; index++) {
      if(myWord[index] == secretWord[index]){
        attemptStatus.push(rightPosition)
      } else if(secretWord.includes(myWord[index])){
        attemptStatus.push(wrongPosition)
      } else {
        attemptStatus.push(wrongChar)
      }
    }
  }

  return (
    <div className="flex flex-row justify-center text-3xl font-bold ">
      {
        attemptStatus.map((status, i) => (
          <div className={`${status} text-sky-100 h-13 w-13 text-center p-2 m-2`} key={i}>{myWord[i]}</div>
        ))
      }
    </div>
  )
}

export default function Termo() {
  const [secretWord, setSecretWord] = useState('XXXXX')
  const words = ['SENSE', 'GENES', 'LOYAL', 'GRAND', 'SPOON', 'FORCE', 'FISTS', 'SWAMP', 'FOXES', 'VOICE',
    'QUEST', 'CHESS', 'FLASK', 'REACT', 'TAXES', 'VALID', 'JUICE'
  ]
  const [numberOfAttempts, setNumberOfAttempts] = useState(0)
  const [userGuesses, setUserGuesses] = useState<string[]>([])

  //just in first rendering
  useEffect(() => {
    const index = Math.floor(Math.random() * words.length)
    setSecretWord(words[index])
  }, [])
  
  return (
    <>
      <h1 className="text-center text-4xl w-full">Guess The Secret Word</h1>
      <h2 className="text-center w-full text-xl">{`Chances left: ${6 - numberOfAttempts}`}</h2>
      <div className="w-full">
        <br></br>
        <InputContainer userGuesses={userGuesses} setUserGuesses={setUserGuesses} attempt={numberOfAttempts} setAttempt={setNumberOfAttempts}  />
        <br></br>
        {
          Array.from({length: 6}, (_, i) => (
            <UserAttemptContainer userGuesses={userGuesses} secretWord={secretWord} containerNumber={i} key={i}/>
          ))
        }
      </div>
    </>
  )
}

interface inputProps {
  userGuesses: string[], 
  setUserGuesses: React.Dispatch<React.SetStateAction<string[]>>,
  attempt: number,
  setAttempt: React.Dispatch<React.SetStateAction<number>>
}

interface UserAttemptContainerProps {
  userGuesses: string[],
  secretWord: string, 
  containerNumber: number
}
