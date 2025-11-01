import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../services/firebase.js'
import Loader from '../components/Loader.jsx'
import ItemDetail from './ItemDetail.jsx'

export default function ItemDetailContainer(){
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const ref = doc(db, 'products', id);
        const snap = await getDoc(ref);
        setProduct(snap.exists() ? { id: snap.id, ...snap.data() } : null);
      } catch (e){
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loader />;
  if (!product) return <p>Producto no encontrado</p>;
  return <ItemDetail product={product}/>;
}
