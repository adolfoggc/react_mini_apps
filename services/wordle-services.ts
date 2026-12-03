import { SecretWordType } from "@/types/wordle"
import { io } from 'next/cache'

const words = ['SENSE', 'GENES', 'LOYAL', 'GRAND', 'SPOON', 'FORCE', 'FISTS', 'SWAMP', 'FOXES', 'VOICE',
  'QUEST', 'CHESS', 'FLASK', 'REACT', 'TAXES', 'VALID', 'JUICE'
]

export async function getSecretWord(): Promise<SecretWordType> {
  const index = await getRandomNumber()
  return { word: words[index] }
}

async function getRandomNumber() {
  await io()
  return Math.floor(Math.random() * words.length)
}
