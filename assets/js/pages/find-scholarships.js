const scholarships = [
 {id:1,name:"International Student Excellence Award",university:"University of Oregon",location:"Oregon",level:"Undergraduate",field:"Business",type:"Merit-based",amount:15000,amountText:"Up to $15,000",period:"per year",deadline:"March 15, 2027",status:"Open",gpa:"3.5 (illustrative)",english:"As required by the university",coverage:"Tuition support",renewal:"Subject to university renewal criteria"},
 {id:2,name:"Global Academic Achievement Scholarship",university:"University of Utah",location:"Utah",level:"Undergraduate",field:"Engineering",type:"Merit-based",amount:10000,amountText:"Up to $10,000",period:"per year",deadline:"April 1, 2027",status:"Open",gpa:"3.3 (illustrative)",english:"As required by the university",coverage:"Tuition support",renewal:"Subject to university renewal criteria"},
 {id:3,name:"International Transfer Award",university:"Florida Atlantic University",location:"Florida",level:"Undergraduate",field:"Computer Science",type:"Merit-based",amount:5000,amountText:"Up to $5,000",period:"per year",deadline:"May 10, 2027",status:"Upcoming",gpa:"Varies by applicant",english:"As required by the university",coverage:"Tuition support",renewal:"Subject to university renewal criteria"},
 {id:4,name:"Graduate Global Scholars Award",university:"DePaul University",location:"Illinois",level:"Graduate",field:"Business",type:"Departmental",amount:20000,amountText:"Up to $20,000",period:"total award",deadline:"February 1, 2027",status:"Open",gpa:"Program-specific",english:"As required by the university",coverage:"Tuition support",renewal:"Program-specific conditions"},
 {id:5,name:"International Student Support Grant",university:"Auburn University",location:"Alabama",level:"Undergraduate",field:"Education",type:"Need-based",amount:4000,amountText:"Up to $4,000",period:"per year",deadline:"June 1, 2027",status:"Upcoming",gpa:"Varies by applicant",english:"As required by the university",coverage:"Financial support; confirm coverage",renewal:"Subject to university review"},
 {id:6,name:"Graduate Merit Scholarship",university:"University of Houston–Victoria",location:"Texas",level:"Graduate",field:"Arts & Humanities",type:"Merit-based",amount:12000,amountText:"Up to $12,000",period:"per year",deadline:"March 30, 2027",status:"Open",gpa:"Program-specific",english:"As required by the university",coverage:"Tuition support",renewal:"Subject to university renewal criteria"}
];

const scholarshipVisuals = {
  1:{url:"assets/img/campus-main-building.jpg",label:"CAMPUS & STUDENT LIFE",mark:"UO"},
  2:{url:"assets/img/university-library.jpg",label:"ACADEMIC EXCELLENCE",mark:"UU"},
  3:{url:"assets/img/campus-courtyard.jpg",label:"STUDENT OPPORTUNITIES",mark:"FAU"},
  4:{url:"assets/img/graduation.jpg",label:"GRADUATE STUDIES",mark:"DU"},
  5:{url:"assets/img/classroom.jpg",label:"LEARNING & DISCOVERY",mark:"AU"},
  6:{url:"assets/img/campus-architecture.jpg",label:"GLOBAL SCHOLARS",mark:"UHV"}
};

