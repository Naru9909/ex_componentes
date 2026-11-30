import { useEffect, useState } from 'react'
import { ref, uploadBytes, getDownloadURL, listAll } from 'firebase/storage'
import { storage } from '../firebase'

// Perfil del usuario: permite subir imagenes a Firebase Storage
function Perfil({ usuario }) {
  const [archivo, setArchivo] = useState(null)
  const [imagenes, setImagenes] = useState([])
  const [subiendo, setSubiendo] = useState(false)
  const [mensaje, setMensaje] = useState('')

  // cada usuario tiene su carpeta en storage
  const carpeta = `usuarios/${usuario.uid}`

  const cargarImagenes = async () => {
    try {
      const resultado = await listAll(ref(storage, carpeta))
      const urls = await Promise.all(resultado.items.map((item) => getDownloadURL(item)))
      setImagenes(urls)
    } catch (err) {
      console.error(err)
    }
  }

  // al entrar a la pagina traemos las imagenes que ya subio
  useEffect(() => {
    cargarImagenes()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [usuario.uid])

  const subirImagen = async (e) => {
    e.preventDefault()
    if (!archivo) {
      setMensaje('Selecciona una imagen primero')
      return
    }
    if (!archivo.type.startsWith('image/')) {
      setMensaje('Solo se permiten imágenes')
      return
    }

    setSubiendo(true)
    setMensaje('')
    try {
      const archivoRef = ref(storage, `${carpeta}/${Date.now()}_${archivo.name}`)
      await uploadBytes(archivoRef, archivo)
      setMensaje('Imagen subida correctamente ✔')
      setArchivo(null)
      e.target.reset()
      cargarImagenes()
    } catch (err) {
      console.error(err)
      setMensaje('Error al subir la imagen')
    }
    setSubiendo(false)
  }

  return (
    <div>
      <h2>Mi perfil</h2>
      <p className="text-muted">Sesión iniciada como <strong>{usuario.email}</strong></p>

      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h5 className="card-title">Subir imagen</h5>
          <form onSubmit={subirImagen} className="d-flex flex-column flex-sm-row gap-2">
            <input type="file" accept="image/*" className="form-control" onChange={(e) => setArchivo(e.target.files[0])} />
            <button type="submit" className="btn btn-primary" disabled={subiendo}>
              {subiendo ? 'Subiendo...' : 'Subir'}
            </button>
          </form>
          {mensaje && <p className="mt-2 mb-0">{mensaje}</p>}
        </div>
      </div>

      <h5>Mis imágenes</h5>
      {imagenes.length === 0 && <p className="text-muted">Todavía no has subido imágenes.</p>}
      <div className="row g-3">
        {imagenes.map((url) => (
          <div key={url} className="col-6 col-md-3">
            <img src={url} alt="imagen subida" className="img-thumbnail" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Perfil
