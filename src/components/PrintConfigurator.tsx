"use client";

import { useState } from "react";
import { formatPrice, type Artwork } from "@/lib/artworks";
import {
  framings,
  printPrice,
  printSizes,
  printTypes,
  type Framing,
  type PrintSize,
  type PrintType,
} from "@/lib/prints";
import { whatsappLink } from "@/lib/site";

function Options<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="m-0 border-0 border-t border-line p-0 pt-6">
      <legend className="mb-1 p-0 font-display text-[20px]">{legend}</legend>
      <div className="mt-3 grid gap-3">
        {options.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-3 text-[15px]">
            <input
              type="radio"
              name={legend}
              checked={value === o}
              onChange={() => onChange(o)}
              className="h-[18px] w-[18px] cursor-pointer accent-[#4a342a]"
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Pick a print type, size and framing; the price follows the choice. */
export function PrintConfigurator({ artwork }: { artwork: Artwork }) {
  const [type, setType] = useState<PrintType>(printTypes[0]);
  const [size, setSize] = useState<PrintSize>(printSizes[0]);
  const [framing, setFraming] = useState<Framing>(framings[0]);

  const price = printPrice(type, size, framing);

  const message = [
    `Hello Azeezarts, I would like to order an art print.`,
    ``,
    `Artwork: ${artwork.title}`,
    `Print type: ${type}`,
    `Size: ${size}`,
    `Framing: ${framing}`,
    `Price: ${price === null ? "please confirm" : formatPrice(price)}`,
  ].join("\n");

  return (
    <div className="grid gap-8">
      <Options legend="Print type" options={printTypes} value={type} onChange={setType} />
      <Options legend="Size" options={printSizes} value={size} onChange={setSize} />
      <Options legend="Framing" options={framings} value={framing} onChange={setFraming} />

      <div className="border-t border-line pt-6">
        <span className="micro text-muted">Price</span>
        <p className="mt-2 font-mono text-[24px]" aria-live="polite">
          {formatPrice(price)}
        </p>
      </div>

      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary w-full"
      >
        Order on WhatsApp
      </a>
    </div>
  );
}
