import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = "http://localhost:5000";

// GET
export const fetchCart = createAsyncThunk("cart/fetch", async () => {
  const res = await axios.get(`${API}/get`);
  return res.data;
});

// ADD
export const addItem = createAsyncThunk("cart/add", async (item) => {
  await axios.post(`${API}/add`, item);
});

// DELETE
export const deleteItem = createAsyncThunk("cart/delete", async (id) => {
  await axios.delete(`${API}/delete/${id}`);
});

// UPDATE
export const updateQty = createAsyncThunk("cart/update", async ({ id, qty }) => {
  await axios.put(`${API}/update/${id}`, { qty });
});

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchCart.fulfilled, (state, action) => {
      state.items = action.payload;
    });
  },
});

export default cartSlice.reducer;