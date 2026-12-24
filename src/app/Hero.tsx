"use client";
import { useState } from "react";
import Link from "next/link";
import { frames, photo, merch } from "./catalog";
export function Gallery() {
  return (
    <div className="grid">
      {frames.map((f, i) => (
        <Link key={f.title} className="card" href={"/shop/?print=" + i}>
          <div className="crop">
            <img src={photo(i)} alt={f.alt} />
          </div>
          <div className="row">
            <h3>{f.title}</h3>
            <span>From $35 ↗</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function MerchGrid() {
  return (
    <div className="grid">
      {merch.slice(0, 3).map((item, i) => (
        <Link key={item.title} className="card" href="/shop/?tab=merch">
          <div className="crop">
            <img src={item.photo} alt={item.alt} />
          </div>
          <div className="row">
            <h3>{item.title}</h3>
            <span>${item.price} ↗</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export default function Hero() {
  const [i, set] = useState(0);
  const heroImages = [
    { src: "/tee-lifestyle.png", alt: "Slanted Culture tee at a car meet", label: "The scene" },
    { src: photo(0), alt: frames[0].alt, label: frames[0].title },
    { src: photo(1), alt: frames[1].alt, label: frames[1].title },
  ];
  const current = heroImages[i];
  return (
    <>
      <section className="hero">
        <img key={i} className="back" src={current.src} alt={current.alt} />
        <div className="copy">
          <small>
            <i /> Car culture &nbsp; / &nbsp; From the meets
          </small>
          <h1>
            Slanted
            <br />
            Culture<span>.</span>
          </h1>
          <p>Apparel, accessories and prints for the walls of your garage.</p>
          <Link href="/shop/?tab=merch" className="cta">
            Shop merch <b>↗</b>
          </Link>
        </div>
        <div className="switch">
          <button aria-label="Previous image" onClick={() => set((i + 2) % 3)}>
            ←
          </button>
          <button aria-label="Next image" onClick={() => set((i + 1) % 3)}>
            →
          </button>
          <small aria-live="polite">
            0{i + 1} / 03 &nbsp; — &nbsp; {current.label}
          </small>
        </div>
      </section>
      <section className="wrap">
        <div className="row">
          <h2>Merch</h2>
          <Link href="/shop/?tab=merch">All accessories ↗</Link>
        </div>
        <MerchGrid />
      </section>
      <section className="wrap">
        <div className="row">
          <h2>First edition prints</h2>
          <Link href="/shop">All prints ↗</Link>
        </div>
        <Gallery />
      </section>
      <section className="split dark">
        <img src="/tee-lifestyle.png" alt="Car meet with Slanted Culture" />
        <div>
          <small>From the scene</small>
          <h2>Built for the meets</h2>
          <p>
            Drift, skate, and the cars we actually drive. Apparel and accessories
            first, prints for the wall, and a place for the community.
          </p>
          <Link className="cta" href="/about">
            Meet the collective ↗
          </Link>
        </div>
      </section>
      <section className="wrap">
        <small>Our collective</small>
        <h2>
          From the paddock
          <br />
          to the print table.
        </h2>
        <Link href="/about">Meet Slanted Culture ↗</Link>
      </section>
    </>
  );
}
