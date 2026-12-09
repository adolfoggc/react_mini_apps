import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="text-center text-white">
      <ul className='flex'>
        <NavItem text="About" href="/about"/>
        <NavItem text="To Do" href="/todo"/>
      </ul>
    </nav>
  )
}

function NavItem({text, href}: NavItemProps){
  return (
    <li className="mx-2 bg-white p-2 rounded-xl text-indigo-950 semibold">
      <Link href={href}>
        {text}
      </Link>
    </li>
  )
}

interface NavItemProps {
  text: string
  href: string
}
