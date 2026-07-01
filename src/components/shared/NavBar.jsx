import { NavLink } from 'react-router-dom'

export default function NavBar() {
  return (
    <nav className="main-nav">
      <span className="brand">📚 Labs Integrados</span>
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/lab2">Lab 2</NavLink>
      <NavLink to="/lab3">Lab 3</NavLink>
      <NavLink to="/lab4">Lab 4</NavLink>
      <NavLink to="/notas">Notas (Lab5)</NavLink>
    </nav>
  )
}