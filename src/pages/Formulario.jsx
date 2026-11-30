import { Component } from 'react'
import SimpleReactValidator from 'simple-react-validator'
import 'simple-react-validator/dist/locale/es'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'

const estadoInicial = {
  nombre: '',
  email: '',
  telefono: '',
  asunto: '',
  mensaje: '',
}

// Formulario de contacto. Valida con simple-react-validator y guarda en Firestore
class Formulario extends Component {
  constructor(props) {
    super(props)
    this.state = { ...estadoInicial, enviando: false, exito: false, error: '' }

    // mensajes en español y con clase de bootstrap
    this.validator = new SimpleReactValidator({
      locale: 'es',
      className: 'text-danger small',
    })
  }

  // un solo metodo para todos los inputs, usando el name del input
  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value, exito: false })
  }

  handleSubmit = async (e) => {
    e.preventDefault()

    if (!this.validator.allValid()) {
      // mostrar los errores
      this.validator.showMessages()
      this.forceUpdate()
      return
    }

    this.setState({ enviando: true, error: '' })

    try {
      const { nombre, email, telefono, asunto, mensaje } = this.state
      // guardamos en la coleccion "contactos"
      await addDoc(collection(db, 'contactos'), {
        nombre,
        email,
        telefono,
        asunto,
        mensaje,
        fecha: serverTimestamp(),
      })

      this.validator.hideMessages()
      this.setState({ ...estadoInicial, enviando: false, exito: true })
    } catch (err) {
      console.error(err)
      this.setState({ enviando: false, error: 'No se pudo enviar el formulario, intenta de nuevo.' })
    }
  }

  render() {
    const { nombre, email, telefono, asunto, mensaje, enviando, exito, error } = this.state

    return (
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-sm">
            <div className="card-body">
              <h2 className="card-title mb-4">Contacto</h2>

              {exito && <div className="alert alert-success">¡Mensaje enviado! Te responderemos pronto.</div>}
              {error && <div className="alert alert-danger">{error}</div>}

              <form onSubmit={this.handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label">Nombre</label>
                  <input type="text" name="nombre" className="form-control" value={nombre} onChange={this.handleChange} />
                  {this.validator.message('nombre', nombre, 'required|alpha_space|min:3')}
                </div>

                <div className="mb-3">
                  <label className="form-label">Correo</label>
                  <input type="email" name="email" className="form-control" value={email} onChange={this.handleChange} />
                  {this.validator.message('correo', email, 'required|email')}
                </div>

                <div className="mb-3">
                  <label className="form-label">Teléfono</label>
                  <input type="tel" name="telefono" className="form-control" placeholder="912345678" value={telefono} onChange={this.handleChange} />
                  {this.validator.message('teléfono', telefono, 'required|numeric|size:9')}
                </div>

                <div className="mb-3">
                  <label className="form-label">Asunto</label>
                  <select name="asunto" className="form-select" value={asunto} onChange={this.handleChange}>
                    <option value="">-- Selecciona --</option>
                    <option value="consulta">Consulta</option>
                    <option value="reclamo">Reclamo</option>
                    <option value="sugerencia">Sugerencia</option>
                  </select>
                  {this.validator.message('asunto', asunto, 'required')}
                </div>

                <div className="mb-3">
                  <label className="form-label">Mensaje</label>
                  <textarea name="mensaje" rows="4" className="form-control" value={mensaje} onChange={this.handleChange} />
                  {this.validator.message('mensaje', mensaje, 'required|min:10|max:500')}
                </div>

                <button type="submit" className="btn btn-primary w-100" disabled={enviando}>
                  {enviando ? 'Enviando...' : 'Enviar'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default Formulario
