function filterUniversities(){
 const q=document.getElementById('search').value.toLowerCase().trim();
 const level=document.getElementById('level').value;
 const region=document.getElementById('region').value;
 const type=document.getElementById('type').value;
 let visible=0;
 document.querySelectorAll('.uni').forEach(card=>{
  const matchText=(card.dataset.name+' '+card.dataset.state).toLowerCase().includes(q);
  const matchLevel=!level||card.dataset.level.includes(level);
  const matchRegion=!region||card.dataset.region===region;
  const matchType=!type||card.dataset.type===type;
  const show=matchText&&matchLevel&&matchRegion&&matchType;
  card.style.display=show?'':'none'; if(show)visible++;
 });
 document.getElementById('count').textContent='Showing '+visible+' illustrative university profile'+(visible===1?'':'s');
}
document.querySelectorAll('#search,#level,#region,#type').forEach(el=>el.addEventListener('change',filterUniversities));
document.getElementById('search').addEventListener('input',filterUniversities);
