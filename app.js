const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
$('.pair').innerHTML=['小联联','小赛赛'].map((n,i)=>`<article class="person"><div class="pic"><img src="player-${i}.webp" alt="${n}造型示意"></div><small>${i?'10　前锋':'01　守门员'}</small><h3>${n}</h3><strong>${i?'SAISAI':'LIANLIAN'}</strong><p>${i?'红发带，高马尾。嘴上说着最后一球，脚尖已经转向球场。':'竹叶发带，蓝色山纹。守住最后一球，才肯躺下歇一会儿。'}</p><button data-src="${i?'s':'l'}">▶　听声音</button></article>`).join('')
const palette=['守门蓝 103968','水波蓝 39B9FF','竹叶绿 95E544','前锋红 C52B20','焰心金 FFBC37','墨黑 17212A']
$('#colors').innerHTML=palette.map((v,i)=>{let [n,c]=v.split(' ');return `<button style="background:#${c};color:${[0,3,5].includes(i)?'white':'#101820'}">${n}<small>#${c}</small></button>`}).join('')
all('#colors button').forEach(b=>b.onclick=async()=>{let c=b.lastChild.textContent;try{await navigator.clipboard.writeText(c);$('#note').textContent='已复制 '+c}catch{$('#note').textContent='色值 '+c}})
let who=0, mood=0
const names=['小联联','小赛赛']
const art=i=>'expressions/'+who+'-'+i+'.webp'
const zoom=document.createElement('dialog')
zoom.innerHTML='<button aria-label="关闭大图">×</button><img><h3></h3><a download>下载表情图</a>'
document.body.append(zoom)
zoom.onclick=e=>{if(e.target===zoom||e.target.tagName==='BUTTON')zoom.close()}
function show(){
  const [m,t,c,v,line]=cards[who*20+mood], caption=names[who]+' · '+m
  all('.tabs button').forEach((b,i)=>{
    b.classList.toggle('on',i===who)
    b.setAttribute('aria-pressed',i===who)
  })
  all('#options button').forEach((b,i)=>{
    b.classList.toggle('on',i===mood)
    b.setAttribute('aria-pressed',i===mood)
  })
  $('#scene').innerHTML=`<button class="enlarge" aria-label="放大查看${caption}"><img src="${art(mood)}" alt="${caption}"><span aria-hidden="true">⛶</span></button><div><strong>${caption}</strong><h3>${t}</h3><p>${c} · ${line}</p><p>${v}</p><small>0–1 秒站定　1–2 秒眼眉先动　2–5 秒动作展开　5–8 秒收势回位</small></div>`
  $('.enlarge').onclick=()=>{
    $('dialog img').src=art(mood)
    $('dialog img').alt=caption
    $('dialog h3').textContent=caption
    $('dialog a').href=art(mood)
    $('dialog a').download=caption+'.webp'
    zoom.showModal()
  }
}
function gallery(){
  $('#act').dataset.player=who
  $('#options').innerHTML=cards.slice(20*who,20*who+20).map(([m],i)=>`<button><img src="${art(i)}" alt="">${m}</button>`).join('')
  all('#options button').forEach((b,i)=>b.onclick=()=>{
    mood=i;show()
    const pic=$('.enlarge')
    if(pic.getBoundingClientRect().bottom>innerHeight)pic.scrollIntoView({block:'center'})
  })
  show()
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>{who=i;gallery()})
gallery()
const tracks={theme:'往前冲，身后有我',sea:'听海的声音',l:'小联联 · 角色声音',s:'小赛赛 · 角色声音'},a=$('audio')
$('#tracks').innerHTML=Object.entries(tracks).map(([k,v])=>`<button data-src="${k}">▶　${v}</button>`).join('')
let key='theme'
function update(){all('[data-src]').forEach(b=>{let on=key===b.dataset.src&&!a.paused;b.classList.toggle('playing',on);let icon=on?'Ⅱ':'▶';if(b.matches('.music')){b.firstChild.textContent=icon;b.children[1].textContent=on?'暂停主题曲':'播放主题曲'}else b.textContent=icon+'　'+(b.closest('.person')?(on?'暂停':'听声音'):tracks[b.dataset.src])})}
a.onplay=a.onpause=a.onended=update
all('[data-src]').forEach(b=>b.onclick=()=>{if(key!==b.dataset.src){key=b.dataset.src;a.src=key+'.mp3'}if(a.paused)a.play().catch(()=>{if(a.error)b.textContent='播放失败，点击重试'});else a.pause()})
function nav(){let links=all('nav a'),active=links.filter(l=>$(l.hash).getBoundingClientRect().top<150).pop();if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)active=links.at(-1);links.forEach(l=>l.classList.toggle('on',l===active))}
addEventListener('scroll',nav);nav()
