const demoAwards=[
 {name:"International Student Excellence Award",uni:"University of Oregon",state:"Oregon",level:"Undergraduate",field:"Business",type:"Merit-based",amount:15000,gpa:3.0,scale:4,english:true,deadline:"March 15, 2027",status:"Potential match",coverage:"Tuition support"},
 {name:"Global Academic Achievement Scholarship",uni:"University of Utah",state:"Utah",level:"Undergraduate",field:"Engineering",type:"Merit-based",amount:10000,gpa:3.3,scale:4,english:true,deadline:"April 1, 2027",status:"Potential match",coverage:"Tuition support"},
 {name:"International Transfer Award",uni:"Florida Atlantic University",state:"Florida",level:"Undergraduate",field:"Computer Science",type:"Merit-based",amount:5000,gpa:3.0,scale:4,english:true,deadline:"May 10, 2027",status:"Review",coverage:"Tuition support"},
 {name:"Graduate Global Scholars Award",uni:"DePaul University",state:"Illinois",level:"Graduate",field:"Business",type:"Departmental",amount:20000,gpa:3.2,scale:4,english:true,deadline:"February 1, 2027",status:"Potential match",coverage:"Tuition support"},
 {name:"International Student Support Grant",uni:"Auburn University",state:"Alabama",level:"Undergraduate",field:"Education",type:"Need-based",amount:4000,gpa:2.8,scale:4,english:true,deadline:"June 1, 2027",status:"Review",coverage:"Confirm coverage"},
 {name:"Graduate Merit Scholarship",uni:"University of Houston–Victoria",state:"Texas",level:"Graduate",field:"Arts & Humanities",type:"Merit-based",amount:12000,gpa:3.0,scale:4,english:true,deadline:"March 30, 2027",status:"Potential match",coverage:"Tuition support"}
];
const $=id=>document.getElementById(id);
function normalizeGpa(value,scale){return Number(value)/Number(scale)*4}
function amountMatches(amount,choice){if(!choice)return true;if(choice==="5000")return amount<5000;if(choice==="10000")return amount>=5000&&amount<=10000;if(choice==="20000")return amount>10000&&amount<=20000;if(choice==="20001")return amount>20000;return true}
function makeCard(a,category){return `<article class="match-card"><div><h4>${a.name}</h4><div class="uni">${a.uni} · ${a.state}</div><div class="match-meta"><span><b>Award:</b> Up to $${a.amount.toLocaleString()}</span><span><b>Level:</b> ${a.level}</span><span><b>Deadline:</b> ${a.deadline}</span><span><b>Coverage:</b> ${a.coverage}</span></div>${category==="review"?'<div class="hint">Some criteria or profile details need further confirmation.</div>':''}</div><div class="match-actions"><a class="linkbtn" href="#" onclick="event.preventDefault();alert('The scholarship detail page will be connected here.')">View Scholarship →</a></div></article>`}
$("eligibilityForm").addEventListener("submit",e=>{
 e.preventDefault();
 const education=$("education").value,level=$("level").value,major=$("major").value,state=$("state").value,uni=$("university").value,type=$("type").value,award=$("award").value;
 const gpa=normalizeGpa($("gpa").value,$("scale").value);
 const english=$("test").value;
 let potential=[],review=[],no=[];
 demoAwards.forEach(a=>{
  let hardFail=(a.level!==level)||(state&&a.state!==state)||(uni&&a.uni!==uni)||(type&&a.type!==type)||!amountMatches(a.amount,award);
  if(hardFail){no.push(a);return}
  let fieldMatch=major==="Undecided / Other"||a.field===major;
  let gpaMatch=gpa>=a.gpa;
  if(!gpaMatch){no.push(a);return}
  if(!fieldMatch||!english||english==="None"){review.push(a);return}
  potential.push(a);
 });
 $("matchTotal").textContent=potential.length;$("reviewTotal").textContent=review.length;$("noTotal").textContent=no.length;
 $("matches").innerHTML=potential.length?potential.map(a=>makeCard(a,"match")).join(""):'<div class="match-card"><div><h4>No potential matches in this demo dataset yet</h4><div class="uni">Try broadening your preferences or review the other opportunities below.</div></div></div>';
 $("review").innerHTML=review.length?review.map(a=>makeCard(a,"review")).join(""):'<div class="match-card"><div><h4>No additional-information matches</h4><div class="uni">All remaining sample opportunities were assessed using the information provided.</div></div></div>';
 $("notMatched").innerHTML=no.length?no.map(a=>makeCard(a,"no")).join(""):'<div class="match-card"><div><h4>No criteria-not-matched opportunities</h4><div class="uni">Good news: none of the sample opportunities were excluded by the selected criteria.</div></div></div>';
 $("noGroup").style.display=no.length?"block":"none";
 $("checker").style.display="none";$("resultsSection").style.display="block";window.scrollTo({top:0,behavior:"smooth"});
});
$("clearBtn").addEventListener("click",()=>{$("eligibilityForm").reset();});
$("editBtn").addEventListener("click",()=>{$("resultsSection").style.display="none";$("checker").style.display="block";window.scrollTo({top:0,behavior:"smooth"});});
