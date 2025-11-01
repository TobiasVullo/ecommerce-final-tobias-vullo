import { useState } from 'react'
import { money } from '../utils/currency.js'
import ItemCount from './ItemCount.jsx'
import { useCart } from '../context/CartContext.jsx'

export default function ItemDetail({ product }){
  const { addItem } = useCart();
  const [added, setAdded] = useState(0);

  const onAdd = (qty) => {
    setAdded(qty);
    addItem(product, qty);
  }

  return (
    <article className="card" style={{maxWidth:820, margin:'12px auto'}}>
      <img src={product.image} alt={product.title} />
      <h2>{product.title}</h2>
      <p className="small">{product.description}</p>
      <div className="row"><span className="price">{money(product.price)}</span><span>Stock: {product.stock}</span></div>
      <div className="hr" />
      {added === 0 ? (
        <ItemCount stock={product.stock} initial={product.stock>0?1:0} onAdd={onAdd} />
      ) : (
        <p className="center">✅ Agregado {added} al carrito. Podés seguir navegando o ir al carrito.</p>
      )}
    </article>
  );
}
