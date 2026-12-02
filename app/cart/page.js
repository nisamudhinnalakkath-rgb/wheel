"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SiteFrame } from "../components";

export default function CartPage() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const load = () => {
      try { setItems(JSON.parse(localStorage.getItem("kronos-cart") || "[]")); }
      catch { setItems([]); }
    };
    load();
    window.addEventListener("kronos-cart", load);
    return () => window.removeEventListener("kronos-cart", load);
  }, []);

  function removeItem(id) {
    const next = items.filter((item) => item.id !== id);
    localStorage.setItem("kronos-cart", JSON.stringify(next));
    setItems(next);
    window.dispatchEvent(new Event("kronos-cart"));
  }

  const total = items.reduce((sum, item) => sum + item.priceInr * 4 * item.sets, 0);
  return <SiteFrame><main className="cart-page"><span className="eyebrow">YOUR BUILD</span><h1>SHOPPING <em>CART.</em></h1>
    {!items.length ? <section className="cart-empty"><h2>Your build is empty.</h2><p>Add a wheel set from the collection to see it here.</p><Link className="primary-button" href="/wheels">EXPLORE WHEELS <span>↗</span></Link></section> : <section className="cart-content">
      <div className="cart-items">{items.map((item) => <article className="cart-row" key={item.id}><img src={item.imageUrl} alt={item.name}/><div className="cart-row-details"><span className="eyebrow">{item.code}</span><h2>{item.name}</h2><p>Set of 4 · {item.size} · {item.finish}</p><button onClick={() => removeItem(item.id)}>REMOVE</button></div><b>₹{(item.priceInr * 4 * item.sets).toLocaleString("en-IN")}</b></article>)}</div>
      <aside className="cart-summary"><span className="eyebrow">ORDER SUMMARY</span><div><span>{items.reduce((sum, item) => sum + item.sets, 0)} set(s) · 4 wheels per set</span><b>₹{total.toLocaleString("en-IN")}</b></div><small>Shipping and final fitment confirmation are arranged before purchase.</small><Link className="primary-button" href="/contact">CONTACT US TO ORDER <span>↗</span></Link></aside>
    </section>}
  </main></SiteFrame>;
}
