import { NavLink } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from '../firebase'

function Navbar({ usuario }) {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary mb-4">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          TecnoShop
        </NavLink>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
          aria-controls="menu"
          aria-expanded="false"
          aria-label="Abrir menú"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
                Productos
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link" to="/contacto">
                Contacto
              </NavLink>
            </li>
            {usuario && (
              <li className="nav-item">
                <NavLink className="nav-link" to="/perfil">
                  Mi perfil
                </NavLink>
              </li>
            )}
          </ul>

          {usuario ? (
            <button className="btn btn-outline-light btn-sm" onClick={() => signOut(auth)}>
              Cerrar sesión
            </button>
          ) : (
            <NavLink className="btn btn-light btn-sm" to="/login">
              Iniciar sesión
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
