import { useEffect, useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'

import Navbar from './components/Navbar'
import ListaProductos from './components/ListaProductos'
import DetalleProducto from './pages/DetalleProducto'
import Formulario from './pages/Formulario'
import Login from './pages/Login'
import Perfil from './pages/Perfil'

function App() {
  const [usuario, setUsuario] = useState(null)
  const [cargando, setCargando] = useState(true)

  // escuchamos si el usuario inicia o cierra sesion
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUsuario(user)
      setCargando(false)
    })
    return () => unsubscribe()
  }, [])

  if (cargando) {
    return <div className="text-center mt-5">Cargando...</div>
  }

  return (
    <>
      <Navbar usuario={usuario} />

      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<ListaProductos />} />
          <Route path="/producto/:id" element={<DetalleProducto />} />
          <Route path="/contacto" element={<Formulario />} />
          <Route path="/login" element={usuario ? <Navigate to="/perfil" /> : <Login />} />
          {/* ruta protegida: si no hay sesion lo mandamos al login */}
          <Route path="/perfil" element={usuario ? <Perfil usuario={usuario} /> : <Navigate to="/login" />} />
          <Route path="*" element={<p>Página no encontrada</p>} />
        </Routes>
      </main>

      <footer className="bg-light text-center py-3 border-top">
        <small className="text-muted">TecnoShop © 2026 - Programación de Componentes</small>
      </footer>
    </>
  )
}

export default App
