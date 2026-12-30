document.getElementById("reportForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget;const data=Object.fromEntries(new FormData(form));["latitude","longitude"].forEach(k=>data[k]=data[k]?Number(data[k]):undefined);
 const msg=document.getElementById("formMessage");msg.textContent="Submitting…";
 try{const r=await api(API,{method:"POST",body:JSON.stringify(data)});msg.textContent=`Report submitted successfully. Your complaint ID is ${r.complaintId}. Save this ID to track your report.`;form.reset()}
 catch(err){msg.textContent=err.message}
});