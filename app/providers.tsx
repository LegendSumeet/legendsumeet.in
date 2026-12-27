"use client";

import { ThemeProvider } from "next-themes";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      enableSystem={true}
      attribute="class"
      scriptProps={{
        // The theme script only needs to execute from the server-rendered HTML.
        // Making it inert on the client avoids React 19's script-tag warning.
        type: typeof window === "undefined" ? undefined : "text/plain",
      }}
    >
      {children}
    </ThemeProvider>
  );
}
