import app from "../backend/node-service/src/app.js";

export default function handler(req, res) {
  const forwardedPath = req.query?.__vercel_path;

  if (typeof forwardedPath === "string") {
    const requestUrl = new URL(req.url || "/", "http://vercel.local");
    const query = new URLSearchParams(requestUrl.search);
    query.delete("__vercel_path");

    const apiPath = forwardedPath.replace(/^\/+|\/+$/g, "");
    req.url = `/api/${apiPath}${query.size ? `?${query}` : ""}`;
  }

  return app(req, res);
}
