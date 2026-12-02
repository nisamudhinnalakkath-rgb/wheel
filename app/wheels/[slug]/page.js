"use client";

import { useState } from "react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { SiteFrame, AddToBuild } from "../../components";
import { ALLOY_CATALOG } from "../../../src/data/alloys";

export default function WheelDetailPage() {
  const { slug } = useParams();
  const alloy = ALLOY_CATALOG.find((wheel) => wheel.id === slug);
  const [finishIndex, setFinishIndex] = useState(0);
  const [size, setSize] = useState("");

  if (!alloy) notFound();
  const selectedSize = size || alloy.sizes[0];
  const finish = alloy.finishes[finishIndex] || alloy.finishes[0];

  return <SiteFrame><main className="product-page">
    <div className="breadcrumbs"><Link href="/">HOME</Link><span>/</span><Link href="/wheels">WHEELS</Link><span>/</span><b>{alloy.name.toUpperCase()}</b></div>
    <section className="product-hero">
      <div className="product-gallery"><div className="product-view-label">{alloy.code} <i>·</i> PRODUCT VIEW <span>01 / 01</span></div><div className="product-wheel-stage"><div className="product-wheel-glow"/><img className="product-real-photo" src={alloy.imageUrl} alt={`${alloy.name} alloy wheel`}/></div></div>
      <div className="product-config"><span className="eyebrow">KRONOS FORGED COLLECTION</span><h1>{alloy.name}</h1><p className="product-summary">{alloy.spokeStyle}. Choose a finish and diameter, then confirm vehicle fitment before ordering.</p>
        <div className="product-spec-chips"><span>{alloy.code} <small>MODEL</small></span><span>{alloy.sizes.length} <small>SIZES</small></span><span>{alloy.spokeStyle} <small>DESIGN</small></span></div>
        <div className="config-rule"/><div className="product-control-title"><b>SELECT FINISH</b><span>{finish.name}</span></div>
        <div className="product-finish-list">{alloy.finishes.map((item, index) => <button key={item.name} onClick={() => setFinishIndex(index)} className={finishIndex === index ? "selected" : ""} style={{ "--finish": item.hex }} aria-label={item.name}><i/>{item.name}{finishIndex === index && <b>✓</b>}</button>)}</div>
        <div className="product-control-title diameter-title"><b>DIAMETER</b><span>AVAILABLE SIZES</span></div><div className="product-diameters">{alloy.sizes.map((diameter) => <button key={diameter} onClick={() => setSize(diameter)} className={selectedSize === diameter ? "selected" : ""}>{diameter}</button>)}</div>
        <div className="product-purchase"><div><span>PRICE</span><b>₹{alloy.priceInr.toLocaleString("en-IN")} <small>/ WHEEL</small></b></div><span>{selectedSize} · {finish.name}</span></div>
        <AddToBuild label="ADD SET OF FOUR TO BUILD" className="primary-button product-add" item={alloy} size={selectedSize} finish={finish.name}/><p className="product-shipping">Check PCD, offset, hub bore, and load rating for your vehicle before ordering.</p><Link className="product-fitment-link" href="/visualizer">SEE THESE ON YOUR CAR <b>↗</b></Link>
        <p className="product-summary">Bolt patterns: {alloy.pcdNotes.join(" · ")}. {alloy.fitmentNotes}</p>
      </div>
    </section>
  </main></SiteFrame>;
}
