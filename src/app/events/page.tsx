import { frames, photo } from "../catalog";
import Link from "next/link";
export default function Events() {
  return (
    <section className="wrap">
      <small>Events & stories</small>
      <h1>Journal</h1>
      <details>
        <summary>Community meet guide · First time out?</summary>
        <p>
          Check the venue rules. Find the designated parking and skating areas,
          leave access lanes clear and ask before photographing people or
          plates. Save the slides for a sanctioned drift event.
        </p>
        <p>
          Hosting a meet? Include the venue, date, accessibility and whether
          bikes and boards are welcome in your event pitch.
        </p>
        <Link href="/contact/">Preview an event pitch ↗</Link>
      </details>
      {frames.map((f, i) => (
        <article className="product" key={i} id={"story" + i}>
          <img src={photo(i)} alt={f.alt} />
          <div>
            <small>Field notes / 0{i + 1}</small>
            <h2>{f.story}</h2>
            <p>{f.text}</p>
            <details>
              <summary>Camera notes</summary>
              <p>{f.note}</p>
            </details>
            <Link href={"/shop/?print=" + i}>View print ↗</Link>
          </div>
        </article>
      ))}
    </section>
  );
}
