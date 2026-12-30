async function loadDashboard(){
 try{
  const [s,reports]=await Promise.all([api(API+"/stats"),api(API)]);
  ["total","open","assigned","repaired","review","recurring"].forEach(k=>document.getElementById(k).textContent=s[k]??0);
  const rows=reports.slice(0,7).map(r=>`<tr><td><a class="text-link" href="track.html?id=${encodeURIComponent(r.complaintId)}">${safe(r.complaintId)}</a></td><td>${safe(r.roadName)}, ${safe(r.city)}</td><td>${safe(r.category)}</td><td>${safe(r.severity)}</td><td>${statusBadge(r.status)}</td></tr>`).join("");
  document.getElementById("recentRows").innerHTML=rows||'<tr><td colspan="5" class="empty">No reports yet. Submit a road damage report to begin.</td></tr>';
  document.getElementById("exportCsv").onclick=()=>{const csv=["Complaint ID,Road,City,Category,Severity,Status,Date",...reports.map(r=>[r.complaintId,r.roadName,r.city,r.category,r.severity,r.status,formatDate(r.createdAt)].map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(","))].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="roadwatch-reports.csv";a.click();URL.revokeObjectURL(a.href)};
 }catch(e){document.getElementById("recentRows").innerHTML=`<tr><td colspan="5">${safe(e.message)}. Start MongoDB and the server.</td></tr>`}
}loadDashboard();