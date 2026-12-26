"use client";
import { useRouter } from "next/navigation";
export default function Contact() {
  const router = useRouter();
  return (
    <section className="wrap narrow">
      <small>Contact</small>
      <h1>Get in touch</h1>
      <p>
        Pitch a car, bike, skate session or meet. This preview validates your
        message without sending it.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push("/thank-you/");
        }}
      >
        <label>
          Name
          <input required minLength={2} maxLength={80} />
        </label>
        <label>
          Email
          <input required type="email" />
        </label>
        <label>
          Topic
          <select>
            <option>Build feature</option>
            <option>Bike feature</option>
            <option>Skate session</option>
            <option>Event pitch</option>
            <option>Merch question</option>
            <option>Collaboration</option>
          </select>
        </label>
        <label>
          Message
          <textarea required minLength={8} maxLength={1200} rows={4} />
        </label>
        <button className="cta">Submit demo message ↗</button>
      </form>
    </section>
  );
}
