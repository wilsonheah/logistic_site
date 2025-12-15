export default function ContactPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <h1 className="text-3xl font-bold">Contact / Get a Quote</h1>
        <p className="text-gray-600">
          Send us the details below and we’ll reply on WhatsApp with a quote.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border p-5">
          <h2 className="text-lg font-semibold">Fastest: WhatsApp</h2>
          <p className="mt-2 text-sm text-gray-600">
            Include: route, item type, estimated weight/size, value (if any), and delivery postcode.
          </p>

          <a
            href="https://wa.me/65XXXXXXXX"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex rounded-lg bg-black px-4 py-2 text-sm text-white hover:opacity-90"
          >
            WhatsApp us
          </a>

          <p className="mt-2 text-xs text-gray-500">
            Replace <span className="font-mono">65XXXXXXXX</span> with your real number.
          </p>
        </div>

        <div className="rounded-2xl border p-5">
          <h2 className="text-lg font-semibold">Quote checklist</h2>
          <ul className="mt-3 space-y-2 text-sm text-gray-700">
            <li>• Route: China→SG / SG→MY / MY→SG</li>
            <li>• Item category: electrical / home / others</li>
            <li>• Size & weight: estimate ok</li>
            <li>• Quantity</li>
            <li>• Delivery postal code</li>
            <li>• Deadline (if urgent)</li>
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border p-5">
        <h2 className="text-lg font-semibold">Email (optional)</h2>
        <p className="mt-2 text-sm text-gray-600">
          If you prefer email, send the same details to:{" "}
          <span className="font-mono">youremail@example.com</span>
        </p>
      </section>
    </div>
  );
}
