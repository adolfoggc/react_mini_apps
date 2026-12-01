import { SecretWordType } from "@/types/wordle"

const words = ['SENSE', 'GENES', 'LOYAL', 'GRAND', 'SPOON', 'FORCE', 'FISTS', 'SWAMP', 'FOXES', 'VOICE',
  'QUEST', 'CHESS', 'FLASK', 'REACT', 'TAXES', 'VALID', 'JUICE'
]

export async function getSecretWord(): Promise<SecretWordType> {
  const index = Math.floor(Math.random() * words.length)
  const secretWord = { word: words[index] }
  return secretWord
}
