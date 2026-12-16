// Shared by find-scholarships.html and check-eligibility.html. Load after universities-data.js.
// SAMPLE DATA: the source PDF/DOCX has no scholarship info. University facts (name, state, level, cost) are real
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
 depaul:["Graduate Global Scholars Award","Business","Departmental",22000,"total award","February 1, 2027","Open","Graduate","Program-specific"]
};
const visualLabels = ["CAMPUS & STUDENT LIFE","ACADEMIC EXCELLENCE","STUDENT OPPORTUNITIES","GRADUATE STUDIES","LEARNING & DISCOVERY","GLOBAL SCHOLARS"];
const scholarships = window.USA_UNIVERSITIES.map((u,i)=>{
 const [name,field,type,amount,period,deadline,status,level,gpa] = sampleAwards[u.id];
 const grad = level==="Graduate";
 return {id:i+1,uni:u.id,name,university:u.name,location:u.state,level:u.level==="Undergraduate"?"Undergraduate":level,field,type,amount,amountText:"Up to $"+amount.toLocaleString("en-US"),period,deadline,status,
  gpa:gpa.match(/^\d/)?gpa+" (illustrative)":gpa,english:"As required by the university",coverage:"Tuition support",
  renewal:grad?"Program-specific conditions":"Subject to university renewal criteria",
  img:"../../"+u.img,mark:u.id.toUpperCase(),label:visualLabels[i%visualLabels.length]};
});

