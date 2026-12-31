const byId = id => document.getElementById(id);
const fmt = value => value.toLocaleString('ru-RU');
const max = Math.max(...months.map(m=>m.unique));
function showMonth(index) {
  const m = months[index];
  byId('detail').innerHTML = '<strong>'+m.month+'</strong><span>Игроки <b>'+m.unique+'</b></span><span>Новые игроки <b>'+m.registrations+'</b></span><span>Раунды <b>'+m.completed+'</b></span>';
  [...byId('chart').children].forEach((el,i) => el.setAttribute('aria-pressed',i===index));
}
months.forEach((m,i)=>{
  const button = document.createElement('button');
  button.setAttribute('aria-label',m.month+', игроков за месяц '+m.unique);
  button.innerHTML = '<strong>'+m.unique+'</strong><span style="height:'+m.unique/max*75+'%"></span>'+m.month.slice(0,3);
  button.onclick = ()=>showMonth(i);
  byId('chart').append(button);
});
showMonth(7);
const select = byId('choice');
select.add(new Option('Все игроки','all'));
select.add(new Option('Новички','fresh'));
for (const m of modes) {
  const row = byId('rows').insertRow();
  for (const key of ['label','completed','uniquePlayers','entries','hours']) {
    const cell = row.insertCell();
    if (key==='label') {
      const link = document.createElement('a');
      link.href = 'https://relicta.ru/wiki/'+m.wiki;
      link.textContent = m.label+' ↗';
      cell.append(link);
    } else cell.textContent = fmt(m[key]);
  }
  row.style.setProperty('--share',m.completed*2+'%');
  select.add(new Option(m.label,m.mode));
}
function ranking() {
  const list = leaders[select.value];
  byId('top').replaceChildren();
  list.forEach(([name,count],index)=>{
    const line = document.createElement('div');
    line.style.setProperty('--share',count/list[0][1]*100+'%');
    const nick = document.createElement('a');
    nick.href = '#personal';
    nick.onclick = () => openProfile(name);
    nick.textContent = (list.findIndex(pair=>pair[1]===count)+1)+'.   '+name;
    const value = document.createElement('b');
    value.textContent = count;
    line.append(nick,value);
    byId('top').append(line);
  });
}
select.onchange = ranking;
ranking();
const high = Math.max(...months.map(m=>m.peak));
for (const m of months) {
  const item = document.createElement('li');
  item.setAttribute('aria-label',m.month+' — '+m.peak);
  item.textContent = m.month.slice(0,3);
  const number = document.createElement('b');
  number.textContent = m.peak;
  item.append(number);
  if (m.peak===high) item.className='best';
  byId('peaks').append(item);
}
