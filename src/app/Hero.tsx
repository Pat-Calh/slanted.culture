"use client";
import { useState } from "react";
import Link from "next/link";
import { frames, photo } from "./catalog";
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
export default function Hero() {
  const [i, set] = useState(0);
  return (
    <>
      <section className="hero">
        <img key={i} className="back" src={photo(i)} alt={frames[i].alt} />
        <div className="copy">
          <small>
            <i /> Print series &nbsp; / &nbsp; Vol. 01
          </small>
          <h1>
            Slanted
            <br />
            Culture<span>.</span>
          </h1>
          <p>Automotive art for the walls of your garage.</p>
          <Link href="/shop" className="cta">
            Shop the prints <b>↗</b>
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
            0{i + 1} / 03 &nbsp; — &nbsp; {frames[i].title}
          </small>
        </div>
      </section>
      <section className="wrap">
        <div className="row">
          <h2>First edition</h2>
          <Link href="/shop">All prints ↗</Link>
        </div>
        <Gallery />
      </section>
      <section className="split dark">
        <img src="/frame1.jpg" alt={frames[1].alt} />
        <div>
          <small>From the journal</small>
          <h2>After hours</h2>
          <p>
            A red coupe under the expressway. The rain has stopped, and the best
            light is on the ground.
          </p>
          <Link className="cta" href="/events/#story1">
            Read the story ↗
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
