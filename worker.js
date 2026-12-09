// Finanças sync Worker — stores one JSON document per family code in KV.
// Family code is the shared secret: anyone who knows the code can read/write
// that family's items. No passwords or personal data are stored here.
// Endpoints:
//   GET    /api/health
//   GET    /api/family/XXXX-XXXX        -> {code, name, items, events, updatedAt} or 404
//   PUT    /api/family/XXXX-XXXX        -> body {name, items, events}, upserts
//   DELETE /api/family/XXXX-XXXX        -> deletes the family document

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, PUT, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
  };
}

function jsonResponse(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ "Content-Type": "application/json" }, corsHeaders()),
  });
}

function validCode(code) {
  return /^[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code || "");
}

function cleanItems(items) {
  if (!Array.isArray(items)) return [];
  return items.slice(0, 500).map(function (i) {
    return {
      id: String(i.id || "").slice(0, 64),
      familyCode: String(i.familyCode || "").slice(0, 16),
      type: ["conta", "emprestimo", "cartao"].indexOf(i.type) >= 0 ? i.type : "conta",
      title: String(i.title || "").slice(0, 200),
      value: typeof i.value === "number" && isFinite(i.value) ? i.value : 0,
      due: String(i.due || "").slice(0, 10),
      note: String(i.note || "").slice(0, 500),
      paid: !!i.paid,
      addedBy: String(i.addedBy || "").slice(0, 100),
      paidBy: String(i.paidBy || "").slice(0, 100),
      createdAt: String(i.createdAt || "").slice(0, 10),
      company: String(i.company || "").slice(0, 200),
      category: String(i.category || "").slice(0, 100),
      recurrence: String(i.recurrence || "").slice(0, 50),
      barcode: String(i.barcode || "").slice(0, 500),
      interest: String(i.interest || "").slice(0, 50),
      last4: String(i.last4 || "").slice(0, 4),
      closeDay: String(i.closeDay || "").slice(0, 2),
      limit: typeof i.limit === "number" && isFinite(i.limit) ? i.limit : null,
      totalValue: typeof i.totalValue === "number" && isFinite(i.totalValue) ? i.totalValue : null,
      cur: typeof i.cur === "number" && isFinite(i.cur) ? i.cur : 1,
      tot: typeof i.tot === "number" && isFinite(i.tot) ? i.tot : 1,
    };
  });
}

function cleanEvents(events) {
  if (!Array.isArray(events)) return [];
  return events.slice(0, 100).map(function (e) {
    return {
      id: String(e.id || "").slice(0, 64),
      text: String(e.text || "").slice(0, 300),
      by: String(e.by || "").slice(0, 100),
      at: String(e.at || "").slice(0, 100),
    };
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders() });
    }
    var url = new URL(request.url);
    var path = url.pathname;

    if (path === "/api/health") {
      return jsonResponse({ ok: true });
    }

    var m = path.match(/^\/api\/family\/([A-Za-z0-9-]+)$/);
    if (!m) {
      return jsonResponse({ error: "not_found" }, 404);
    }
    var code = m[1].toUpperCase();
    if (!validCode(code)) {
      return jsonResponse({ error: "invalid_code" }, 400);
    }
    var key = "family:" + code;

    if (request.method === "GET") {
      var raw = await env.FAMILIES.get(key);
      if (!raw) return jsonResponse({ found: false, code: code }, 404);
      var doc;
      try { doc = JSON.parse(raw); } catch (e) { return jsonResponse({ error: "corrupt" }, 500); }
      return jsonResponse({ found: true, code: code, name: doc.name || "", items: doc.items || [], events: doc.events || [], updatedAt: doc.updatedAt || 0 });
    }

    if (request.method === "PUT") {
      var body;
      try { body = await request.json(); } catch (e) { return jsonResponse({ error: "invalid_json" }, 400); }
      var doc = {
        code: code,
        name: String(body.name || "").slice(0, 200),
        items: cleanItems(body.items),
        events: cleanEvents(body.events),
        updatedAt: Date.now(),
      };
      await env.FAMILIES.put(key, JSON.stringify(doc));
      return jsonResponse({ ok: true, code: code, updatedAt: doc.updatedAt });
    }

    if (request.method === "DELETE") {
      await env.FAMILIES.delete(key);
      return jsonResponse({ ok: true, code: code });
    }

    return jsonResponse({ error: "method_not_allowed" }, 405);
  },
};
