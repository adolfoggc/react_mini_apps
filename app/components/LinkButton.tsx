import Link from 'next/link'

export default function LinkBackTo({link_text, link_href}: LinkBackToProps) {
  return (
    <div className="m-8">
      <Link href={link_href} className="p-4 bg-green-500 rounded-lg text-white font-semibold">{`Back to ${link_text}`}</Link>
    </div>
  )
}

interface LinkBackToProps {
  link_text: string 
  link_href: string
}
