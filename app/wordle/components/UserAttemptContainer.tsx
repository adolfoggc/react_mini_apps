import { UserAttemptContainerProps } from "../interfaces"
import CharContainer from "./CharContainer"

export default function UserAttemptContainer({userGuesses, secretWord, containerId}: UserAttemptContainerProps) {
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
          <CharContainer status={status} key={i} char={containerWord[i]} />
        ))
      }
    </div>
  )
}
