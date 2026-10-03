import { accountsAvailable, handleAccounts, type AccountEnv } from "./lib/accounts/accounts";
import { serveCourseLesson, type CourseLessonEnv } from "./lib/accounts/course-lessons";

interface Env extends AccountEnv, CourseLessonEnv {
  ASSETS: {
    fetch: typeof fetch;
  };
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Normalize legacy and canonical URLs in one permanent redirect.
    const originalUrl = url.toString();
    // The zone enforces HTTPS; keeping that at the edge also permits local HTTP tests.
    if (url.hostname === "www.gramapedia.ro") {
      url.hostname = "gramapedia.ro";
      url.protocol = "https:";
    }
    if (/^\/api\/cont(?:\/|$)/.test(url.pathname)) {
      if (url.toString() !== originalUrl) return Response.redirect(url.toString(), 301);
      return handleAccounts(request, url, env);
    }
    if (/^\/cont(?:\/|$)/.test(url.pathname) && !accountsAvailable(env, url)) {
      // Any address without a file gets the 404 page of the site.
      return env.ASSETS.fetch(new Request(new URL("/cont/indisponibil/", url), request));
    }
    if (/^\/api\/cursuri(?:\/|$)/.test(url.pathname)) {
      if (url.toString() !== originalUrl) return Response.redirect(url.toString(), 301);
      return serveCourseLesson(request, url.pathname, env);
    }
    if (/^\/teorie\/vocabular\/?$/.test(url.pathname)) {
      url.pathname = "/teorie/LEX-001/";
    }
    if (/^\/dileme\/dilema-coborat-jos\/?$/.test(url.pathname)) {
      url.pathname = "/dileme/pleonasm-coborat/";
    }
    if (/^\/dileme\/categorie\/?$/.test(url.pathname)) url.pathname = "/dileme/";
    if (!url.pathname.endsWith("/") && !url.pathname.split("/").pop()?.includes(".")) {
      url.pathname += "/";
    }
    if (url.toString() !== originalUrl) return Response.redirect(url.toString(), 301);

    return env.ASSETS.fetch(request);
  },
};

export default worker;
