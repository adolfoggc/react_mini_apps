import { useEffect, useState } from 'react'

//TERMO is a portuguese version of Wordle. So this is a game where you need to guess a word with 5 letters

function InputContainer({userGuesses, setUserGuesses, attempt, setAttempt}: inputProps) {
  const[input, setInput] = useState('')
  function updateGuess() {
    setAttempt(attempt + 1)
    setUserGuesses([...userGuesses, input])
  }

  return (
    <div className="flex flex-row">
      <input className='bg-gray-700 m-1 text-sky-100' 
        value={input} 
        onChange={
          (event) => setInput(event.target.value)
      }/>
      <button onClick={updateGuess} className="m-1">Guess!</button>
    </div>
  )
}

function UserAttempt({letter, status}: any ) {
  return (
    <div className={`${status} text-sky-100 p-2 m-1`}>{letter}</div>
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
  const words = ['CASAS', 'CASCO', 'PENTE', 'GENTE', 'MENTE', 'SENTE', 'BASCO', 'GASTO']
  //const [guess, setGuess] = useState()
  const [attempt, setAttempt] = useState(0)
  const [userGuesses, setUserGuesses] = useState<string[]>([])

  //just in first rendering
  useEffect(() => {
    let index = Math.floor(Math.random() * words.length)
    setCurrentWord(words[index])
  }, [])
  
  return (
    <>
      <h1>Palavra Secreta</h1>
      <h2>{currentWord}</h2>
      <h2>Tentativa {attempt + 1}</h2>
      <div className="grid grid-flow-col grid-rows-3 gap-4">
        <InputContainer userGuesses={userGuesses} setUserGuesses={setUserGuesses} attempt={attempt} setAttempt={setAttempt}  />
      </div>
      <div className="">
        <UserAttemptContainer userGuesses={userGuesses} currentWord={currentWord} containerNumber={0}/>
        <UserAttemptContainer userGuesses={userGuesses} currentWord={currentWord} containerNumber={1}/>
        <UserAttemptContainer userGuesses={userGuesses} currentWord={currentWord} containerNumber={2}/>
        <UserAttemptContainer userGuesses={userGuesses} currentWord={currentWord} containerNumber={3}/>
        <UserAttemptContainer userGuesses={userGuesses} currentWord={currentWord} containerNumber={4}/>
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