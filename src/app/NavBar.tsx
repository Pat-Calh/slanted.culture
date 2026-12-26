"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useEffect, useRef, useState } from "react";
import { lookup, Art } from "./drop";
type Bag = Record<string, number>;
export const Add = createContext<(key: string) => void>(() => {});
const links = [
  ["/shop", "Shop"],
  ["/scene", "The scene"],
  ["/events", "Journal"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/contact", "Contact"],
];
export default function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname(),
    dialog = useRef<HTMLDialogElement>(null);
  const [menu, setMenu] = useState(false),
    [bag, setBag] = useState<Bag>({}),
    [stage, setStage] = useState(0),
    [signed, setSigned] = useState(false);
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("sc-bag-v2") || "{}");
      const valid: Bag = {};
      for (const [k, n] of Object.entries(saved)) {
        if (
          lookup(k) &&
          typeof n === "number" &&
          Number.isSafeInteger(n) &&
          n > 0 &&
          n <= 99
        )
          valid[k] = n;
      }
      requestAnimationFrame(() => setBag(valid));
    } catch {}
  }, []);
  function change(next: Bag) {
    setBag(next);
    try {
      localStorage.setItem("sc-bag-v2", JSON.stringify(next));
    } catch {}
  }
  function open() {
    setMenu(false);
    setStage(0);
    dialog.current?.showModal();
  }
  function update(key: string, n: number) {
    change({ ...bag, [key]: Math.min(99, Math.max(0, n)) });
  }
  const lines = Object.entries(bag).filter(
    ([key, n]) => !!lookup(key) && n > 0,
  );
  const count = lines.reduce((a, [, n]) => a + n, 0);
  return (
    <Add.Provider
      value={(k) => {
        update(k, (bag[k] || 0) + 1);
        open();
      }}
    >
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setMenu(false);
        }}
      >
        <Link href="/" onClick={() => setMenu(false)} className="logo">
          <img alt="Slanted Culture home" src="/SlantedLogo.png" />
        </Link>
        <nav className={menu ? "show" : ""}>
          {links.map(([url, label]) => (
            <Link
              onClick={() => setMenu(false)}
              key={url}
              href={url}
              aria-current={path.startsWith(url) ? "page" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <button className="bag" onClick={open}>
          <svg
            width="17"
            height="19"
            viewBox="0 0 20 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M3 7h14l1 13H2zM7 9V5a3 3 0 0 1 6 0v4" />
          </svg>
          Bag ({count})
        </button>
        <button
          className="menu"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? "Close" : "Menu"}
        </button>
      </header>
      {menu && (
        <button
          aria-label="Dismiss navigation"
          className="scrim"
          onClick={() => setMenu(false)}
        />
      )}
      <main>{children}</main>
      <footer>
        <div>
          <small>Slanted Culture / Newsletter</small>
          <h2>Stay in the loop</h2>
          <p>Merch drops, meetups and stories from the garage.</p>
        </div>
        {signed ? (
          <p role="status">Demo complete. No email saved or sent.</p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSigned(true);
            }}
          >
            <div className="row">
              <input
                required
                aria-label="Email for newsletter"
                type="email"
                placeholder="Your email address"
              />
              <button className="cta">Join ↗</button>
            </div>
            <p>Signup preview · No email is submitted.</p>
          </form>
        )}
        <div className="bottom">
          <Link href="/">© Slanted Culture</Link>
          <Link href="/contact">Collaborate ↗</Link>
          <Link href="/faq">FAQ</Link>
        </div>
      </footer>
      <dialog ref={dialog} aria-label="Shopping bag">
        <button
          className="x"
          onClick={() => dialog.current?.close()}
          aria-label="Close bag"
        >
          ×
        </button>
        <h2>{["Your bag", "Review order", "Demo complete"][stage]}</h2>
        {!count ? (
          <>
            <p>
              {stage === 2
                ? "No payment was taken and no order was sent."
                : "Your bag is empty."}
            </p>
            <Link
              href="/shop"
              className="cta"
              onClick={() => dialog.current?.close()}
            >
              Explore shop ↗
            </Link>
          </>
        ) : (
          <>
            {lines.map(([key, n]) => {
              const { item, variant, unit } = lookup(key)!;
              return (
                <div className="line" key={key}>
                  <Art item={item} />
                  <div>
                    {item.title}
                    <p>{variant}</p>
                    {stage === 0 ? (
                      <>
                        <button
                          aria-label="Decrease"
                          onClick={() => update(key, n - 1)}
                        >
                          −
                        </button>{" "}
                        {n}{" "}
                        <button
                          aria-label="Increase"
                          disabled={n >= 99}
                          onClick={() => update(key, n + 1)}
                        >
                          +
                        </button>
                      </>
                    ) : (
                      "Qty " + n
                    )}
                  </div>
                  <b>${n * unit}</b>
                </div>
              );
            })}
            <h3>
              Subtotal &nbsp; $
              {lines.reduce((a, [k, n]) => a + n * lookup(k)!.unit, 0)}
            </h3>
            <p>Demo only. No payment or shipping.</p>
            <button
              className="cta"
              onClick={() => {
                if (stage === 1) change({});
                setStage(stage + 1);
              }}
            >
              {stage ? "Confirm demo order" : "Demo checkout"} ↗
            </button>
            {stage === 1 && (
              <button onClick={() => setStage(0)}>Edit bag</button>
            )}
          </>
        )}
      </dialog>
    </Add.Provider>
  );
}
