import Link from "next/link";
export default function Thanks() {
  return (
    <section className="wrap narrow">
      <h1>Thank you!</h1>
      <p>
        Demo complete. Your message passed validation. Nothing was sent or
        stored.
      </p>
      <Link href="/">Return home ↗</Link>
    </section>
  );
}
