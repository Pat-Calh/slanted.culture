import Link from "next/link";
import { frames, photo } from "./catalog";
type Item = {
  id: string;
  title: string;
  kind: string;
  amount: number;
  copy: string;
  image: string;
  cell?: number;
  variants: string[];
};
export const products: Item[] = [
  {
    id: "script",
    title: "Script slaps",
    kind: "Stickers",
    amount: 8,
    copy: "Three die-cut logo stickers. One for your quarter glass, one for the deck and one for a friend.",
    image: "auto",
    cell: 0,
    variants: ["3 pack"],
  },
  {
    id: "lanyard",
    title: "Pit loop",
    kind: "Car gear",
    amount: 12,
    copy: "A bright red woven loop with a split ring. Easy to spot under a pile of tools.",
    image: "auto",
    cell: 1,
    variants: ["Signal red"],
  },
  {
    id: "coupe",
    title: "Sideways freshener",
    kind: "Car gear",
    amount: 10,
    copy: "A white coupe, a wide wing and a hanging loop. Keep it clear of your line of sight.",
    image: "auto",
    cell: 2,
    variants: ["Citrus", "Black ice"],
  },
  {
    id: "tee",
    title: "Lot tee",
    kind: "Apparel",
    amount: 35,
    copy: "Boxy black cotton with our original script across the back. A relaxed cut for long sessions.",
    image: "auto",
    cell: 3,
    variants: ["S", "M", "L", "XL", "2XL"],
  },
  {
    id: "fork",
    title: "Fork graphics",
    kind: "Moto",
    amount: 14,
    copy: "A matched pair of red and black vinyl graphics for the front of your bike.",
    image: "bike",
    cell: 0,
    variants: ["Pair"],
  },
  {
    id: "tag",
    title: "Ignition tag",
    kind: "Moto",
    amount: 12,
    copy: "A soft woven pull with a red stitched edge and split ring for your bike keys.",
    image: "bike",
    cell: 1,
    variants: ["Black / red"],
  },
  {
    id: "cuff",
    title: "Track cuff",
    kind: "Moto",
    amount: 10,
    copy: "Black ribbed terry with a stitched script patch, inspired by the covers you see in the paddock.",
    image: "bike",
    cell: 2,
    variants: ["Black"],
  },
  {
    id: "lean",
    title: "Full lean slaps",
    kind: "Stickers",
    amount: 9,
    copy: "Three illustrated vinyl stickers for your toolbox, board or bike stand.",
    image: "bike",
    cell: 3,
    variants: ["3 pack"],
  },
  ...frames.map((f, i) => ({
    id: "print" + i,
    title: f.title,
    kind: "Prints",
    amount: 35,
    copy: f.copy + " Matte paper, white border. Frame shown for scale only.",
    image: photo(i),
    variants: ["12 × 18 in", "16 × 24 in"],
  })),
];
export const total = (p: Item, v: number) =>
  p.kind === "Prints" && v === 1 ? 55 : p.amount;
export function lookup(key: string) {
  const [id, v] = key.split(":");
  const item = products.find((p) => p.id === id);
  if (!item || !/^\w+:\d$/.test(key) || !item.variants[Number(v)]) return;
  return {
    item,
    variant: item.variants[Number(v)],
    unit: total(item, Number(v)),
  };
}
export function Art({ item }: { item: Item }) {
  return item.cell === undefined ? (
    <img src={item.image} alt={item.title} />
  ) : (
    <div
      className="merchArt"
      role="img"
      aria-label={item.title}
      style={{
        backgroundImage: "url(/" + item.image + ".jpg)",
        backgroundPosition:
          (item.cell % 2 ? "100%" : "0") +
          " " +
          (item.cell >= 2 ? "100%" : "0"),
      }}
    />
  );
}
export function Cards({ items }: { items: Item[] }) {
  return (
    <div className="cards">
      {items.map((p) => (
        <Link className="card" key={p.id} href={"/shop/?item=" + p.id}>
          <div className="art">
            <Art item={p} />
          </div>
          <div className="row">
            <h3>{p.title}</h3>
            <span>${p.amount}</span>
          </div>
          <small>{p.kind}</small>
        </Link>
      ))}
    </div>
  );
}
