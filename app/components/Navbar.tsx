import Link from 'next/link'

export default function Navbar({about_href, todo_href}: NavbarProps) {
  return (
    <nav className="text-center text-white">
      <ul className='flex flex-row justify-center'>
        <NavItem text="About" href={about_href}/>
        <NavItem text="To Do" href={todo_href}/>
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

interface NavbarProps {
  about_href: string 
  todo_href: string
}
