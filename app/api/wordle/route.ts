export async function GET() {
  const words = ['SENSE', 'GENES', 'LOYAL', 'GRAND', 'SPOON', 'FORCE', 'FISTS', 'SWAMP', 'FOXES', 'VOICE',
    'QUEST', 'CHESS', 'FLASK', 'REACT', 'TAXES', 'VALID', 'JUICE'
  ]
  const index = Math.floor(Math.random() * words.length)
  const secretWord = [ {secretWord: words[index]} ]

  return Response.json(secretWord)
}
