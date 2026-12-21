
const inst=["IIT Madras","Anna University","SRM University","VIT Chennai","Loyola College"];
const depts=["Computer Science","Physics","Biotechnology","Mechanical","Economics"];
const names=["Aarav Kumar","Divya Lakshmi","Karthik Raj","Meena Sundaram","Rohan Iyer","Priya Nair","Suresh Babu","Ananya Rao","Vikram Singh","Lakshmi Devi","Arjun Menon","Nisha Patel"];
const st=["Active","Active","Pending","Suspended"];
const mk=(role,n)=>Array.from({length:n},(_,i)=>({id:i+1,name:names[(i*5+role.length)%names.length],email:`user${i+1}@${role.toLowerCase()}.edu`,role,institution:inst[i%5],department:depts[(i+2)%5],orcid:`0000-000${i%9}-1234-56${10+i}`,papers:(i*3)%9+1,status:st[i%4]}));
const D={students:mk("Student",10),faculty:mk("Faculty",8),researchers:mk("Researcher",9),reviewers:mk("Reviewer",6).map((r,i)=>({...r,workload:(i*2)%7+1,turnaround:(i%4+3)+" days"})),
institutions:inst.map((n,i)=>({id:i+1,name:n,type:i%2?"Private":"Public",city:"Chennai",departments:5+i,members:120+i*45,admin:names[i],status:i==4?"Pending":"Active"})),
projects:["AI for Healthcare","Solar Cell Efficiency","Gene Editing Study","Smart Grid","Rural Economics","NLP for Tamil","Water Quality","Robotics Lab"].map((t,i)=>({id:i+1,title:t,lead:names[i],funder:["DST","UGC","ICMR","SERB"][i%4],members:3+i%5,status:["Ongoing","Completed","Draft","Ongoing"][i%4]})),
papers:["Deep Learning for Diagnosis","Perovskite Solar Panels","CRISPR Delivery Methods","Grid Load Forecasting","Microfinance Impact","Tamil Language Models","River Pollution Index","Swarm Robotics"].map((t,i)=>({id:i+1,title:t,author:names[i],doi:`10.5281/rh.${1000+i}`,visibility:["Public","Restricted","Embargoed","Public"][i%4],version:"v"+(i%3+1),status:["Approved","Review","Draft","Approved"][i%4]})),
subs:["Deep Learning for Diagnosis","Quantum Dots Review","Soil Microbiome","Edge AI Survey","Urban Heat Islands","Battery Recycling"].map((t,i)=>({id:i+1,title:t,author:names[i+2],date:`2026-12-${10+i}`,step:i%3,status:"Pending"})),
notifs:[["Submission","New paper submitted: Edge AI Survey",1],["User","3 new student registrations awaiting approval",1],["System","Backup completed successfully",0],["Submission","Reviewer Priya Nair accepted assignment",0],["User","Institution SRM University requested admin access",1]]};
const users=[...D.students,...D.faculty,...D.researchers,...D.reviewers].map((u,i)=>({...u,id:i+1}));
const pages=[["Dashboard Overview","overview","Main"],["User Management","users","People"],["Student Management","students","People"],["Faculty Management","faculty","People"],["Researcher Management","researchers","People"],["Reviewer Management","reviewers","People"],["Institution Management","institutions","Content"],["Research Project Management","projects","Content"],["Research Paper Management","papers","Content"],["Submission & Approval","submissions","Content"],["Reports & Analytics","reports","System"],["Notifications","notifications","System"],["System Settings","settings","System"],["Admin Profile","profile","System"]];
const $=s=>document.querySelector(s),view=$("#view");
let cur="overview";
const badge=s=>`<span class="badge ${s}">${s}</span>`;
function buildNav(){let h="",g="";pages.forEach(p=>{if(p[2]!==g){g=p[2];h+=`<div class="grp">${g}</div>`}h+=`<a data-p="${p[1]}" class="${p[1]===cur?"active":""}">${p[0]}</a>`});$("#nav").innerHTML=h;
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>go(a.dataset.p))}
function go(p){cur=p;buildNav();render();$("#sidebar").classList.remove("open");$("#overlay").classList.remove("show");window.scrollTo(0,0)}
const head=(t,s)=>`<h1>${t}</h1><div class="sub">${s||""}</div>`;
function table(cols,rows,{search=true,filter=null,add=null,actions=null}={}){
const id="t"+Math.random().toString(36).slice(2,6);
setTimeout(()=>{const q=$("#"+id+"q"),f=$("#"+id+"f"),b=$("#"+id+"b");const draw=()=>{const s=(q?.value||"").toLowerCase(),fv=f?.value||"";
let r=rows.filter(x=>JSON.stringify(x).toLowerCase().includes(s)&&(!fv||x[filter]==fv));
if(sortK)r.sort((a,b)=>String(a[sortK]).localeCompare(String(b[sortK]),undefined,{numeric:true})*sortD);
$("#"+id+"body").innerHTML=r.map(x=>`<tr>${cols.map(c=>`<td data-l="${c[1]}">${c[2]?c[2](x):x[c[0]]}</td>`).join("")}${actions?`<td data-l="Actions">${actions(x)}</td>`:""}</tr>`).join("")||`<tr><td colspan=9>No results</td></tr>`};
let sortK=null,sortD=1;document.querySelectorAll("#"+id+"w th[data-k]").forEach(th=>th.onclick=()=>{sortD=sortK==th.dataset.k?-sortD:1;sortK=th.dataset.k;draw()});
q&&(q.oninput=draw);f&&(f.onchange=draw);b&&(b.onclick=()=>openModal(add,formHtml(cols)));draw()},0);
const opts=filter?[...new Set(rows.map(r=>r[filter]))]:[];
return `<div class="toolbar">${search?`<input id="${id}q" placeholder="Search...">`:""}${filter?`<select id="${id}f"><option value="">All ${filter}</option>${opts.map(o=>`<option>${o}</option>`).join("")}</select>`:""}<div class="spacer"></div>${add?`<button class="btn" id="${id}b">+ ${add}</button>`:""}</div>
<div class="tablewrap rt" id="${id}w"><table><thead><tr>${cols.map(c=>`<th data-k="${c[0]}">${c[1]} ⇅</th>`).join("")}${actions?"<th>Actions</th>":""}</tr></thead><tbody id="${id}body"></tbody></table></div>`}
const formHtml=cols=>`<div class="form">${cols.filter(c=>!c[2]&&c[0]!="id").slice(0,5).map(c=>`<label>${c[1]}<input placeholder="${c[1]}"></label>`).join("")}<button class="btn" onclick="toast()">Save</button></div>`;
function toast(){closeModal();alert("Saved (demo only – connect a backend to persist).")}
function openModal(t,b){$("#modalTitle").textContent=t;$("#modalBody").innerHTML=b;$("#modal").classList.remove("hidden")}
function closeModal(){$("#modal").classList.add("hidden")}
window.openModal=openModal;window.closeModal=closeModal;window.toast=toast;
const act=(label)=>x=>`<button class="btn sm ghost" onclick="openModal('${label}','Details for ${String(x.name||x.title).replace(/'/g,"")} (ID ${x.id})')">View</button> <button class="btn sm red" onclick="this.closest('tr').remove()">Delete</button>`;
const personCols=[["id","ID"],["name","Name"],["email","Email"],["institution","Institution"],["department","Department"],["papers","Papers"],["status","Status",x=>badge(x.status)]];
const pageRender={
overview(){const bars=[["Jul",12],["Aug",19],["Sep",15],["Oct",27],["Nov",31],["Dec",24]];const mx=31;
return head("Dashboard Overview","Welcome back, Admin")+`<div class="cards">${[["Total Users",users.length],["Projects",D.projects.length],["Papers",D.papers.length],["Pending Approvals",D.subs.length]].map(c=>`<div class="card"><div class="n">${c[1]}</div><div class="l">${c[0]}</div></div>`).join("")}</div>
<div class="grid2"><div class="panel chart"><b>Submissions per month</b><div class="bars">${bars.map(b=>`<div class="bar" style="height:${b[1]/mx*100}%"><b>${b[1]}</b><span>${b[0]}</span></div>`).join("")}</div></div>
<div class="panel"><b>Recent activity</b><ul class="list">${D.notifs.map(n=>`<li>${n[1]}</li>`).join("")}</ul></div></div>
<h3>Pending review queue</h3>`+table([["title","Title"],["author","Author"],["date","Date"]],D.subs,{search:false})},
users(){return head("User Management","All platform users, roles and groups")+table([...personCols.slice(0,3),["role","Role",x=>badge(x.status).replace(x.status,x.role).replace(/class="badge \w+"/,'class="badge Draft"')],personCols[6]],users,{filter:"role",add:"Invite User",actions:act("User")})},
students(){return head("Student Management")+table(personCols,D.students,{filter:"institution",add:"Add Student",actions:act("Student")})},
faculty(){return head("Faculty Management")+table([...personCols.slice(0,5),["supervised","Supervised",x=>x.id+2],personCols[6]],D.faculty,{filter:"department",add:"Add Faculty",actions:act("Faculty")})},
researchers(){return head("Researcher Management","Linked to ORCID iDs")+table([...personCols.slice(0,4),["orcid","ORCID iD"],personCols[5],personCols[6]],D.researchers,{filter:"institution",add:"Add Researcher",actions:act("Researcher")})},
reviewers(){return head("Reviewer Management","Assign and monitor reviewers")+table([...personCols.slice(0,5),["workload","Workload"],["turnaround","Avg Turnaround"],personCols[6]],D.reviewers,{add:"Assign Reviewer",actions:act("Reviewer")})},
institutions(){return head("Institution Management")+table([["id","ID"],["name","Institution"],["type","Type"],["city","City"],["departments","Depts"],["members","Members"],["admin","Admin"],["status","Status",x=>badge(x.status)]],D.institutions,{filter:"type",add:"Add Institution",actions:act("Institution")})},
projects(){return head("Research Project Management")+table([["id","ID"],["title","Title"],["lead","Lead"],["funder","Funder"],["members","Members"],["status","Status",x=>badge(x.status)]],D.projects,{filter:"status",add:"New Project",actions:act("Project")})},
papers(){return head("Research Paper Management")+table([["id","ID"],["title","Title"],["author","Author"],["doi","DOI"],["visibility","Visibility",x=>badge(x.visibility)],["version","Version"],["status","Status",x=>badge(x.status)]],D.papers,{filter:"status",add:"Add Paper",actions:act("Paper")})},
submissions(){return head("Submission & Approval","Reviewer → Editor → Final approval")+table([["title","Title"],["author","Author"],["date","Date"],["step","Progress",x=>`<div class="steps">${["Reviewer","Editor","Final"].map((s,i)=>`<i class="${i<=x.step?"on":""}">${s}</i>`).join("")}</div>`],["status","Status",x=>badge(x.status)]],D.subs,{actions:x=>`<button class="btn sm green" onclick="decide(${x.id},'Approved')">Accept</button> <button class="btn sm red" onclick="decide(${x.id},'Rejected')">Reject</button> <button class="btn sm ghost" onclick="decide(${x.id},'Changes requested')">Changes</button>`})},
reports(){const by=inst.map((n,i)=>[n,[40,32,28,21,9][i]]);return head("Reports & Analytics")+`<div class="toolbar"><select><option>Last 30 days</option><option>Last 6 months</option><option>This year</option></select><div class="spacer"></div><button class="btn ghost" onclick="exportCSV()">Export CSV</button><button class="btn" onclick="window.print()">Export PDF</button></div>
<div class="grid2"><div class="panel chart"><b>Papers by institution</b><div class="bars">${by.map(b=>`<div class="bar" style="height:${b[1]/40*100}%"><b>${b[1]}</b><span>${b[0].split(" ")[0]}</span></div>`).join("")}</div></div>
<div class="panel"><b>Status split</b><ul class="list"><li>${badge("Approved")} 58%</li><li>${badge("Review")} 27%</li><li>${badge("Rejected")} 9%</li><li>${badge("Draft")} 6%</li></ul></div></div>`},
notifications(){return head("Notifications")+`<div class="toolbar"><button class="btn ghost" onclick="D.notifs.forEach(n=>n[2]=0);updBell();render()">Mark all read</button></div><div class="panel" style="padding:0">${D.notifs.map((n,i)=>`<div class="notif ${n[2]?"unread":""}" onclick="D.notifs[${i}][2]=0;updBell();render()"><b>${n[0]}</b><span>${n[1]}</span></div>`).join("")}</div>`},
settings(){return head("System Settings")+`<div class="tabs">${["Roles & Permissions","Workflow","Curation Policy","Email"].map((t,i)=>`<button class="${i==(window.tab||0)?"on":""}" onclick="window.tab=${i};render()">${t}</button>`).join("")}</div>`+[
`<div class="tablewrap"><table><thead><tr><th>Role</th><th>View restricted</th><th>Approve/Reject</th><th>Edit metadata</th><th>Manage members</th><th>Change settings</th></tr></thead><tbody>${[["Student/Researcher",1,0,1,0,0],["Reviewer",1,1,0,0,0],["Faculty/Curator",1,1,1,0,0],["Institution Admin",1,1,1,1,0],["Super Admin",1,1,1,1,1]].map(r=>`<tr><td>${r[0]}</td>${r.slice(1).map(v=>`<td><input type="checkbox" ${v?"checked":""}></td>`).join("")}</tr>`).join("")}</tbody></table></div>`,
`<div class="panel form"><label>Approval steps<select><option>3 – Reviewer, Editor, Final</option><option>2 – Reviewer, Final</option><option>1 – Single approval</option></select></label><label>Review deadline (days)<input type="number" value="14"></label><button class="btn" onclick="toast()">Save</button></div>`,
`<div class="panel form"><label>Require review for new members<select><option>Yes</option><option>No</option></select></label><label>Default visibility<select><option>Public</option><option>Restricted</option></select></label><button class="btn" onclick="toast()">Save</button></div>`,
`<div class="panel form"><label>Sender email<input value="no-reply@researchhub.edu"></label><label>Approval template<input value="Your submission was {status}"></label><button class="btn" onclick="toast()">Save</button></div>`][window.tab||0]},
profile(){return head("Admin Profile")+`<div class="panel form"><label>Name<input value="Admin User"></label><label>Email<input value="admin@researchhub.edu"></label><label>ORCID iD<input value="0000-0002-1825-0097"></label><label>New password<input type="password"></label><label>Two-factor auth<select><option>Enabled</option><option>Disabled</option></select></label><button class="btn" onclick="toast()">Save changes</button></div><h3>Recent activity</h3><div class="panel"><ul class="list"><li>Approved "Deep Learning for Diagnosis" – today</li><li>Invited 2 reviewers – yesterday</li><li>Changed workflow settings – 3 days ago</li></ul></div>`}};
function decide(id,s){const x=D.subs.find(a=>a.id==id);x.status=s;x.step=Math.min(x.step+(s=="Approved"?1:0),2);render()}
function exportCSV(){const r=["Institution,Papers",...inst.map((n,i)=>n+","+[40,32,28,21,9][i])].join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([r],{type:"text/csv"}));a.download="report.csv";a.click()}
window.decide=decide;window.exportCSV=exportCSV;window.D=D;
function updBell(){const n=D.notifs.filter(x=>x[2]).length;$("#bellCount").textContent=n||"";$("#bellCount").style.display=n?"block":"none"}window.updBell=updBell;
function render(){view.innerHTML=pageRender[cur]();window.render=render}
window.render=render;
$("#menuBtn").onclick=()=>{$("#sidebar").classList.toggle("open");$("#overlay").classList.toggle("show")};
$("#overlay").onclick=()=>{$("#sidebar").classList.remove("open");$("#overlay").classList.remove("show")};
$("#bell").onclick=()=>go("notifications");$("#avatar").onclick=()=>go("profile");
$("#globalSearch").onkeydown=e=>{if(e.key=="Enter"){go("users");setTimeout(()=>{const q=document.querySelector(".toolbar input");q.value=e.target.value;q.dispatchEvent(new Event("input"))},20)}};
buildNav();render();updBell();
