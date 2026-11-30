import { Component } from 'react'
import Producto from './Producto'
import Carrito from './Carrito'
import productos from '../data/productos'

class ListaProductos extends Component {
  constructor(props) {
    super(props)
    this.state = {
      carrito: [],
    }
  }

  componentDidMount() {
    const guardado = localStorage.getItem('carrito')
    if (guardado) {
      this.setState({ carrito: JSON.parse(guardado) })
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.carrito !== this.state.carrito) {
      localStorage.setItem('carrito', JSON.stringify(this.state.carrito))
    }
  }

  agregarProducto = (producto) => {
    const existe = this.state.carrito.find((item) => item.id === producto.id)

    if (existe) {
      const nuevoCarrito = this.state.carrito.map((item) =>
        item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
      )
      this.setState({ carrito: nuevoCarrito })
    } else {
      this.setState({ carrito: [...this.state.carrito, { ...producto, cantidad: 1 }] })
    }
  }

  quitarProducto = (id) => {
    this.setState({ carrito: this.state.carrito.filter((item) => item.id !== id) })
  }

  vaciarCarrito = () => {
    this.setState({ carrito: [] })
  }

  render() {
    return (
      <div className="row">
        <div className="col-lg-9">
          <h2 className="mb-3">Productos</h2>
          <div className="row g-3">
            {productos.map((p) => (
              <div key={p.id} className="col-sm-6 col-md-4">
                <Producto producto={p} onAgregar={this.agregarProducto} />
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-3 mt-4 mt-lg-0">
          <Carrito
            items={this.state.carrito}
            onQuitar={this.quitarProducto}
            onVaciar={this.vaciarCarrito}
          />
        </div>
      </div>
    )
  }
}

export default ListaProductos
