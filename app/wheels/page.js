"use client";

import { useMemo, useState } from "react";
import { SiteFrame, WheelCard } from "../components";
import { ALLOY_CATALOG } from "../../src/data/alloys";

const products = ALLOY_CATALOG.map((alloy, index) => ({
  ...alloy,
  type: alloy.spokeStyle.toUpperCase(),
  category: index % 2 === 0 ? "Street" : "Track",
}));

export default function WheelsPage() {
  const [category, setCategory] = useState("All wheels");
  const [size, setSize] = useState("All sizes");
  const allSizes = [...new Set(products.flatMap((product) => product.sizes))].sort((a, b) => parseInt(a) - parseInt(b));
  const filtered = useMemo(() => products.filter((p) => (category === "All wheels" || p.category === category) && (size === "All sizes" || p.sizes.includes(size))), [category, size]);
  return <SiteFrame><main className="catalog-page"><section className="page-banner"><div><span className="eyebrow">THE KRONOS FORGED COLLECTION</span><h1>ENGINEERED<br/>TO <em>MOVE YOU.</em></h1><p>Precision forged wheels designed for the moments that matter. Find your fit.</p></div><div className="banner-stat"><b>{products.length.toString().padStart(2,"0")}</b><span>FORGED DESIGNS<br/>ONE STANDARD</span></div></section><section className="catalog-content"><div className="catalog-header"><div><span className="eyebrow">BUILT DIFFERENT BY DESIGN</span><h2>THE COLLECTION <small>({filtered.length.toString().padStart(2,"0")})</small></h2></div><div className="catalog-controls"><label>STYLE<select value={category} onChange={e=>setCategory(e.target.value)}><option>All wheels</option><option>Street</option><option>Track</option></select></label><label>DIAMETER<select value={size} onChange={e=>setSize(e.target.value)}><option>All sizes</option>{allSizes.map((rimSize)=><option key={rimSize}>{rimSize}</option>)}</select></label></div></div>{filtered.length ? <div className="wheel-grid catalog-grid">{filtered.map((product)=><WheelCard key={product.id} index={products.indexOf(product)} name={product.name} type={product.type} price={`₹${product.priceInr.toLocaleString("en-IN")}`}/>)}</div> : <div className="empty-results">NO WHEELS MATCH THESE FILTERS. <button onClick={()=>{setCategory("All wheels");setSize("All sizes")}}>RESET FILTERS ↻</button></div>}<div className="catalog-foot"><span>SHOWING {filtered.length.toString().padStart(2,"0")} OF {products.length.toString().padStart(2,"0")} FORGED DESIGNS</span><span>PCD &amp; FITMENT VERIFIED BEFORE ORDER</span></div></section><section className="catalog-cta"><div><span className="eyebrow">NEED HELP WITH FITMENT?</span><h2>WE’VE GOT YOUR<br/><em>SETUP COVERED.</em></h2></div><a href="/contact" className="outline-button">TALK TO A FITMENT SPECIALIST ↗</a></section></main></SiteFrame>;
}
