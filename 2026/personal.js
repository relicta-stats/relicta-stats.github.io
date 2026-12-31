const roster = new Map([...profiles,...personalOnly].map(([name,total,counts,days,hist,mates,shared,badges])=>{
  const rank = personalOnly.some(p=>p[0]===name) ? null : 1+profiles.filter(p=>p[1]>total).length;
  const maps = modes.map((m,i)=>[m.label,counts[i]]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);
  const favorite = maps.filter(x=>x[1]===maps[0][1]).map(x=>x[0]);
  const best = months.filter((m,i)=>hist[i]===Math.max(...hist)).map(m=>m.month);
  return [name,{name,total,rank,days,hist,mates,shared,badges,maps,favorite,best}];
}));
const field = byId('nick');
const results = byId('matches');
const card = byId('card');
let selected;
function node(tag,text,parent){
  const el=document.createElement(tag);
  el.textContent=text;
  parent.append(el);
  return el;
}
function tags(parent,names){
  const box=node('div','',parent);
  box.className='tags';
  for(const name of names){
    const link=node('a',name,box);
    link.href='#personal';
    link.onclick=()=>openProfile(name);
  }
}
function roundWord(n){
  if(n%100>=11 && n%100<=14)return 'раундов';
  return n%10===1?'раунд':n%10>=2 && n%10<=4?'раунда':'раундов';
}
function drawCard(p){
  const c=card.getContext('2d');
  const gold='#e6c47c', ivory='#f3ead9', muted='#c0baad';
  const bg=c.createRadialGradient(930,40,0,780,180,1100);
  bg.addColorStop(0,'#3b3121');
  bg.addColorStop(1,'#0e1011');
  c.fillStyle=bg;
  c.fillRect(0,0,1200,1000);
  c.strokeStyle='#9e844e';
  c.lineWidth=2;
  c.strokeRect(26,26,1148,948);
  c.strokeRect(36,36,1128,928);
  function label(value,x,y,size,color=ivory,font='Arial',width=1020){
    c.fillStyle=color;
    c.font=size+'px '+font;
    c.fillText(value,x,y,width);
  }
  function rule(y){
    c.fillStyle='#66583f';
    c.fillRect(84,y,1032,2);
  }
  label('RELICTA',84,135,68,gold,'Relicta, Georgia');
  label('ИТОГИ  /  2026',862,126,30,gold);
  rule(168);
  label(p.name,84,275,80,ivory,'Georgia');
  const share=(100*p.total/155).toLocaleString('ru-RU',{maximumFractionDigits:1});
  [[p.total,'Раунды'],p.rank ? ['№ '+p.rank,'Место'] : [p.hist.filter(Boolean).length,'Месяцы игры'],[share+'%','Доля раундов'],[p.days,'Дни игры']].forEach(([v,k],i)=>{
    label(v,84+i*265,380,58,gold,'Georgia',240);
    label(k,84+i*265,425,29,muted);
  });
  rule(465);
  label('Сыграно карт — '+p.maps.length+' из 10',84,525,32,muted);
  label(p.favorite.length===1?p.favorite[0]+'  ·  '+p.maps[0][1]+' '+roundWord(p.maps[0][1]):'Поровну на картах — по '+p.maps[0][1]+' '+roundWord(p.maps[0][1]),84,585,46,ivory,'Georgia');
  const high=Math.max(...p.hist);
  p.hist.forEach((v,i)=>{
    const x=86+i*87,h=116*v/high;
    c.fillStyle=v===high?gold:'#807054';
    c.fillRect(x,786-h,65,Math.max(2,h));
    c.textAlign='center';
    if(v)label(v,x+32,771-h,26,ivory);
    label(months[i].month.slice(0,3),x+32,824,25,muted);
    c.textAlign='left';
  });
  rule(851);
  const titles=p.badges.map(i=>awards[i][0]);
  if(p.rank===1) titles.unshift('Игрок года');
  if(!titles.length) titles.push('Хроника Сети  /  2026');
  const split=Math.ceil(titles.length/2);
  const lines=titles.length>2 ? [titles.slice(0,split),titles.slice(split)] : [titles];
  c.textAlign='center';
  lines.forEach((line,i)=>label(line.join('   •   '),600,lines.length===1?919:899+i*40,29,gold,'Arial'));
  c.textAlign='left';
}
function showRounds(id,rows){
  const list=byId(id);
  list.replaceChildren();
  const max=Math.max(...rows.map(row=>row[1]));
  for(const [name,count] of rows){
    const row=node('li',name,list);
    node('span',count,row);
    row.style.setProperty('--width',count/max*100+'%');
    if(!count)row.className='empty';
  }
}
function openProfile(name){
  const p=roster.get(name);
  if(!p)return;
  selected=p;
  field.value=name;
  results.replaceChildren();
  byId('profile').hidden=false;
  const facts=byId('facts');
  facts.replaceChildren();
  node('h3',name,facts);
  const portion=(100*p.total/155).toLocaleString('ru-RU',{maximumFractionDigits:1});
  const placement=p.rank ? 'Место в общем рейтинге — '+p.rank+'. ' : 'Активных месяцев — '+p.hist.filter(Boolean).length+'. ';
  const summary=placement+'Раунды — '+p.total+' из 155 ('+portion+'%). Игровые дни — '+p.days+'.';
  card.setAttribute('aria-label',name+'. '+summary);
  node('p',summary,facts);
  node('strong',p.favorite.length===1?'Любимая карта':'Карты с равным числом раундов на первом месте',facts);
  node('p',p.favorite.join(', ')+' — '+p.maps[0][1],facts);
  node('strong','Больше всего раундов за месяц',facts);
  node('p',p.best.join(', ')+' — '+Math.max(...p.hist),facts);
  if(p.shared){
    node('strong','Чаще всего в одном раунде',facts);
    node('p','Общих раундов — '+p.shared,facts);
    tags(facts,p.mates);
  }
  if(p.badges.length){
    const box=node('div','',facts);
    box.className='tags';
    for(const i of p.badges)node('a','◆ '+awards[i][0],box).href='#award-'+i;
  }
  byId('breakdown').open=false;
  const counts=new Map(p.maps);
  const allMaps=modes.map(m=>[m.label,counts.get(m.label) || 0]).sort((a,b)=>b[1]-a[1]);
  showRounds('mapRounds',allMaps);
  showRounds('monthRounds',months.map((m,i)=>[m.month,p.hist[i]]));
  drawCard(p);
  document.fonts.ready.then(()=>{if(selected===p)drawCard(p)});
}
function search(submit){
  const q=field.value.trim().toLowerCase();
  selected=null;
  byId('profile').hidden=true;
  results.replaceChildren();
  if(!q)return;
  const found=[...roster.keys()].filter(n=>n.toLowerCase().includes(q))
    .sort((a,b)=>Number(b.toLowerCase().startsWith(q))-Number(a.toLowerCase().startsWith(q))||a.localeCompare(b));
  const exact=found.find(n=>n.toLowerCase()===q);
  if(submit&&(exact||found.length===1))return openProfile(exact||found[0]);
  if(!found.length)results.textContent='Такого ника нет в итогах. Проверь написание.';
  for(const name of found.slice(0,10)){
    const btn=node('button',name,results);
    btn.onclick=()=>openProfile(name);
  }
  if(found.length>10)node('span','Ещё '+(found.length-10)+' · уточни ник',results);
}
field.oninput=()=>search(false);
byId('lookup').onsubmit=e=>{e.preventDefault();search(true)};
byId('saveCard').onclick=()=>{
  if(!selected)return;
  const link=document.createElement('a');
  link.href=card.toDataURL('image/png');
  link.download='RELICTA-2026-'+selected.name+'.png';
  link.click();
};
// Сначала показываем призёров, сохраняя номера ссылок на прежние номинации.
const podiumAwards = [12, 13];
const awardOrder = [...podiumAwards, ...Array.from(awards.keys()).filter(i=>!podiumAwards.includes(i))];
awardOrder.forEach(i=>{
  const [title,desc]=awards[i];
  const panel=node('article','',byId('medals'));
  panel.id='award-'+i;
  node('h3',title,panel);
  node('p',desc,panel);
  const names=[...roster.values()].filter(p=>p.rank && p.badges.includes(i)).map(p=>p.name);
  if(names.length<=10)tags(panel,names);
  else{
    const more=node('details','',panel);
    node('summary','Все участники ('+names.length+')',more);
    tags(more,names);
  }
});
for(const link of document.querySelectorAll('#winner a[data-player]')){
  link.onclick=()=>openProfile(link.dataset.player);
}
