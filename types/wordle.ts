export interface inputProps {
  input: string,
  setInput: React.Dispatch<React.SetStateAction<string>>,
  checkNewGuessHandler: checkNewGuessHandlerType
}

export interface UserAttemptContainerProps {
  userGuesses: string[],
  secretWord: string, 
  containerId: number
}

export interface VictoryScreenProps {
  numberOfGuesses: number
  restartHandler: restartHandlerType
}

export interface GameOverScreenProps {
  secretWord: string
  restartHandler: restartHandlerType
}

export interface RestartButtonProps {
  restartHandler: restartHandlerType
  text: string
}

export interface GameScreenProps {
  input: string
  setInput: React.Dispatch<React.SetStateAction<string>>
  numberOfGuesses: number
  userGuesses: string[] | []
  secretWord: string
  checkNewGuessHandler: checkNewGuessHandlerType
  usedChars: string[]
}

export interface SecretWordType {
  word: string
}

type checkNewGuessHandlerType = (newGuess: string) => void

type restartHandlerType = () => void
