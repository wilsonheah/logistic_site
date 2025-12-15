import Link from "next/link";

const plans = [
  {
    name: "Starter (B2C)",
    price: "From $X",
    subtitle: "Small parcels / personal orders",
    features: [
      "Basic consolidation",
      "Simple WhatsApp updates",
      "Delivery arrangement guidance",
      "Best for 1-off shipments",
    ],
  },
  {
    name: "Business (SME)",
    price: "From $X / shipment",
    subtitle: "For SMEs importing regularly",
    features: [
      "Consolidation + scheduling",
      "Basic QC check option",
      "Priority support",
      "Best for monthly orders",
    ],
    highlight: true,
  },
  {
    name: "Custom (Bulk / Special)",
    price: "Quote",
    subtitle: "Large / bulky / special handling",
    features: [
      "Custom routing & timeline",
      "Repack / pallet / staging option",
      "Insurance guidance",
      "Best for bulky or urgent loads",
    ],
  },
];

const faqs = [
  {
    q: "Why is pricing “From $X”?",
    a: "Logistics cost depends on route, size/weight, item category, and delivery location. We quote fast on WhatsApp once we have basic details.",
  },
  {
    q: "What details do you need for a quote?",
    a: "Route (China→SG / SG↔MY), item type, estimated weight/size, value of goods (if any), and delivery postcode.",
  },
  {
    q: "Do you handle customs?",
    a: "We can guide documentation and declaration. Final requirements depend on item category and shipment method.",
  },
];

export default function PricingPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Pricing</h1>
        <p className="text-gray-600">
          Transparent packages for both B2C and SMEs. For exact cost, message us and we’ll quote quickly.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/services"
            className="rounded-lg border px-4 py-2 text-sm hover:bg-gray-50"
          >
            View Services
          </Link>
          <a
            href="https://wa.me/65XXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-black px-4 py-2 text-sm text-white hover:opacity-90"
          >
            WhatsApp for Quote
          </a>
        </div>

        <p className="text-xs text-gray-500">
          Replace <span className="font-mono">65XXXXXXXX</span> with your real number (digits only).
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={[
              "rounded-2xl border p-5",
              p.highlight ? "border-black shadow-sm" : "",
            ].join(" ")}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{p.name}</h2>
                <p className="mt-1 text-sm text-gray-600">{p.subtitle}</p>
              </div>
              {p.highlight && (
                <span className="rounded-full bg-black px-2 py-1 text-xs text-white">
                  Popular
                </span>
              )}
            </div>

            <div className="mt-4 text-2xl font-bold">{p.price}</div>

            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2">
                  <span className="mt-[2px]">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5">
              <a
                href="https://wa.me/65XXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className={[
                  "inline-flex w-full items-center justify-center rounded-lg px-4 py-2 text-sm",
                  p.highlight
                    ? "bg-black text-white hover:opacity-90"
                    : "border hover:bg-gray-50",
                ].join(" ")}
              >
                Get Quote
              </a>
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="text-lg font-semibold">FAQ</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((item) => (
            <div key={item.q}>
              <div className="font-medium">{item.q}</div>
              <div className="mt-1 text-sm text-gray-600">{item.a}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
