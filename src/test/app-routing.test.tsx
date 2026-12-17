import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  const router = () => createRouter({ routeTree, context: { queryClient: new QueryClient() } });

  it("matches a page for / instead of falling back to not found", () => {
    const matches = router().matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  // The landing page's Try Demo button points here, so the editor must exist at this path.
  it("matches a page for /customize where the character editor lives", () => {
    const matches = router().matchRoutes("/customize");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each(["/mcp", "/.well-known/oauth-protected-resource", "/.lovable/oauth/consent"])("does not expose the removed agent endpoint %s", (path) => {
    expect(router().matchRoutes(path).at(-1)?.routeId).toBe(rootRouteId);
  });
});
