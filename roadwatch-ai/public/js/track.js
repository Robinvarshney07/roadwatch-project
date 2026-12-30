const params=new URLSearchParams(location.search);if(params.get("id"))document.getElementById("complaintId").value=params.get("id");
document.getElementById("trackForm").addEventListener("submit",async e=>{
 e.preventDefault();const id=document.getElementById("complaintId").value.trim();const out=document.getElementById("trackResult");out.innerHTML="Searching…";
 try{const r=await api(API+"/"+encodeURIComponent(id));out.innerHTML=`<div class="road-item"><div><strong>${safe(r.complaintId)} · ${safe(r.roadName)}, ${safe(r.city)}</strong><small>${safe(r.category)} · ${safe(r.severity)} severity</small></div>${statusBadge(r.status)}</div><h2 style="margin-top:22px">Public milestones</h2><div class="timeline">${(r.milestones||[]).map(m=>`<div class="timeline-item"><strong>${safe(m.title)}</strong><small>${formatDate(m.date)} · ${safe(m.note||"")}</small></div>`).join("")}</div>`}
 catch(err){out.innerHTML=`<p class="empty">${safe(err.message)}</p>`}
});