// Shared by find-scholarships.html and check-eligibility.html. Load after universities-data.js.
// SAMPLE DATA: the source PDFs/DOCX have no scholarship info. University facts (name, state, level, cost) are real
// (universities-data.js); award names, amounts, deadlines and GPA below are placeholders. Replace with official data.
// [name, field, type, amount, period, deadline, status, level, gpa]
const sampleAwards = {
 ucf:["International Student Excellence Award","Business","Merit-based",15000,"per year","March 15, 2027","Open","Undergraduate","3.5"],
 utsa:["Graduate Merit Scholarship","Computer Science","Merit-based",12000,"per year","March 30, 2027","Open","Graduate","Program-specific"],
 mst:["Engineering Excellence Award","Engineering","Merit-based",9000,"per year","April 15, 2027","Open","Undergraduate","3.4"],
 uis:["Graduate Data & Computing Scholarship","Computer Science","Merit-based",6000,"per year","March 1, 2027","Open","Graduate","Program-specific"],
 fiu:["International Transfer Award","Computer Science","Merit-based",5000,"per year","May 10, 2027","Upcoming","Undergraduate","Varies by applicant"],
 uwyo:["International Student Tuition Award","Engineering","Merit-based",8000,"per year","May 1, 2027","Upcoming","Undergraduate","3.2"],
 lsu:["International Student Tuition Grant","Business","Need-based",7000,"per year","June 15, 2027","Upcoming","Undergraduate","Varies by applicant"],
 unr:["Global Engineering Scholarship","Engineering","Merit-based",11000,"per year","April 20, 2027","Open","Undergraduate","3.4"],
 uic:["International Merit Scholarship","Computer Science","Merit-based",9500,"per year","February 15, 2027","Open","Graduate","Program-specific"],
 utah:["Global Academic Achievement Scholarship","Engineering","Merit-based",10000,"per year","April 1, 2027","Open","Undergraduate","3.3"],
 auburn:["International Student Support Grant","Business","Need-based",4000,"per year","June 1, 2027","Upcoming","Undergraduate","Varies by applicant"],
 umb:["Global Scholars Award","Computer Science","Merit-based",6500,"per year","March 20, 2027","Open","Undergraduate","3.2"],
 acla:["Pathway Transfer Scholarship","Business","Departmental",3000,"per year","May 30, 2027","Upcoming","Undergraduate","Varies by applicant"],
 adelphi:["Graduate Business Scholarship","Business","Departmental",14000,"per year","March 10, 2027","Open","Graduate","Program-specific"],
 dayton:["International Education Award","Education","Merit-based",10500,"per year","April 5, 2027","Open","Graduate","Program-specific"],
 gonzaga:["Global Leaders Scholarship","Business","Merit-based",18000,"per year","February 20, 2027","Open","Undergraduate","3.6"],
 seattle:["International Technology Scholarship","Computer Science","Merit-based",16000,"per year","March 25, 2027","Open","Graduate","Program-specific"],
 acdc:["Transfer Pathway Grant","Arts & Humanities","Need-based",2500,"per year","June 10, 2027","Upcoming","Undergraduate","Varies by applicant"],
 au:["International Service Scholarship","Arts & Humanities","Merit-based",17000,"per year","February 28, 2027","Open","Undergraduate","3.5"],
 depaul:["Graduate Global Scholars Award","Business","Departmental",22000,"total award","February 1, 2027","Open","Graduate","Program-specific"],
 amda:["Performing Arts Talent Award","Arts & Humanities","Merit-based",8000,"per year","March 5, 2027","Open","Undergraduate","Program-specific"],
 bellarmine:["International Student Merit Award","Business","Merit-based",9000,"per year","March 12, 2027","Open","Undergraduate","3.3"],
 belmont:["Global Student Scholarship","Business","Merit-based",8500,"per year","March 18, 2027","Open","Undergraduate","3.4"],
 bridgewater:["International Scholars Award","Business","Merit-based",6000,"per year","April 8, 2027","Open","Undergraduate","3.0"],
 carroll:["International Excellence Scholarship","Business","Merit-based",10000,"per year","March 22, 2027","Open","Undergraduate","3.3"],
 centralmethodist:["Global Education Grant","Education","Need-based",5000,"per year","May 5, 2027","Upcoming","Undergraduate","Varies by applicant"],
 colbysawyer:["International Student Award","Arts & Humanities","Merit-based",7500,"per year","March 1, 2027","Open","Undergraduate","3.2"],
 dakotawesleyan:["Leadership & Service Scholarship","Education","Departmental",4500,"per year","May 15, 2027","Upcoming","Undergraduate","Varies by applicant"],
 dean:["International Student Grant","Arts & Humanities","Need-based",6500,"per year","April 10, 2027","Open","Undergraduate","3.0"],
 eureka:["Global Learners Scholarship","Education","Merit-based",5500,"per year","April 25, 2027","Open","Undergraduate","3.1"],
 felician:["International Achievement Award","Business","Merit-based",9500,"per year","March 28, 2027","Open","Undergraduate","3.2"],
 hanover:["International Scholar Award","Arts & Humanities","Merit-based",12000,"per year","February 25, 2027","Open","Undergraduate","3.5"],
 hartwick:["Global Citizen Scholarship","Arts & Humanities","Merit-based",8000,"per year","April 2, 2027","Open","Undergraduate","3.2"],
 hiram:["International Opportunity Grant","Education","Need-based",5000,"per year","May 20, 2027","Upcoming","Undergraduate","Varies by applicant"],
 holycross:["International Student Scholarship","Arts & Humanities","Merit-based",7000,"per year","April 15, 2027","Open","Undergraduate","3.2"],
 illinoiswesleyan:["Global Merit Scholarship","Business","Merit-based",11000,"per year","February 18, 2027","Open","Undergraduate","3.6"],
 lewis:["International Academic Scholarship","Computer Science","Merit-based",15000,"per year","March 8, 2027","Open","Undergraduate","3.3"],
 lynn:["International Merit Award","Business","Merit-based",10000,"per year","March 15, 2027","Open","Undergraduate","3.2"],
 mcmurry:["Global Engineering Grant","Engineering","Departmental",6000,"per year","May 8, 2027","Upcoming","Undergraduate","Varies by applicant"],
 mghihp:["Graduate Health Professions Award","Education","Departmental",9000,"per year","February 12, 2027","Open","Graduate","Program-specific"],
 montanastate:["Global Engineering Scholarship","Engineering","Merit-based",9000,"per year","March 3, 2027","Open","Undergraduate","3.4"],
 moravian:["International Technology Scholarship","Computer Science","Merit-based",12500,"per year","March 20, 2027","Open","Undergraduate","3.4"],
 mountstmarys:["International Student Award","Business","Merit-based",8000,"per year","April 5, 2027","Open","Undergraduate","3.2"],
 newschool:["Global Creative Scholarship","Arts & Humanities","Merit-based",13000,"per year","February 8, 2027","Open","Undergraduate","3.4"],
 okcu:["International Arts Scholarship","Arts & Humanities","Merit-based",7500,"per year","March 25, 2027","Open","Undergraduate","3.0"],
 palmbeach:["International Student Grant","Business","Need-based",6500,"per year","May 12, 2027","Upcoming","Undergraduate","Varies by applicant"]
};
const visualLabels = ["CAMPUS & STUDENT LIFE","ACADEMIC EXCELLENCE","STUDENT OPPORTUNITIES","GRADUATE STUDIES","LEARNING & DISCOVERY","GLOBAL SCHOLARS"];
const scholarships = window.USA_UNIVERSITIES.filter(u=>sampleAwards[u.id]).map((u,i)=>{
 const [name,field,type,amount,period,deadline,status,level,gpa] = sampleAwards[u.id];
 const grad = level==="Graduate";
 return {id:i+1,uni:u.id,name,university:u.name,location:u.state,level:u.level==="Undergraduate"?"Undergraduate":level,field,type,amount,amountText:"Up to $"+amount.toLocaleString("en-US"),period,deadline,status:new Date(deadline+" 23:59:59")<new Date()?"Closed":status,
  gpa:gpa.match(/^\d/)?gpa+" (illustrative)":gpa,english:"As required by the university",coverage:"Tuition support",
  renewal:grad?"Program-specific conditions":"Subject to university renewal criteria",
  img:"../../"+u.img,mark:u.id.toUpperCase(),label:visualLabels[i%visualLabels.length]};
});

