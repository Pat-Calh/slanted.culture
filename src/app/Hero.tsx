"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { Cards, products } from "./drop";
const slides = [
  ["/meet.jpg", "Meet night", "Slanted Culture tee at a sunset car meet"],
  [
    "/frame0.jpg",
    "Drift session",
    "White coupe sliding through the last corner",
  ],
  ["/frame1.jpg", "After hours", "Modified red coupe under city lights"],
];
export default function Hero() {
  const [i, set] = useState(0),
    start = useRef([0, 0]);
  function move(by: number) {
    set((v) => (v + by + slides.length) % slides.length);
  }
  return (
    <>
      <section
        className="hero"
        aria-label="Slanted Culture highlights"
        onTouchStart={(e) =>
          (start.current = [e.touches[0].clientX, e.touches[0].clientY])
        }
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current[0],
            dy = e.changedTouches[0].clientY - start.current[1];
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy))
            move(dx < 0 ? 1 : -1);
        }}
      >
        <img
          key={i}
          className={"back slide" + i}
          src={slides[i][0]}
          alt={slides[i][2]}
          fetchPriority="high"
        />
        <div className="copy">
          <small>
            <i /> Drift &nbsp; / &nbsp; Skate &nbsp; / &nbsp; Street
          </small>
          <h1>
            Slanted
            <br />
            Culture<span>.</span>
          </h1>
          <p>From the skate spot to the starting grid.</p>
          <div className="actions">
            <Link className="cta" href="/shop/">
              Shop the drop <b>↗</b>
            </Link>
            <Link href="/scene/">The scene ↗</Link>
          </div>
        </div>
        <div className="switch">
          <button aria-label="Previous image" onClick={() => move(-1)}>
            ←
          </button>
          <button aria-label="Next image" onClick={() => move(1)}>
            →
          </button>
          <small aria-live="polite">
            0{i + 1} / 03 &nbsp; — &nbsp; {slides[i][1]}
          </small>
        </div>
      </section>
      <section className="wrap">
        <small>
          <i /> Collection 01
        </small>
        <div className="row">
          <h2>Garage goods</h2>
          <Link href="/shop/">Shop all ↗</Link>
        </div>
        <Cards items={[products[0], products[2], products[5], products[3]]} />
      </section>
      <section className="split dark">
        <div
          role="img"
          aria-label="Skate session in front of a line of modified cars"
          className="sceneImage"
        />
        <div>
          <small>
            <i /> Community / Skate
          </small>
          <h2>
            Last trick
            <br />
            before dark.
          </h2>
          <p>
            Boards in the trunk, tools on the pavement. Meet the people who keep
            showing up for one more run.
          </p>
          <Link href="/scene/" className="cta">
            Explore the scene ↗
          </Link>
        </div>
      </section>
      <section className="wrap">
        <div className="row">
          <h2>From the lot</h2>
          <Link href="/events/">Journal ↗</Link>
        </div>
        <div className="features">
          <Link href="/events/#story0">
            <img src="/frame0.jpg" alt="White drift coupe on track" />
            <small>Drift / 01</small>
            <h3>One last lap ↗</h3>
          </Link>
          <Link href="/shop/?view=Moto">
            <div
              className="sceneImage bike"
              role="img"
              aria-label="Black and red sport bike"
            />
            <small>Two wheels / 02</small>
            <h3>Gear for the ride ↗</h3>
          </Link>
        </div>
      </section>
    </>
  );
}
