import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

// traduce algunos codigos de error de firebase para mostrarlos al usuario
function mensajeError(codigo) {
  switch (codigo) {
    case 'auth/invalid-email':
      return 'El correo no es válido'
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Correo o contraseña incorrectos'
    case 'auth/email-already-in-use':
      return 'Ese correo ya está registrado'
    case 'auth/weak-password':
      return 'La contraseña debe tener al menos 6 caracteres'
    case 'auth/missing-password':
      return 'Debes ingresar una contraseña'
    case 'auth/operation-not-allowed':
      return 'El registro con correo no está habilitado en Firebase'
    case 'auth/too-many-requests':
      return 'Demasiados intentos, espera un momento'
    default:
      return `Ocurrió un error, intenta nuevamente (${codigo})`
  }
}

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [registro, setRegistro] = useState(false) // false = login, true = crear cuenta
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    try {
      if (registro) {
        await createUserWithEmailAndPassword(auth, email, password)
      } else {
        await signInWithEmailAndPassword(auth, email, password)
      }
      navigate('/perfil')
    } catch (err) {
      console.error(err)
      setError(mensajeError(err.code))
    }
  }

  return (
    <div className="row justify-content-center">
      <div className="col-md-6 col-lg-4">
        <div className="card shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-center mb-4">{registro ? 'Crear cuenta' : 'Iniciar sesión'}</h2>

            {error && <div className="alert alert-danger py-2">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Correo</label>
                <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="mb-3">
                <label className="form-label">Contraseña</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <button type="submit" className="btn btn-primary w-100">
                {registro ? 'Registrarme' : 'Entrar'}
              </button>
            </form>

            <button className="btn btn-link w-100 mt-2" onClick={() => setRegistro(!registro)}>
              {registro ? '¿Ya tienes cuenta? Inicia sesión' : '¿No tienes cuenta? Regístrate'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
