import {createContext,useContext,useEffect,useMemo,useState} from 'react';
const CartContext=createContext(null);
export function CartProvider({children}){const [cart,setCart]=useState(()=>{try{return JSON.parse(localStorage.getItem('aarohya-cart')||'[]')}catch{return []}});useEffect(()=>localStorage.setItem('aarohya-cart',JSON.stringify(cart)),[cart]);
 const add=(p)=>setCart(c=>{const found=c.find(x=>x.id===p.id);return found?c.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...c,{...p,qty:1}]});
 const change=(id,delta)=>setCart(c=>c.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));const remove=id=>setCart(c=>c.filter(x=>x.id!==id));
 const value=useMemo(()=>({cart,add,change,remove,count:cart.reduce((s,x)=>s+x.qty,0),subtotal:cart.reduce((s,x)=>s+x.qty*x.price,0)}),[cart]);return <CartContext.Provider value={value}>{children}</CartContext.Provider>}
export const useCart=()=>useContext(CartContext);
