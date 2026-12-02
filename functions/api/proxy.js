// Cloudflare Pages Function: Zero-CORS Proxy for Composio + Multi-Key Failover
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { targetUrl, method = "POST", headers = {}, payload = null } = body;
    const allowed = [
      "https://backend.composio.dev/",
      "https://connect.composio.dev/",
      "https://generativelanguage.googleapis.com/",
      "https://api.groq.com/",
      "https://openrouter.ai/api/",
      "https://api.github.com/"
    ];
    if (!targetUrl || !allowed.some((p) => targetUrl.startsWith(p))) {
      return new Response(JSON.stringify({ error: "Target URL not allowed" }), {
        status: 403,
        headers: { "Content-Type": "application/json" }
      });
    }
    const upstream = await fetch(targetUrl, {
      method,
      headers: { "Content-Type": "application/json", ...headers },
      body: payload ? JSON.stringify(payload) : undefined
    });
    const text = await upstream.text();
    // MCP servers need the session id back to the browser, so wrap those responses.
    if (targetUrl.indexOf("connect.composio.dev") !== -1) {
      return new Response(JSON.stringify({
        status: upstream.status,
        mcpSessionId: upstream.headers.get("mcp-session-id") || upstream.headers.get("Mcp-Session-Id") || "",
        contentType: upstream.headers.get("Content-Type") || "",
        body: text
      }), {
        status: 200,
        headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
      });
    }
    return new Response(text, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") || "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}

// GET/OPTIONS are not used by the app; answer cleanly instead of erroring.
export async function onRequestGet() {
  return new Response(JSON.stringify({ error: "Use POST" }), {
    status: 405,
    headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
  });
}
export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    }
  });
}
