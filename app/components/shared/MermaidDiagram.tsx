"use client";

import { useEffect, useId, useState } from "react";

type MermaidDiagramProps = {
  code: string;
  title?: string;
};

export default function MermaidDiagram({ code, title }: MermaidDiagramProps) {
  const reactId = useId();
  const diagramId = `case-study-diagram-${reactId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [svg, setSvg] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => setTheme(root.classList.contains("dark") ? "dark" : "light");
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function renderDiagram() {
      setError(false);
      setSvg(null);

      try {
        const { default: mermaid } = await import("mermaid");
        const dark = theme === "dark";

        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: {
            background: "transparent",
            primaryColor: dark ? "#10261c" : "#ecfdf5",
            primaryTextColor: dark ? "#f4f4f5" : "#18181b",
            primaryBorderColor: "#0cce6b",
            lineColor: "#0cce6b",
            secondaryColor: dark ? "#18181b" : "#f4f4f5",
            secondaryTextColor: dark ? "#e4e4e7" : "#27272a",
            tertiaryColor: dark ? "#052e1a" : "#f0fdf4",
            tertiaryTextColor: dark ? "#f4f4f5" : "#18181b",
            clusterBkg: dark ? "#18181b" : "#fafafa",
            clusterBorder: dark ? "#3f3f46" : "#d4d4d8",
            edgeLabelBackground: dark ? "#18181b" : "#ffffff",
            fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif",
          },
        });

        const result = await mermaid.render(diagramId, code.trim());
        if (!cancelled) setSvg(result.svg);
      } catch {
        if (!cancelled) setError(true);
      }
    }

    void renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [code, diagramId, theme]);

  const diagramFormat = /^sequenceDiagram\b/m.test(code)
    ? "Sequence diagram"
    : /^(flowchart|graph)\b/m.test(code)
      ? "Workflow diagram"
      : "System diagram";
  const diagramTitle = title || diagramFormat;

  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white/75 dark:border-zinc-800 dark:bg-zinc-950/50">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800 sm:px-5">
        <span className="text-sm font-semibold text-zinc-800 dark:text-zinc-100">{diagramTitle}</span>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary-color">
          {diagramFormat}
        </span>
      </figcaption>

      <div className="min-h-40 overflow-x-auto px-3 py-5 sm:px-6 sm:py-7">
        {svg ? (
          <div
            role="img"
            aria-label={diagramTitle}
            className="mx-auto flex min-w-[22rem] justify-center [&_svg]:h-auto [&_svg]:max-w-full"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
        ) : error ? (
          <div role="status" className="mx-auto max-w-2xl rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 text-sm leading-6 text-zinc-600 dark:text-zinc-300">
            The diagram could not be rendered. The step-by-step workflow is listed above.
          </div>
        ) : (
          <div role="status" aria-label="Rendering system diagram" className="mx-auto h-28 max-w-2xl animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-900" />
        )}
      </div>
    </figure>
  );
}
