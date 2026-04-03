import { create } from "zustand";

const useStore = create((set) => ({
  cart: [],

  addToCart: (task) =>
    set((state) => ({
      cart: [...state.cart, task]
    }))
}));

export default useStore;