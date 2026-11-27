import { useEffect, useState } from 'react'

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

function InputContainer({userGuesses, setUserGuesses, attempt, setAttempt}: inputProps) {
  const[input, setInput] = useState('')
  function updateGuess() {
    setAttempt(attempt + 1)
    setUserGuesses([...userGuesses, input])
    setInput('')
  }

  return (
    <div className="flex flex-row">
      <input className='bg-gray-700 m-1 text-sky-100' 
        value={input} 
        onChange={
          (event) => {
           if(input.length < 5){
             setInput(event.target.value.toUpperCase())
           }
          }
      }/>
      <button onClick={updateGuess} className="m-1">Guess!</button>
    </div>
  )
}

function UserAttemptContainer({userGuesses, currentWord, containerNumber}: UserAttemptContainerProps) {
  let myWord = ""
  const rightPosition = 'bg-green-500'
  const wrongPosition = 'bg-amber-500'
  const wrongChar = 'bg-gray-500'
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
      if(myWord[index] == currentWord[index]){
        attemptStatus.push(rightPosition)
      } else if(currentWord.includes(myWord[index])){
        attemptStatus.push(wrongPosition)
      } else {
        attemptStatus.push(wrongChar)
      }
    }
  }

  return (
    <div className="flex flex-row">
      {
        attemptStatus.map((status, i) => (
          <div className={`${status} text-sky-100 h-10 w-10 text-center p-2 m-1 ${i}`} key={i}>{myWord[i]}</div>
        ))
      }
    </div>
  )
}

export default function Termo() {
  const [currentWord, setCurrentWord] = useState('XXXXX')
  const words = ['SENSE', 'GENES', 'LOYAL', 'GRAND', 'SPOON', 'FORCE', 'FISTS', 'SWAMP', 'FOXES', 'VOICE',
    'QUEST', 'CHESS', 'FLASK', 'REACT', 'TAXES', 'VALID', 'JUICE'
  ]
  const [numberOfAttempts, setNumberOfAttempts] = useState(0)
  const [userGuesses, setUserGuesses] = useState<string[]>([])

  //just in first rendering
  useEffect(() => {
    const index = Math.floor(Math.random() * words.length)
    setCurrentWord(words[index])
  }, [])
  
  return (
    <>
      <h1>Secret Word</h1>
      <h2>Chances left: {6 - numberOfAttempts}</h2>
      <div className="grid grid-flow-col grid-rows-3 gap-4">
        <InputContainer userGuesses={userGuesses} setUserGuesses={setUserGuesses} attempt={numberOfAttempts} setAttempt={setNumberOfAttempts}  />
      </div>
      <div>
        {
          Array.from({length: 6}, (_, i) => (
            <UserAttemptContainer userGuesses={userGuesses} currentWord={currentWord} containerNumber={i} key={i}/>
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
  currentWord: string, 
  containerNumber: number
}