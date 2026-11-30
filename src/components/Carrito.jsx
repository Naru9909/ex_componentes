import { formatoPrecio } from '../utils'

// Muestra lo que hay en el carrito. Tambien es hijo de ListaProductos
function Carrito({ items, onQuitar, onVaciar }) {
  const total = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0)

  return (
    <div className="card shadow-sm">
      <div className="card-header bg-dark text-white">
        🛒 Carrito ({items.length})
      </div>

      {items.length === 0 ? (
        <div className="card-body text-muted">El carrito está vacío</div>
      ) : (
        <>
          <ul className="list-group list-group-flush">
            {items.map((item) => (
              <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                <div>
                  <small>{item.nombre}</small>
                  <br />
                  <small className="text-muted">
                    {item.cantidad} x {formatoPrecio(item.precio)}
                  </small>
                </div>
                <button className="btn btn-outline-danger btn-sm" onClick={() => onQuitar(item.id)}>
                  X
                </button>
              </li>
            ))}
          </ul>
          <div className="card-body">
            <p className="fw-bold mb-2">Total: {formatoPrecio(total)}</p>
            <button className="btn btn-danger btn-sm w-100" onClick={onVaciar}>
              Vaciar carrito
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export default Carrito
