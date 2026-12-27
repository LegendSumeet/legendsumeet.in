import { hasLanguage, Refractor, registerLanguage } from "react-refractor";
import js from "refractor/javascript";
import ts from "refractor/typescript";
import tsx from "refractor/tsx";
import jsx from "refractor/jsx";
import sql from "refractor/sql";
import bash from "refractor/bash";
import markdown from "refractor/markdown";
import css from "refractor/css";
import scss from "refractor/scss";
import python from "refractor/python";
import mermaid from "refractor/mermaid";
import html from "refractor/markup";
import yaml from "refractor/yaml";
import graphql from "refractor/graphql";
import json from "refractor/json";
import java from "refractor/java";
import Clipoboard from "./Clipoboard";

// Register grammars with react-refractor's current API. Function.bind does not
// register grammars and leaves every language unavailable to highlight().
[
  js,
  ts,
  jsx,
  tsx,
  sql,
  bash,
  markdown,
  css,
  scss,
  python,
  mermaid,
  html,
  yaml,
  graphql,
  json,
  java,
].forEach(registerLanguage);

type codeTypes = {
  value: {
    code?: string | null;
    language?: string | null;
    filename?: string | null;
  };
};

export default function CodeBlock({ value }: codeTypes) {
  const code = typeof value.code === "string" ? value.code : "";
  const languageAliases: Record<string, string> = {
    bash: "bash",
    css: "css",
    graphql: "graphql",
    html: "markup",
    java: "java",
    javascript: "js",
    js: "js",
    json: "json",
    markdown: "markdown",
    md: "markdown",
    mermaid: "mermaid",
    py: "python",
    python: "python",
    scss: "scss",
    sql: "sql",
    ts: "ts",
    tsx: "tsx",
    typescript: "ts",
    yaml: "yaml",
  };
  const language = languageAliases[value.language?.toLowerCase() ?? ""];

  return (
    <div className="my-6">
      <div className="flex items-center justify-between bg-zinc-50 dark:bg-[#141414] border dark:border-zinc-800 border-zinc-200 rounded-t-lg px-4 py-3 translate-y-2">
        {value.filename && <p className="text-sm">{value.filename}</p>}
        <Clipoboard content={code} />
      </div>
      {language && hasLanguage(language) ? (
        <Refractor
          language={language}
          value={code}
          className="text-sm border-x border-b dark:border-zinc-800 border-zinc-200 rounded-b-lg tracking-normal"
        />
      ) : (
        <pre className="overflow-x-auto rounded-b-lg border-x border-b border-zinc-200 p-4 text-sm tracking-normal dark:border-zinc-800">
          <code>{code}</code>
        </pre>
      )}
    </div>
  );
}
