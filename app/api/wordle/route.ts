import { getSecretWord } from "@/services/wordle-services"

export async function GET() {
  const secretWord = await getSecretWord()

  return Response.json(secretWord)
}
