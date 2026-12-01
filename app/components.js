"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { ALLOY_CATALOG } from "../src/data/alloys";

export function Mark() {
  return <svg width="35" height="35" viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M18 2 33 10v16l-15 8L3 26V10L18 2Z" stroke="#E50914" strokeWidth="2"/><circle cx="18" cy="18" r="6" stroke="white" strokeWidth="1.7"/><path d="M18 2v10m15 14-10-5M3 26l10-5" stroke="white" strokeWidth="1.5"/></svg>;
}

export function Header() {
  const [count, setCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const sync = () => setCount(Number(localStorage.getItem("kronos-cart-count") || 0));
    sync(); window.addEventListener("storage", sync); window.addEventListener("kronos-cart", sync);
    return () => { window.removeEventListener("storage", sync); window.removeEventListener("kronos-cart", sync); };
  }, []);
  return <header className="topbar"><div className="topbar-inner">
    <Link className="brand" href="/"><Mark/><span><b>KRONOS FORGED</b><small>PRECISION ALLOYS</small></span></Link>
    <nav className="desktop-nav" aria-label="Primary navigation"><Link href="/wheels">Wheels Collection</Link><Link href="/visualizer">AI Wheel Visualizer <i className="new-badge">NEW</i></Link><Link href="/wheels/kf-01">Fitment &amp; Specs</Link><Link href="/contact">Contact</Link></nav>
    <div className="header-actions"><Link className="header-cta" href="/visualizer">TRY ON YOUR CAR <span>↗</span></Link><button className="cart-button" aria-label={`Shopping cart, ${count} items`} onClick={() => setCartOpen(!cartOpen)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 11.1a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.6L21 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg><span className="cart-count">{count}</span></button></div>
    <button className="mobile-menu" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
    {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation"><Link href="/wheels" onClick={()=>setMenuOpen(false)}>WHEELS COLLECTION <b>↗</b></Link><Link href="/visualizer" onClick={()=>setMenuOpen(false)}>AI WHEEL VISUALIZER <b>↗</b></Link><Link href="/wheels/kf-01" onClick={()=>setMenuOpen(false)}>FITMENT &amp; SPECS <b>↗</b></Link><Link href="/contact" onClick={()=>setMenuOpen(false)}>CONTACT <b>↗</b></Link></nav>}
    {cartOpen && <div className="cart-popover"><b>{count ? `${count} item${count === 1 ? "" : "s"} in your build` : "Your build is empty"}</b><p>{count ? "Your forged setup is ready to review." : "Configure your first set of Kronos wheels."}</p><Link href={count ? "/wheels/kf-01" : "/wheels"} onClick={() => setCartOpen(false)}>{count ? "REVIEW BUILD ↗" : "EXPLORE WHEELS ↗"}</Link></div>}
  </div></header>;
}

export function Footer() {
  return <footer className="footer"><div className="footer-main"><Link className="brand" href="/"><Mark/><span><b>KRONOS FORGED</b><small>PRECISION ALLOYS</small></span></Link><p>Forged for the driven.<br/>Engineered without compromise.</p><div className="footer-links"><div><b>EXPLORE</b><Link href="/wheels">Wheel collection</Link><Link href="/visualizer">AI visualizer</Link><Link href="/wheels/kf-01">KF-01 Monoblock</Link></div><div><b>SUPPORT</b><Link href="/contact">Contact &amp; support</Link><Link href="/wheels/kf-01#fitment">Fitment guide</Link><a href="mailto:concierge@kronosforged.com">concierge@kronosforged.com</a></div></div></div><div className="footer-bottom"><span>© 2025 KRONOS FORGED. ENGINEERED FOR THE DRIVEN.</span><span>6061-T6 AEROSPACE-GRADE ALUMINUM</span><span>BUILT TO ORDER · MADE TO LAST</span></div></footer>;
}

export function SiteFrame({ children }) { return <><Header/>{children}<Footer/></>; }

const wheelNames = ["KF-01", "KF-02", "KF-03", "KF-04"];
export function WheelArt({ variant = 0, finish = "#b8b9b6", className = "" }) {
  const instanceId = useId().replace(/:/g, "");
  const rubberId = `rubber${instanceId}-${variant}`;
  const metalId = `metal${instanceId}-${variant}`;
  const hubId = `hub${instanceId}-${variant}`;
  const spokes = [5, 7, 10, 6][variant % 4];
  return <svg className={`wheel-art ${className}`} viewBox="0 0 500 500" role="img" aria-label={`${wheelNames[variant % 4]} forged alloy wheel`}>
    <defs><radialGradient id={rubberId} cx="35%" cy="27%"><stop stopColor="#343639"/><stop offset=".72" stopColor="#171819"/><stop offset="1" stopColor="#080909"/></radialGradient><radialGradient id={metalId} cx="30%" cy="25%"><stop stopColor="#f5f5f1"/><stop offset=".18" stopColor={finish}/><stop offset=".62" stopColor={finish}/><stop offset="1" stopColor="#292b2c"/></radialGradient><radialGradient id={hubId}><stop stopColor="#8f9292"/><stop offset="1" stopColor="#191b1c"/></radialGradient></defs>
    <circle cx="250" cy="250" r="226" fill={`url(#${rubberId})`} stroke="#55585b" strokeWidth="2"/><circle cx="250" cy="250" r="207" fill="none" stroke="#090a0a" strokeWidth="14"/><circle cx="250" cy="250" r="189" fill="#121415" stroke="#74777a" strokeWidth="4"/><circle cx="250" cy="250" r="177" fill="#101112" stroke="#333537" strokeWidth="3"/>
    {Array.from({length:spokes},(_,i)=><g key={i} transform={`rotate(${i*360/spokes} 250 250)`}><path d="M244 78 238 169q-1 9 7 14h10q8-5 7-14l-6-91Z" fill={`url(#${metalId})`} stroke="#deded8" strokeOpacity=".42"/><path d="m249 86-2 82" stroke="#fff" strokeOpacity=".56" strokeWidth="1.5"/></g>)}
    <circle cx="250" cy="250" r="91" fill="none" stroke="#b9b9b4" strokeOpacity=".75" strokeWidth="3"/><circle cx="250" cy="250" r="76" fill={`url(#${hubId})`} stroke="#d4d4ce" strokeWidth="2"/><circle cx="250" cy="250" r="53" fill="#161819" stroke="#777a7a" strokeWidth="2"/>
    {Array.from({length:5},(_,i)=>{const a=i*Math.PI*2/5-Math.PI/2;return <circle key={i} cx={250+Math.cos(a)*65} cy={250+Math.sin(a)*65} r="7" fill="#121415" stroke="#b9bbb9" strokeWidth="2"/>})}<circle cx="250" cy="250" r="23" fill="#b8bab8"/><text x="250" y="254" textAnchor="middle" fill="#151718" fontSize="11" fontFamily="sans-serif" fontWeight="700">KF</text><circle cx="250" cy="250" r="201" fill="none" stroke="#eee" strokeOpacity=".22"/>
  </svg>;
}

export function WheelCard({ index = 0, name, type, price, href = "/wheels/kf-01" }) {
  const [finish, setFinish] = useState("#b8b9b6");
  const alloy = ALLOY_CATALOG[((index % ALLOY_CATALOG.length) + ALLOY_CATALOG.length) % ALLOY_CATALOG.length];
  const label = name || alloy.name;
  return <article className="wheel-card"><Link className="wheel-card-image" href={href}><span className="card-index">0{index + 1} / FORGED SERIES</span><img className="catalog-wheel-photo" src={alloy.imageUrl} alt={`${label} alloy wheel reference`}/><span className="view-product">VIEW DETAILS <b>↗</b></span></Link><div className="wheel-card-info"><div><Link href={href} className="card-name">{label}</Link><span className="card-type">{type || alloy.spokeStyle.toUpperCase()}</span></div><b className="card-price">{price || `₹${alloy.priceInr.toLocaleString("en-IN")}`}</b></div><div className="card-bottom"><div className="tiny-swatches"><button aria-label="Satin titanium" onClick={()=>setFinish("#b8b9b6")} style={{"--sw":"#b8b9b6"}}/><button aria-label="Satin black" onClick={()=>setFinish("#45474a")} style={{"--sw":"#45474a"}}/><button aria-label="Brushed bronze" onClick={()=>setFinish("#9b8060")} style={{"--sw":"#9b8060"}}/></div><span>{alloy.sizes[0]} – {alloy.sizes[alloy.sizes.length - 1]}</span></div></article>;
}

export function AddToBuild({ label = "ADD TO BUILD", className = "primary-button" }) {
  const [added, setAdded] = useState(false);
  function add() { const next = Number(localStorage.getItem("kronos-cart-count") || 0) + 1; localStorage.setItem("kronos-cart-count", String(next)); window.dispatchEvent(new Event("kronos-cart")); setAdded(true); }
  return <button className={className} onClick={add}>{added ? "ADDED TO BUILD ✓" : label}<span>↗</span></button>;
}

export function SectionHeading({ eyebrow, title, copy, link, href = "/wheels" }) {
  return <div className="section-heading"><div><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}</div>{link && <Link className="outline-button" href={href}>{link}<span>↗</span></Link>}</div>;
}
