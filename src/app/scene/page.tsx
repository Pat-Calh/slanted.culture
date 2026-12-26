import Link from "next/link";
const scenes = [
  [
    "Drift",
    "Last light at the circuit",
    "A low white coupe disappears into tire smoke. Between runs, the first conversation in the paddock is usually about who has a spare pair of tires.",
    "/frame0.jpg",
  ],
  [
    "Skate",
    "Trunks open, boards out",
    "The session starts when somebody pulls a deck from the trunk. The crew takes turns filming from the edge of the park until the light goes.",
    0,
  ],
  [
    "Street",
    "Big wing, small hours",
    "Deep lips, loud paint and four glowing tail lights. The details you remember from an old tuner magazine still work under the expressway.",
    "/frame1.jpg",
  ],
  [
    "Moto",
    "Two wheels in the lineup",
    "A black fairing against a red rim stripe. Park the bike next to a row of coupes and look for the same color choices in the cars.",
    1,
  ],
  [
    "Rally",
    "Gravel on gold",
    "A roof scoop, tall sidewalls and a cloud of gravel. Watch a rally car over a rough stage and you can see the suspension doing its job.",
    2,
  ],
  [
    "VIP",
    "Low and slow",
    "A deep plum sedan sits almost flush with the waterfront. The polished wheels pick up the city lights before the paint does.",
    3,
  ],
] as const;
export default function Scene() {
  return (
    <section className="wrap">
      <small>
        <i /> Community gallery / 01
      </small>
      <h1>The scene</h1>
      <p>
        Six ways into the same parking lot. Start with the build that caught
        your eye.
      </p>
      <div className="features">
        {scenes.map(([tag, title, text, img]) => (
          <article key={tag}>
            {typeof img === "string" ? (
              <img src={img} alt={title} />
            ) : (
              <div
                className="sceneImage"
                role="img"
                aria-label={title}
                style={{
                  backgroundPosition:
                    (img % 2 ? "100%" : "0") + " " + (img >= 2 ? "100%" : "0"),
                }}
              />
            )}
            <small>{tag}</small>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
      <div className="invite">
        <div>
          <small>Build features</small>
          <h2>What do you drive?</h2>
          <p>
            Tell us what you started with, what broke and what you built back
            better.
          </p>
        </div>
        <Link className="cta" href="/contact/">
          Share your build ↗
        </Link>
      </div>
    </section>
  );
}
