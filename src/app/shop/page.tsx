"use client";
import { useState, useContext, useEffect } from "react";
import { Add } from "../NavBar";
import { frames, photo, price, sizes, merch } from "../catalog";
export default function Shop() {
  const add = useContext(Add),
    [tab, setTab] = useState("prints"),
    [i, set] = useState(0),
    [s, size] = useState(0),
    [m, setM] = useState(0);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = Number(params.get("print"));
    if (frames[id]) set(id);
    if (params.get("tab") === "merch") setTab("merch");
  }, []);
  const f = frames[i];
  const item = merch[m];
  return (
    <section className="wrap">
      <div className="row" style={{ marginBottom: "1.5rem" }}>
        <small>Shop</small>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            className={tab === "prints" ? "cta" : ""}
            onClick={() => setTab("prints")}
            style={tab !== "prints" ? { background: "transparent", border: "1px solid currentColor" } : {}}
          >
            Prints
          </button>
          <button
            className={tab === "merch" ? "cta" : ""}
            onClick={() => setTab("merch")}
            style={tab !== "merch" ? { background: "transparent", border: "1px solid currentColor" } : {}}
          >
            Merch
          </button>
        </div>
      </div>
      {tab === "prints" ? (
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
      ) : (
        <div className="product">
          <div>
            <img src={item.photo} alt={item.alt} />
            <div className="thumbs">
              {merch.map((v, n) => (
                <button
                  key={n}
                  aria-label={v.title}
                  aria-pressed={m === n}
                  onClick={() => setM(n)}
                >
                  <img src={v.photo} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div>
            <small>{item.tag}</small>
            <h1>{item.title}</h1>
            <p>{item.copy}</p>
            <button className="cta" onClick={() => add("m-" + m)}>
              Add to bag · ${item.price} ↗
            </button>
            <p>Demo store · USD · No real orders</p>
          </div>
        </div>
      )}
    </section>
  );
}
