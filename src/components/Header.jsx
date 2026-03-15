import { useContext } from "react";
import { NavLink } from "react-router";
import { AuthContext } from "../context/AuthContext";

export default function Header() {
  const { isLoggedIn, login, logout } = useContext(AuthContext);
  return (
    <div>

      <h1>Suspense</h1>
      <button onClick={login}>{isLoggedIn ? 'Logout' : 'Login'}</button>

      <nav>
        <NavLink to={'/products'}>ProductList</NavLink>
      </nav>
    </div>
  )
}
