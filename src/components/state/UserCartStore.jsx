import React from 'react'
import { create } from "zustand";


export const useCartStore = create((set , get) =>({
items:[] , 

addItem: (product) => {
  const items = get().items;
  const exists = items.find((i)=> i.id === product.id);
  
  if(exists) {
    set({
      // update array using map
      items: items.map((i)=>
      i.id === product.id ? { ...i , qty: i.qty + 1} : i
      )
    })
  } else {
    // new product add in the cart
    set({ items: [...items , { ...product , qty:1 } ]})
  }
} , 

// REMOVE ITEMS
removeItem : (id) => {
  set({ items: get().items.filter((i)=> i.id !== id)})
} , 

// Update Qty
updateQty : (id , qty) => {
  set({ items : get().items.map((i)=> i.id === id ? {...i , qty: Math.max(1 , qty)} : i)})
} , 

clearCart : ()=> set({items : []})

})
)  

 