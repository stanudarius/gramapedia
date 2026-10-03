import { getAccountSession, type AccountDatabase } from "./account-sessions";
import { authorizePaidAccess, type PaidAccessEnv } from "./paid-access";

export interface CourseLessonEnv extends PaidAccessEnv {
  ACCOUNTS?: AccountDatabase;
  COURSE_CONTENT?: {
    get(key: string): Promise<{ body: ReadableStream } | null>;
  };
}

const slug = "[a-z0-9]+(?:-[a-z0-9]+)*";
const lessonPath = new RegExp(`^/api/cursuri/(${slug})/lectii/(${slug})/?$`);

function lessonResponse(status: number, body: BodyInit | null = null, headers?: HeadersInit): Response {
  const responseHeaders = new Headers(headers);
  responseHeaders.set("Cache-Control", "private, no-store");
  responseHeaders.set("X-Robots-Tag", "noindex, nofollow");
  responseHeaders.set("X-Content-Type-Options", "nosniff");
  return new Response(body, { status, headers: responseHeaders });
}

export async function serveCourseLesson(
  request: Request,
  pathname: string,
  env: CourseLessonEnv,
): Promise<Response> {
  const route = lessonPath.exec(pathname);
  if (!route || route[1].length > 64 || route[2].length > 64 ||
      !env.COURSE_CONTENT || !env.PAID_ACCESS_ISSUER || !env.PAID_ACCESS_PUBLIC_KEY) {
    return lessonResponse(404);
  }
  if (request.method !== "GET") return lessonResponse(405, null, { Allow: "GET" });

  const [, course, lesson] = route;
  try {
    const account = env.ACCOUNTS ? await getAccountSession(request, env.ACCOUNTS) : null;
    if (env.ACCOUNTS && !account) return lessonResponse(401);
    const access = await authorizePaidAccess(request, env, `course:${course}`, account?.id);
    if (access === "unauthenticated") return lessonResponse(401);
    if (access === "forbidden") return lessonResponse(403);
    if (access === "unavailable") return lessonResponse(503);

    const object = await env.COURSE_CONTENT.get(`${course}/lectii/${lesson}.md`);
    return object
      ? lessonResponse(200, object.body, { "Content-Type": "text/plain; charset=utf-8" })
      : lessonResponse(404);
  } catch {
    return lessonResponse(503);
  }
}
