const API = "/api/reports";
async function api(url, options={}) {
  const response = await fetch(url, { headers: {"Content-Type":"application/json"}, ...options });
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(data.message || "Request failed");
  return data;
}
function statusBadge(status) {
  return `<span class="status ${status.replaceAll(" ","-")}">${status}</span>`;
}
function safe(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function formatDate(value) { return value ? new Date(value).toLocaleDateString() : "—"; }
