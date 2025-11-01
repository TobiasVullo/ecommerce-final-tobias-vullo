import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { collection, getDocs, query, where } from 'firebase/firestore'
import { db } from '../services/firebase.js'
import Loader from '../components/Loader.jsx'
import EmptyState from '../components/EmptyState.jsx'
import ItemList from './ItemList.jsx'

export default function ItemListContainer({ greeting }){
  const { cid } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const ref = collection(db, 'products');
        const q = cid ? query(ref, where('category', '==', cid)) : ref;
        const snap = await getDocs(q);
        const list = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setProducts(list);
      } catch (e){
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, [cid]);

  if (loading) return <Loader/>;
  if (!products.length) return <EmptyState title="Sin productos" subtitle="Prueba con otra categoría"/>;

  return (
    <section>
      {greeting && <h2>{greeting}</h2>}
      <ItemList products={products} />
    </section>
  );
}
