import Link from "next/link";
export default function FAQ() {
  return (
    <section className="wrap narrow">
      <small>Help desk</small>
      <h1>FAQ</h1>
      {[
        [
          "Is the shop taking orders?",
          "This is a demonstration storefront. Try the merch, stickers, bike gear and prints. Checkout is a preview, so there are no payments or shipments.",
        ],
        [
          "How were these images made?",
          "The cars, workshop scenes and product mockups are AI-generated concept artwork. The Slanted Culture logo is from the original site.",
        ],
        [
          "Which size should I choose?",
          "The smaller 12 × 18 inch print fits a compact wall or desk area. The 16 × 24 inch edition gives the details more room. Frames are excluded.",
        ],
        [
          "How can I submit my car?",
          "Try the collaboration form with a brief build story and your preferred concept. This preview keeps all form entries in your browser and sends nothing.",
        ],
        [
          "What does this site save?",
          "Only product IDs, options and quantities in your bag persist on this browser. Remove the items or finish demo checkout to clear the bag.",
        ],
      ].map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
      <Link href="/contact">Contact the crew ↗</Link>
    </section>
  );
}
