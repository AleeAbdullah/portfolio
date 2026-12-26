"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";

const stages = [
  { title: "Leads", caption: "Leads arrive from Salesforce and go to contractors by territory." },
  { title: "Measurements", caption: "Order a report, upload one for AI to read, or enter roof areas by pitch." },
  { title: "Quotes", caption: "Measurements become a material list with waste, bundles and accessories." },
  { title: "Pricing", caption: "Ask distributors for pricing, or apply a pricebook they've shared." },
  { title: "Proposals", caption: "One server calculation keeps the preview, PDF and totals matched.", post: true },
  { title: "Orders", caption: "Request an order from a priced quote and follow its status." },
];

// The flagship's workflow as vertical tabs, opening on the first stage.
export default function FlagshipStages({ post }: { post?: string | null }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const id = useId();
  const stage = stages[active];

  const select = (index: number) => {
    const next = (index + stages.length) % stages.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const moves: Record<string, number> = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: stages.length - 1 };
    if (!(event.key in moves)) return;
    event.preventDefault();
    select(moves[event.key]);
  };

  return (
    <div className="hm-stages">
      <div className="hm-stage-list" role="tablist" aria-label="Inside the portal" aria-orientation="vertical" onKeyDown={onKeyDown}>
        {stages.map((item, index) => (
          <button
            key={item.title}
            ref={(node) => { tabs.current[index] = node; }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-selected={index === active}
            aria-controls={`${id}-panel`}
            tabIndex={index === active ? 0 : -1}
            className="hm-stage"
            onClick={() => setActive(index)}
          >
            <span className="hm-stage-n">{String(index + 1).padStart(2, "0")}</span>
            <span className="hm-stage-t">{item.title}</span>
          </button>
        ))}
      </div>
      <div className="hm-stage-pane" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`}>
        <p className="hm-stage-top">
          <span className="hm-meta">{String(active + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}</span>
        </p>
        <p className="hm-stage-big">{stage.title}</p>
        <p className="hm-stage-cap">{stage.caption}</p>
        {stage.post && post && <Link href={`/blog/${post}`} className="hm-inline">How the money works →</Link>}
        <div className="hm-stage-bar" aria-hidden>
          {stages.map((item, index) => <span key={item.title} data-on={index <= active || undefined} />)}
        </div>
      </div>
    </div>
  );
}
