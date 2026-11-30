import { useParams, Link } from 'react-router-dom'
import productos from '../data/productos'
import { formatoPrecio } from '../utils'

// Pagina que usa un parametro de la ruta (/producto/:id)
function DetalleProducto() {
  const { id } = useParams()
  const producto = productos.find((p) => p.id === Number(id))

  if (!producto) {
    return (
      <div className="alert alert-warning">
        No encontramos ese producto. <Link to="/">Volver</Link>
      </div>
    )
  }

  return (
    <div className="row">
      <div className="col-md-6">
        <img src={producto.imagen} alt={producto.nombre} className="img-fluid rounded shadow-sm" />
      </div>
      <div className="col-md-6 mt-3 mt-md-0">
        <h2>{producto.nombre}</h2>
        <p className="fs-4 text-primary fw-bold">{formatoPrecio(producto.precio)}</p>
        <p>{producto.descripcion}</p>
        <Link to="/" className="btn btn-secondary">
          ← Volver a productos
        </Link>
      </div>
    </div>
  )
}

export default DetalleProducto
