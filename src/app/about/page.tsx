import Link from "next/link";
export default function About() {
  return (
    <section className="wrap">
      <small>
        <i /> About the brand
      </small>
      <h1>Slanted Culture</h1>
      <div className="product">
        <img
          src="/studio.jpg"
          alt="Garage concept with a crew reviewing shots around a workbench"
        />
        <div>
          <h2>Everyone brings something.</h2>
          <p>
            Some of us bring a jack and a socket set. Others bring a board, a
            camera, or the bike they spent the winter piecing together.
          </p>
          <p>
            Slanted Culture is for the people who stick around after the last
            lap to help load the trailer. Drift and skate are at the center of
            it, with room for rally cars, VIP sedans, sport bikes and projects
            still wearing primer.
          </p>
          <p>
            Our first collection starts small. A sticker for the deck. A key tag
            for the bike. A shirt you can spot across the lot.
          </p>
          <Link className="cta" href="/scene/">
            See the scene ↗
          </Link>
        </div>
      </div>
    </section>
  );
}
