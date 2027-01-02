import React from 'react'
import {Container, Logo, LogoutBtn} from '../index'
import {Link} from 'react-router-dom'
import {useSelector} from 'react-redux'
import {useNavigate} from 'react-router-dom'

function Header() {
  const authStatus = useSelector((state) => state.auth.status)
  const navigate = useNavigate()

  const navItems = [
    {
      name: 'Home',
      slug: "/",
      active: true
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus
    }
  ]

  return (
    <header className='py-5 shadow-sm bg-slate-100 border-b-1 border-slate-300'>
      <Container>
        <nav className='flex justify-between items-center gap-4'>
          <div>
            <Link to='/'>
              <Logo width='70px' />
            </Link>
          </div>

          <ul
          className='flex gap-4 items-center'
          >
            {navItems.map((item) => 
              item.active ? (
                <li key={item.name}>
                  <button
                  onClick = {() => navigate(item.slug)}
                  className={`text-sm font-medium inline-block px-4 py-2 transition-colors duration-200 cursor-pointer rounded-lg 
                  ${item.slug === "/signup" || item.slug === "/add-post" ? "bg-indigo-500 text-white hover:bg-indigo-700" : "text-slate-700 hover:bg-indigo-50 hover:text-indigo-600" }`}
                  >{item.name}</button>
                </li>
              ) : null
            )}
            {authStatus && (
              <li>
                <LogoutBtn /> 
              </li>
            )}

          </ul>

        </nav>
      </Container>
    </header>
  )
}

export default Header