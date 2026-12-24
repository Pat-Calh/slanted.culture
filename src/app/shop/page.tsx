"use client";
import { useState, useContext, useEffect } from "react";
import { Add } from "../NavBar";
import { frames, photo, price, sizes } from "../catalog";
export default function Shop() {
  const add = useContext(Add),
    [i, set] = useState(0),
    [s, size] = useState(0);
  useEffect(() => {
    const id = Number(new URLSearchParams(location.search).get("print"));
    if (frames[id]) set(id);
  }, []);
  const f = frames[i];
  return (
    <section className="wrap">
      <small>Print shop / Volume 01</small>
      <div className="product">
        <div>
          <a href={photo(i)} target="_blank" rel="noreferrer">
            <img src={photo(i)} alt={f.alt} />
          </a>
          <div className="thumbs">
            {frames.map((v, n) => (
              <button
                key={n}
                aria-label={v.title}
                aria-pressed={i === n}
                onClick={() => set(n)}
              >
                <img src={photo(n)} alt="" />
              </button>
            ))}
          </div>
        </div>
        <div>
          <small>
            0{i + 1} / {f.tag}
          </small>
          <h1>{f.title}</h1>
          <p>{f.copy}</p>
          <p>Unframed matte print · White border</p>
          <label>
            Print size
            <select value={s} onChange={(e) => size(Number(e.target.value))}>
              {sizes.map((v, n) => (
                <option key={v} value={n}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <button className="cta" onClick={() => add(i + "-" + s)}>
            Add to bag · ${price(s)} ↗
          </button>
          <p>Demo store · USD · No real orders</p>
        </div>
      </div>
    </section>
  );
}
