import { useDispatch } from "react-redux";
import { addItem, fetchCart } from "./cartSlice";

function Product() {
  const dispatch = useDispatch();

  const products = [
    { name: "Shoes", price: 1000, qty: 1 },
    { name: "T-Shirt", price: 500, qty: 1 },
  ];

  const handleAdd = async (p) => {
    await dispatch(addItem(p));
    dispatch(fetchCart());
  };

  return (
    <div>
      <h2>Products</h2>

      {products.map((p, i) => (
        <div key={i}>
          {p.name} - ₹{p.price}
          <button onClick={() => handleAdd(p)}>Add</button>
        </div>
      ))}
    </div>
  );
}

export default Product;