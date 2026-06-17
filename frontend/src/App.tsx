import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
}

function App() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    axios.get<Product[]>('/api/products')
      .then(response => setProducts(response.data))
      .catch(console.error);
  }, []);

  return (
    <div className="app-shell">
      <header>
        <h1>Enku Agromart</h1>
        <p>Modern Java + React marketplace starter.</p>
      </header>

      <main>
        <section className="product-grid">
          {products.map(product => (
            <article key={product.id} className="product-card">
              <h2>{product.name}</h2>
              <p>{product.category}</p>
              <strong>${product.price.toFixed(2)}</strong>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
