import { useState } from "react"
import { Menu, SquareX } from "lucide-react"
import Link from "./Link"

const navItems = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Pricing",
    path: "/pricing",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
]

const NavBar = () => {
  const [close, setClose] = useState(true)
  const links = () => navItems.map(route => <Link key={route.id} route={route}></Link>)
  return (
    <nav className="flex justify-between p-8">
      <div className="flex gap-10">
        <div className="block md:hidden overflow-y-hidden ">
          {close ? (
            <div>
              <Menu className="block" onClick={() => setClose(!close)} />
              <ul className="absolute -top-100 left-6.5 bg-teal-500 outline-teal-500 border-2 outline-2 rounded-r-lg rounded-b-lg py-2">
                {links()}
              </ul>
            </div>
          ) : (
            <div className="relative flex gap-5">
              <SquareX className="block" onClick={() => setClose(!close)} />
              <ul className="block absolute top-3 left-6.5 z-10 bg-teal-500 outline-teal-500 border-2 outline-2 rounded-r-lg rounded-b-lg py-2">
                {links()}
              </ul>
            </div>
          )}
          {/* rather than setClose(true/false), I used setClose(!close), so it changes state on every reaction */}
        </div>
        <h3>My Navbar</h3>
      </div>

      {/*Let's meet the dynamic way of creating a navbar */}
      <ul className="hidden md:flex md:justify-around">{links()}</ul>
      {/* <ul className="flex justify-around">
            {
                navItems.map(route => <li id={route.id} className="mr-10"><a href={route.path}>{route.name}</a></li>)
            }
        </ul> */}
      {/*
        Old and static way
        <ul className="flex justify-around">
                <li className="mr-10"><a href="/">Home</a></li>
                <li className="mr-10"><a href="/about">About</a></li>
                <li className="mr-10"><a href="/Blog">Blog</a></li>
        </ul> 
     */}
      <button>Sign In</button>
    </nav>
  )
}

export default NavBar
