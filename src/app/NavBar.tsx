"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useEffect, useRef, useState } from "react";
import { frames, price, sizes, photo, merch } from "./catalog";
type Bag = Record<string, number>;
export const Add = createContext<(key: string) => void>(() => {});
const links = [
  ["/shop", "Shop"],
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
      setBag(JSON.parse(localStorage.getItem("sc-bag") || "{}"));
    } catch {}
  }, []);
  function change(next: Bag) {
    setBag(next);
    try {
      localStorage.setItem("sc-bag", JSON.stringify(next));
    } catch {}
  }
  function open() {
    setMenu(false);
    setStage(0);
    dialog.current?.showModal();
  }
  function update(key: string, n: number) {
    change({ ...bag, [key]: Math.max(0, n) });
  }
  const lines = Object.entries(bag).filter(
    ([key, n]) =>
      (/^[012]-[01]$/.test(key) || /^m-[0-5]$/.test(key)) &&
      Number.isInteger(n) &&
      n > 0,
  );
  const count = lines.reduce((a, [, n]) => a + n, 0);
  function lineTotal(key: string, n: number) {
    if (key.startsWith("m-")) {
      const id = Number(key.slice(2));
      return n * (merch[id]?.price || 0);
    }
    const s = Number(key[2]);
    return n * price(s);
  }
  return (
    <Add.Provider
      value={(k) => {
        update(k, (bag[k] || 0) + 1);
        open();
      }}
    >
      <header>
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
      <main>{children}</main>
      <footer>
        <div>
          <small>Slanted Culture / Newsletter</small>
          <h2>Drop notes</h2>
          <p>New prints, merch, meetups and stories from the garage.</p>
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
            <p>Demo signup · No data leaves your browser.</p>
          </form>
        )}
        <div className="bottom">
          <Link href="/">© Slanted Culture</Link>
          <Link href="/contact">Collaborate ↗</Link>
          <Link href="/faq">Demo info</Link>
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
              Explore the shop ↗
            </Link>
          </>
        ) : (
          <>
            {lines.map(([key, n]) => {
              const isMerch = key.startsWith("m-");
              const id = isMerch ? Number(key.slice(2)) : Number(key[0]);
              const title = isMerch ? merch[id]?.title : frames[id]?.title;
              const detail = isMerch ? merch[id]?.tag : sizes[Number(key[2])];
              const img = isMerch ? merch[id]?.photo : photo(id);
              return (
                <div className="line" key={key}>
                  <img src={img} alt="" />
                  <div>
                    {title}
                    <p>{detail}</p>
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
                          onClick={() => update(key, n + 1)}
                        >
                          +
                        </button>
                      </>
                    ) : (
                      "Qty " + n
                    )}
                  </div>
                  <b>${"" + lineTotal(key, n)}</b>
                </div>
              );
            })}
            <h3>
              Subtotal &nbsp; $
              {lines.reduce((a, [k, n]) => a + lineTotal(k, n), 0)}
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
