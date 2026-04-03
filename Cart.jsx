import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCart, deleteItem, updateQty } from "./cartSlice";

function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart?.items || []);

  useEffect(() => {
    dispatch(fetchCart());
  }, []);

  const handleDelete = async (id) => {
    await dispatch(deleteItem(id));
    dispatch(fetchCart());
  };

  const changeQty = async (item, val) => {
    const newQty = item.qty + val;
    if (newQty < 1) return;

    await dispatch(updateQty({ id: item._id, qty: newQty }));
    dispatch(fetchCart());
  };

  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);

  return (
    <div>
      <h2>Cart</h2>

      {items.length === 0 ? (
        <p>No items</p>
      ) : (
        items.map((item) => (
          <div key={item._id}>
            {item.name} - ₹{item.price} x {item.qty}

            <button onClick={() => changeQty(item, 1)}>+</button>
            <button onClick={() => changeQty(item, -1)}>-</button>

            <button onClick={() => handleDelete(item._id)}>Delete</button>
          </div>
        ))
      )}

      <h3>Total: ₹{total}</h3>
    </div>
  );
}

export default Cart;