const $ = id => document.getElementById(id);
let selected = [];
const filters = ["universityFilter","locationFilter","levelFilter","fieldFilter","typeFilter","amountFilter","deadlineFilter"];
function populateOptions(id, values){const el=$(id); values.forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;el.appendChild(o);});}
populateOptions("universityFilter",[...new Set(scholarships.map(s=>s.university))]);
populateOptions("locationFilter",[...new Set(scholarships.map(s=>s.location))]);
function filteredData(){
 const q=$("searchInput").value.trim().toLowerCase();
 let data=scholarships.filter(s=>{
  const matchesQ=!q||`${s.name} ${s.university} ${s.location}`.toLowerCase().includes(q);
  const checks=[["universityFilter",s.university],["locationFilter",s.location],["levelFilter",s.level],["fieldFilter",s.field],["typeFilter",s.type],["deadlineFilter",s.status]];
  const matches=checks.every(([id,val])=>!$(id).value||$(id).value===val);
  const a=$("amountFilter").value;let amountOk=true;
  if(a==="5000") amountOk=s.amount<5000;
  if(a==="10000") amountOk=s.amount>=5000&&s.amount<=10000;
  if(a==="20000") amountOk=s.amount>10000&&s.amount<=20000;
  if(a==="20001") amountOk=s.amount>20000;
  return matchesQ&&matches&&amountOk;
 });
 const sort=$("sortSelect").value;
 if(sort==="high")data.sort((a,b)=>b.amount-a.amount);
 if(sort==="low")data.sort((a,b)=>a.amount-b.amount);
 if(sort==="name")data.sort((a,b)=>a.name.localeCompare(b.name));
 return data;
}
function render(){
 const data=filteredData();$("resultCount").textContent=data.length;
 $("results").innerHTML=data.length?data.map(s=>`
  <article class="card">
   <div class="card-image">
    <img src="${scholarshipVisuals[s.id].url}" alt="Illustrative university campus and student life" loading="lazy" onerror="this.style.display='none';this.parentElement.style.background='linear-gradient(135deg,#244b75,#8fb4d1)'">
    <span class="card-image-mark">${scholarshipVisuals[s.id].mark}</span>
    <span class="card-image-label">${scholarshipVisuals[s.id].label}</span>
   </div>
   <div class="card-top"><span class="badge">${s.type}</span><span class="status ${s.status==="Upcoming"?"upcoming":""}">${s.status}</span></div>
   <h3>${s.name}</h3><div class="uni">${s.university} · ${s.location}</div>
   <div class="amount">${s.amountText}<small> / ${s.period}</small></div>
   <div class="card-meta">
    <div><span class="meta-label">STUDY LEVEL</span><span class="meta-value">${s.level}</span></div>
    <div><span class="meta-label">ACADEMIC FIELD</span><span class="meta-value">${s.field}</span></div>
    <div><span class="meta-label">APPLICATION DEADLINE</span><span class="meta-value">${s.deadline}</span></div>
    <div><span class="meta-label">ELIGIBILITY</span><span class="meta-value">${s.gpa}</span></div>
   </div>
   <div class="card-bottom"><a class="text-link" href="#consultation" onclick="event.preventDefault();alert('Scholarship detail page will open here when connected to the full website.')">View Details →</a>
   <label class="compare-check"><input type="checkbox" ${selected.includes(s.id)?"checked":""} onchange="toggleCompare(${s.id},this.checked)"> Compare</label></div>
  </article>`).join(""):`<div class="empty"><strong>No scholarships found.</strong><br>Try changing or clearing your filters.</div>`;
 updateCompareBar();
}
function toggleCompare(id,checked){
 if(checked){if(selected.length>=3){alert("You can compare up to 3 scholarships at a time.");render();return;}selected.push(id);}
 else selected=selected.filter(x=>x!==id);
 updateCompareBar();
}
function updateCompareBar(){
 $("compareBar").style.display=selected.length?"block":"none";
 $("compareCount").textContent=`${selected.length} scholarship${selected.length===1?"":"s"} selected`;
 $("openCompare").disabled=selected.length<2;
 $("openCompare").style.opacity=selected.length<2?".55":"1";
 $("openCompare").style.cursor=selected.length<2?"not-allowed":"pointer";
}
function openCompare(){
 if(selected.length<2)return;
 const rows=selected.map(id=>scholarships.find(s=>s.id===id));
 const fields=[["University",s=>s.university],["Location",s=>s.location],["Award Amount",s=>`${s.amountText} / ${s.period}`],["Study Level",s=>s.level],["Academic Field",s=>s.field],["Scholarship Type",s=>s.type],["Eligibility / GPA",s=>s.gpa],["English Requirement",s=>s.english],["Coverage",s=>s.coverage],["Application Deadline",s=>s.deadline],["Status",s=>s.status],["Renewal Conditions",s=>s.renewal]];
 let table='<table class="compare-table"><thead><tr><th>Comparison</th>'+rows.map(s=>`<th>${s.name}</th>`).join("")+'</tr></thead><tbody>';
 fields.forEach(([label,fn])=>{table+=`<tr><th class="table-label">${label}</th>`+rows.map(s=>`<td>${fn(s)}</td>`).join("")+'</tr>';});
 table+='</tbody></table><p class="disclaimer">Comparison uses sample data for demonstration. Confirm current award values and requirements with each university’s official scholarship page.</p>';
 $("compareTable").innerHTML=table;$("compareModal").style.display="flex";document.body.style.overflow="hidden";
}
function closeCompare(){$("compareModal").style.display="none";document.body.style.overflow="";}
filters.forEach(id=>$(id).addEventListener("change",render));
$("searchInput").addEventListener("input",render);$("sortSelect").addEventListener("change",render);
$("resetBtn").addEventListener("click",()=>{$("searchInput").value="";filters.forEach(id=>$(id).value="");$("sortSelect").value="featured";render();});
$("clearCompare").addEventListener("click",()=>{selected=[];render();});
$("openCompare").addEventListener("click",openCompare);
$("closeModal").addEventListener("click",closeCompare);
$("compareModal").addEventListener("click",e=>{if(e.target===$("compareModal"))closeCompare();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCompare();});
render();
