import http from "node:http";
import { config } from "./config/env.js";
import {
  evaluateCommentTrigger,
  listWorkflows,
  registerWaitlist,
} from "./routes/workflows.js";

/**
 * Send a JSON response with CORS headers.
 * @param {http.ServerResponse} res
 * @param {number} statusCode
 * @param {unknown} payload
 */
function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": config.allowedOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

/**
 * Read and parse a JSON request body safely.
 * @param {http.IncomingMessage} req
 * @returns {Promise<Record<string, unknown>>}
 */
function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      if (!chunks.length) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("Invalid JSON payload"));
      }
    });
    req.on("error", reject);
  });
}

/**
 * Create the INSTA_AUTOMATION HTTP API server.
 */
export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

    if (req.method === "OPTIONS") {
      sendJson(res, 204, {});
      return;
    }

    if (req.method === "GET" && url.pathname === "/health") {
      sendJson(res, 200, { status: "ok", service: "insta-automation-backend" });
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/workflows") {
      const result = listWorkflows();
      sendJson(res, result.status, result.body);
      return;
    }

    if (req.method === "GET" && url.pathname === "/api/webhooks/instagram") {
      const mode = url.searchParams.get("hub.mode");
      const token = url.searchParams.get("hub.verify_token");
      const challenge = url.searchParams.get("hub.challenge") || "";
      if (mode === "subscribe" && token === config.metaVerifyToken) {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end(challenge);
      } else {
        sendJson(res, 403, { error: "Webhook verification failed" });
      }
      return;
    }

    if (req.method === "POST") {
      try {
        const body = await readJsonBody(req);
        if (url.pathname === "/api/webhooks/instagram") {
          const result = evaluateCommentTrigger(body);
          sendJson(res, result.status, result.body);
          return;
        }
        if (url.pathname === "/api/waitlist") {
          const result = registerWaitlist(body);
          sendJson(res, result.status, result.body);
          return;
        }
      } catch (err) {
        sendJson(res, 400, { error: err.message });
        return;
      }
    }

    sendJson(res, 404, { error: "Route not found" });
  });
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const server = createServer();
  server.listen(config.port, () => {
    console.log(`INSTA_AUTOMATION backend listening on http://localhost:${config.port}`);
  });
}
