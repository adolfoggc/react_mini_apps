import { UserAttemptContainerProps } from "../interfaces"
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
          <div className={`${status} text-sky-100 h-13 w-13 text-center p-2 m-2 rounded-md`} key={i}>{containerWord[i]}</div>
        ))
      }
    </div>
  )
}
