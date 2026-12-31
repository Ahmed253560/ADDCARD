const corsHeaders = (origin) => ({
  "Access-Control-Allow-Origin": origin || "null",
  "Access-Control-Allow-Methods": "GET,POST,PATCH,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type,Authorization",
  "Vary": "Origin"
});
function json(data,status=200,headers={}) {
  return new Response(JSON.stringify(data),{status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store",...headers}});
}
function clean(value,max=120) {
  return String(value ?? "").trim().replace(/[<>]/g,"").slice(0,max);
}
function allowedOrigin(request,env) {
  const origin=request.headers.get("Origin") || "";
  const allowed=(env.ALLOWED_ORIGIN || "").split(",").map(x=>x.trim()).filter(Boolean);
  return allowed.includes(origin) ? origin : "";
}
async function hashIp(ip) {
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest)).map(b=>b.toString(16).padStart(2,"0")).join("");
}
function isAdmin(request,env) {
  const expected=env.ADMIN_TOKEN || "";
  const supplied=(request.headers.get("Authorization") || "").replace(/^Bearer\s+/i,"");
  return expected.length>=32 && supplied.length===expected.length && supplied===expected;
}
export default {
 async fetch(request,env) {
  const origin=allowedOrigin(request,env), cors=corsHeaders(origin);
  if(request.method==="OPTIONS") {
   if(!origin) return new Response(null,{status:403});
   return new Response(null,{status:204,headers:cors});
  }
  if(!origin) return json({error:"Origin not allowed"},403,cors);
  const url=new URL(request.url);
  if(url.pathname==="/api/health" && request.method==="GET") return json({ok:true,service:"AHMED STORE API"},200,cors);
  if(url.pathname==="/api/orders" && request.method==="POST") {
   let body; try { body=await request.json(); } catch { return json({error:"Invalid JSON"},400,cors); }
   const app=clean(body.app,40), pack=clean(body.package,100), uid=clean(body.uid,100), region=clean(body.region,60), note=clean(body.note,250);
   const apps=["Likee","TikTok","SoulChill","Yalla","BIGO LIVE","Poppo Live","WePlay","Hago","تطبيق آخر"];
   if(!apps.includes(app) || !pack || !uid) return json({error:"App, package and UID are required"},400,cors);
   const ip=request.headers.get("CF-Connecting-IP") || "unknown";
   const ipHash=await hashIp(ip);
   const recent=await env.DB.prepare("SELECT COUNT(*) AS n FROM orders WHERE ip_hash=? AND created_at >= datetime('now','-10 minutes')").bind(ipHash).first();
   if((recent?.n || 0)>=5) return json({error:"Too many requests. Try again later."},429,cors);
   const id=crypto.randomUUID();
   await env.DB.prepare("INSERT INTO orders (id,app,package,uid,region,note,status,ip_hash) VALUES (?,?,?,?,?,?,?,?)")
    .bind(id,app,pack,uid,region,note,"new",ipHash).run();
   return json({ok:true,id,message:"Order received for manual review. No payment was taken."},201,cors);
  }
  if(url.pathname==="/api/admin/orders" && request.method==="GET") {
   if(!isAdmin(request,env)) return json({error:"Unauthorized"},401,cors);
   const rows=await env.DB.prepare("SELECT id,app,package,uid,region,note,status,created_at FROM orders ORDER BY created_at DESC LIMIT 200").all();
   return json({orders:rows.results || []},200,cors);
  }
  const match=url.pathname.match(/^\/api\/admin\/orders\/([0-9a-f-]+)$/i);
  if(match && request.method==="PATCH") {
   if(!isAdmin(request,env)) return json({error:"Unauthorized"},401,cors);
   let body; try { body=await request.json(); } catch { return json({error:"Invalid JSON"},400,cors); }
   const status=clean(body.status,20);
   if(!["new","checking","completed","cancelled"].includes(status)) return json({error:"Invalid status"},400,cors);
   const result=await env.DB.prepare("UPDATE orders SET status=? WHERE id=?").bind(status,match[1]).run();
   if(!result.meta?.changes) return json({error:"Order not found"},404,cors);
   return json({ok:true},200,cors);
  }
  return json({error:"Not found"},404,cors);
 }
};
