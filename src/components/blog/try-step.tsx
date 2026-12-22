"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import "@/lib/maplibre-worker";

import { useEffect, useState, type ReactNode } from "react";
import { Layer, Map as MapGL, Source, type LayerProps, type SourceProps } from "react-map-gl/maplibre";
import type { LayerSpecification, SourceSpecification } from "maplibre-gl";
import { MapLoading } from "@/components/registry/map-loading";
import { pickKeys } from "@/lib/pick-keys";

// One step of the "Portolan in 10 minutes" tutorial.
//
// Each step fetches one real file from a public catalog and shows it. The
// reader presses the button, so the result is their own action, not a
// recording. The text is English only, like every tutorial body, and the
// figure stays dir="ltr" like the other figures.
//
// Kinds:
// - "json": fetch a STAC file and show only the `keys` the step talks about.
// - "text": fetch a Markdown file and show its first `lines` lines.
// - "map": draw a tileset from tiles.portolan-sdi.org on the Portolan basemap.

type Step =
  | { kind: "json"; src: string; keys: string[] }
  | { kind: "text"; src: string; lines?: number }
  | { kind: "map"; style: string; bounds: [number, number, number, number] };

type StepProps = Step & {
  /** The button text, such as "Open catalog.json". */
  action: string;
  /** The line under the result: what the reader should notice. */
  notice?: ReactNode;
};

const BASEMAP = "https://tiles.portolan-sdi.org/basemaps/styles/portolan-light.json";

export function TryStep(props: StepProps) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "failed">("idle");
  const [body, setBody] = useState("");

  async function run() {
    if (props.kind === "map") {
      setState("done");
      return;
    }
    setState("loading");
    try {
      const response = await fetch(props.src);
      if (!response.ok) throw new Error(String(response.status));
      if (props.kind === "json") {
        setBody(JSON.stringify(pickKeys(await response.json(), props.keys), null, 2));
      } else {
        const lines = (await response.text()).split("\n");
        setBody(lines.slice(0, props.lines ?? 30).join("\n"));
      }
      setState("done");
    } catch {
      setState("failed");
    }
  }

  return (
    <figure dir="ltr" className="mt-6 mb-8 border border-p-line bg-p-paper">
      <div className="flex flex-wrap items-center gap-3 border-b border-p-line px-4 py-3">
        <button
          type="button"
          onClick={run}
          disabled={state === "loading"}
          className="cursor-pointer border-b-2 border-p-line text-body font-semibold text-p-ink transition-colors hover:border-p-primary hover:text-p-primary disabled:cursor-wait"
        >
          {props.action}
        </button>
        {props.kind !== "map" && (
          <a href={props.src} className="text-small text-p-ink-3 underline-offset-2 hover:underline">
            {props.src.split("/").slice(-2).join("/")}
          </a>
        )}
      </div>
      <div aria-live="polite">
        {state === "loading" && <p className="px-4 py-3 text-small text-p-ink-3">Loading…</p>}
        {state === "failed" && (
          <p className="px-4 py-3 text-small text-p-ink-2">
            The file did not load. Open the link above to read it in a new tab.
          </p>
        )}
        {state === "done" && props.kind !== "map" && (
          <pre className="max-h-96 overflow-auto bg-p-code-bg px-4 py-3 font-mono text-small leading-[1.55] whitespace-pre-wrap break-words">
            {body}
          </pre>
        )}
        {state === "done" && props.kind === "map" && <StepMap style={props.style} bounds={props.bounds} />}
      </div>
      {state === "done" && props.notice && (
        <figcaption className="border-t border-p-line px-4 py-3 text-small leading-[1.55] text-p-ink-2">
          {props.notice}
        </figcaption>
      )}
    </figure>
  );
}

function StepMap({ style, bounds }: { style: string; bounds: [number, number, number, number] }) {
  const [layerStyle, setLayerStyle] = useState<{ sources: Record<string, SourceSpecification>; layers: LayerSpecification[] } | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(style)
      .then((r) => r.json())
      .then(setLayerStyle)
      .catch(() => setLayerStyle({ sources: {}, layers: [] }));
  }, [style]);

  return (
    <div className="relative h-80">
      {layerStyle && (
        <MapGL
          mapStyle={BASEMAP}
          initialViewState={{ bounds, fitBoundsOptions: { padding: 24 } }}
          onLoad={() => setLoaded(true)}
          style={{ width: "100%", height: "100%" }}
        >
          {/* The collection's own style, drawn on top of the basemap. */}
          {Object.entries(layerStyle.sources).map(([id, source]) => (
            <Source key={id} id={id} {...(source as SourceProps)}>
              {layerStyle.layers
                .filter((layer) => "source" in layer && layer.source === id)
                .map((layer) => (
                  <Layer key={layer.id} {...(layer as LayerProps)} />
                ))}
            </Source>
          ))}
        </MapGL>
      )}
      {!loaded && (
        <div className="absolute inset-0 grid place-items-center bg-p-paper">
          <MapLoading label="Loading the map…" />
        </div>
      )}
    </div>
  );
}
