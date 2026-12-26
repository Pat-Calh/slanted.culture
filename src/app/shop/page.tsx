"use client";
import { Suspense, useState, useContext, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Add } from "../NavBar";
import { products, Cards, Art, total } from "../drop";
const categories = ["All", ...new Set(products.map((p) => p.kind))];
function Shop() {
  const params = useSearchParams();
  const id =
    params.get("item") ||
    (params.has("print") ? "print" + params.get("print") : "");
  const item = products.find((p) => p.id === id);
  const filter = params.get("view") || "All";
  const category = categories.includes(filter) ? filter : "All";
  if (item) return <Detail key={item.id} item={item} />;
  return (
    <section className="wrap">
      <small>
        <i /> Drop 01 &nbsp; / &nbsp; Preview collection
      </small>
      <h1>Shop</h1>
      <div className="filters">
        {categories.map((c) => (
          <Link
            key={c}
            aria-current={c === category ? "page" : undefined}
            href={"/shop/?view=" + encodeURIComponent(c)}
          >
            {c}
          </Link>
        ))}
      </div>
      <Cards
        items={products.filter(
          (p) => category === "All" || p.kind === category,
        )}
      />
      <p>Concept merchandise · USD · Preview checkout only</p>
    </section>
  );
}
function Detail({ item }: { item: (typeof products)[number] }) {
  const [variant, setVariant] = useState(0),
    add = useContext(Add),
    modal = useRef<HTMLDialogElement>(null);
  const print = item.kind === "Prints";
  return (
    <section className="wrap">
      <Link href="/shop/">← All products</Link>
      <div className="product">
        <button
          className={"largeArt " + (print ? "framed" : "")}
          aria-label="Enlarge artwork"
          onClick={() => modal.current?.showModal()}
        >
          <Art item={item} />
          <span>＋</span>
        </button>
        <div>
          <small>{item.kind} &nbsp; / &nbsp; Drop 01</small>
          <h1>{item.title}</h1>
          <p>{item.copy}</p>
          {item.variants.length > 1 ? (
            <label>
              {print || item.kind === "Apparel" ? "Size" : "Scent"}
              <select
                value={variant}
                onChange={(e) => setVariant(Number(e.target.value))}
              >
                {item.variants.map((s, i) => (
                  <option value={i} key={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          ) : (
            <p>{item.variants[0]}</p>
          )}
          <button className="cta" onClick={() => add(item.id + ":" + variant)}>
            Add to bag · ${total(item, variant)} ↗
          </button>
          <p>Preview only. No orders or payments.</p>
        </div>
      </div>
      <dialog aria-label="Artwork preview" className="viewer" ref={modal}>
        <button
          className="x"
          aria-label="Close preview"
          onClick={() => modal.current?.close()}
        >
          ×
        </button>
        <Art item={item} />
      </dialog>
      <h2>More gear</h2>
      <Cards
        items={products
          .filter((p) => p.id !== item.id)
          .sort(
            (a, b) =>
              Number(b.kind === item.kind) - Number(a.kind === item.kind),
          )
          .slice(0, 4)}
      />
    </section>
  );
}
export default function Store() {
  return (
    <Suspense
      fallback={
        <section className="wrap">
          <h1>Shop</h1>
        </section>
      }
    >
      <Shop />
    </Suspense>
  );
}
