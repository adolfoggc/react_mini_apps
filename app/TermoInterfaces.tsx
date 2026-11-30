export interface inputProps {
  input: string,
  setInput: React.Dispatch<React.SetStateAction<string>>,
  checkNewGuessHandler: (newGuess: string) => void
}

export interface UserAttemptContainerProps {
  userGuesses: string[],
  secretWord: string, 
  containerId: number
}

export interface VictoryScreenProps {
  numberOfGuesses: number
  restart: () => void
}

export interface GameOverScreenProps {
  secretWord: string
  restart: () => void
}

export interface RestartButtonProps {
  restart: () => void
  text: string
}

export interface GameScreenProps {
  input: string
  setInput: React.Dispatch<React.SetStateAction<string>>
  numberOfGuesses: number
  userGuesses: string[] | []
  secretWord: string
  checkNewGuessHandler: (newGuess: string) => void
}
