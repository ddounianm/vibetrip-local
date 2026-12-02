import { createStart, createCsrfMiddleware, createMiddleware } from "@tanstack/react-start";

import { renderErrorPage } from "./lib/error-page";

// Runs first in requestMiddleware so it also observes errors thrown by the middleware after it.
const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    // Errors carrying a statusCode are intentional responses (redirects, 404s): rethrow them so
    // Start can honour the status instead of downgrading every failure to a generic 500 page.
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
});

// requestMiddleware runs on every request; functionMiddleware only on server functions, where
// client sendContext is unvalidated input. Append to these arrays, never replace them.
export const startInstance = createStart(() => ({
  // errorMiddleware wraps csrfMiddleware: a CSRF rejection must reach the client as Start's own
  // 403 rather than being converted into the generic 500 page above.
  requestMiddleware: [errorMiddleware, csrfMiddleware],
}));
