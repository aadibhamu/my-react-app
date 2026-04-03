import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./cartslice";

function Home() {
  const [products, setProducts] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("http://127.0.0.1:5000/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <div>
      <h2>Products</h2>

      {products.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>

          <button onClick={() => dispatch(addToCart(item))}>
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;