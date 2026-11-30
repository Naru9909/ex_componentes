import { Link } from 'react-router-dom'
import { formatoPrecio } from '../utils'

// Componente hijo (funcional).
// Recibe el producto por props y avisa al padre con la funcion onAgregar
function Producto({ producto, onAgregar }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={producto.imagen} className="card-img-top" alt={producto.nombre} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="card-text fw-bold text-primary">{formatoPrecio(producto.precio)}</p>
        <div className="mt-auto d-flex gap-2">
          {/* comunicacion hijo -> padre: llamamos al callback que nos paso el padre */}
          <button className="btn btn-success btn-sm" onClick={() => onAgregar(producto)}>
            Agregar al carrito
          </button>
          {/* ruta con parametro */}
          <Link to={`/producto/${producto.id}`} className="btn btn-outline-secondary btn-sm">
            Ver detalle
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Producto
