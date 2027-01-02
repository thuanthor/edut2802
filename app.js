'use strict'
const get=id=>document.getElementById(id), root=get('main')
const temp=new Map()
function read(k){
 if(temp.has(k))return temp.get(k)
 try{return localStorage.getItem('edut.'+k)||''}catch{return ''}
}
function save(k,v){
 try{localStorage.setItem('edut.'+k,String(v));temp.delete(k)}
 catch{temp.set(k,String(v));get('notice').textContent='Không lưu được trên thiết bị. Hãy tải bài làm trước khi đóng trang.'}
}
const two=n=>String(n+1).padStart(2,'0')
const navItems=[
 ['tong-quan','Tổng quan','home'],['luyen-tap','Luyện tập','quiz'],['soan-bai','Soạn bài','pen'],['thi-thu','Thi thử','time'],['thu-vien','Thư viện','library']
]
const unitIcons=['book','bulb','layers','dialog','board','target']
const types=['Trắc nghiệm','Tình huống','Soạn bài','Thi thử']
const unitUrl=(i,section='')=>`#bai/${i+1}${section?'/'+section:''}`
const quizUrl=i=>'#luyen-tap/'+(i+1)
const caseUrl=i=>'#tinh-huong/'+(i+1)
const complete=i=>read('watch'+i).trim()&&packets[i].checks.every((_,j)=>read('watch'+i+'c'+j))
const total=(n,key)=>Array.from({length:n},(_,j)=>read(key+j)).filter(Boolean).length
const firstOpen=(list,test)=>Math.max(0,list.findIndex((_,i)=>!test(i)))
const nextQuiz=()=>firstOpen(Array(12).fill(0),i=>read('q'+i))
const nextCase=()=>firstOpen(packets,complete)
const pageLink=(url,txt,style='primary')=>`<a class="${style}" href="${url}">${txt}</a>`
const action=(txt,fn,style='primary')=>`<button class="${style}" onclick="${fn}">${txt}</button>`
const external=(url,label)=>`<a href="${url}" class="secondary" target="_blank" rel="noopener">${label} ${icon('up',17)}</a>`
function tabs(links,active){
 return `<div class="tabs">${links.map(([url,label],n)=>`<a href="${url}" ${n===active?'aria-current="page"':''}>${label}</a>`).join('')}</div>`
}
function intro(title,links,active){return `<div class="intro"><h1>${title}</h1>${tabs(links,active)}</div>`}
function studyHeading(n){return intro('Luyện tập',[[quizUrl(nextQuiz()),'Trắc nghiệm'],[caseUrl(nextCase()),'Tình huống']],n)}
function examHeading(n){return intro('Thi thử',[['#thi-thu','Tự luận 90 phút'],['#de-ket-hop','Đề kết hợp']],n)}
function progress(){
 const counts=[total(6,'d'),total(12,'q'),packets.filter((_,i)=>complete(i)).length]
 const n=Math.round(counts[0]/6*100)
 return `<section class="card stats"><h2>Tiến độ học tập</h2><div class="stat-body">
 <div class="ring" style="--percent:${n}%" aria-label="${n}% chuyên đề hoàn thành"><strong>${n}%</strong></div>
 <div>${['Chuyên đề','Trắc nghiệm','Tình huống'].map((x,i)=>`<a href="${['#tong-quan','#luyen-tap','#tinh-huong'][i]}">${x}<b>${counts[i]} / ${[6,12,7][i]}</b></a>`).join('')}</div>
 </div></section>`
}
const bookmarked=i=>!!read('star'+i)
function star(i){
 const selected=bookmarked(i),label=(selected?'Bỏ lưu':'Lưu')+' chuyên đề '+(i+1)
 return `<button class="star" title="${label}" aria-label="${label}" aria-pressed="${selected}" onclick="bookmark(${i},this)">${icon('save',19,selected)}</button>`
}
function bookmark(i,el){
 save('star'+i,bookmarked(i)?'':'1')
 if(get('list')&&savedOnly){listLessons();return}
 const focused=el===document.activeElement,par=el.parentElement
 el.outerHTML=star(i)
 if(focused)par.querySelector('.star').focus()
}
let savedOnly=false
function listLessons(){
 get('savedOnly').setAttribute('aria-pressed',String(savedOnly))
 get('savedOnly').innerHTML=savedOnly?icon('list',16)+' Tất cả':icon('save',16)+' Đã lưu'
 get('list').innerHTML=units.map((u,i)=>{
  if(savedOnly&&!bookmarked(i))return ''
  const done=read('d'+i)
  return `<div class="unit"><a href="${unitUrl(i)}">
  <span class="tile tone${i}">${icon(unitIcons[i],25)}</span>
  <span><strong>${two(i)}. ${u[0]} ${done?`<span class="passed" aria-label="Đã học">${icon('tick',17)}</span>`:''}</strong><small>${u[1]}</small></span>
  ${icon('right',17)}</a>${star(i)}</div>`
 }).join('')||`<div class="empty">${icon('save',28)}<h3>Bạn chưa lưu chuyên đề nào</h3><p>Chọn biểu tượng dấu trang bên cạnh bài muốn xem lại.</p>${action('Xem tất cả','toggleList()','secondary')}</div>`
}
function toggleList(){savedOnly=!savedOnly;listLessons()}
function home(){
 let last=read('last'),i=last===''?-1:Number(last)
 if(!units[i]||read('d'+i))i=firstOpen(units,k=>read('d'+k))
 const done=total(6,'d')
 const targets=[quizUrl(nextQuiz()),caseUrl(nextCase()),'#soan-bai','#thi-thu']
 root.innerHTML=`<section class="hero">
   <div class="identity">${icon('cap',20)} EDUT2802 <i></i> 2 tín chỉ</div>
   <h1>Đại cương về<br>lí luận dạy học</h1>
   <p>${icon('user',18)} Giảng viên<span>Hồ Diệu Khuôn</span></p>
   <a class="start" href="${unitUrl(i)}">${done===6?'Ôn lại bài học':last!==''||done?'Tiếp tục học':'Bắt đầu học'}${icon('arrow',19)}</a>
  </section>
  <div class="dashboard">
   <section class="card roadmap"><div class="flex"><h2>Lộ trình học tập</h2><button id="savedOnly" class="plain" onclick="toggleList()"></button></div><div id="list"></div></section>
   <aside><section class="card quick"><h2>Truy cập nhanh</h2><div class="shortcuts">
   ${types.map((name,k)=>`<a class="tone${[0,1,3,2][k]}" href="${targets[k]}">${spot(k)}${icon('up',16)}<strong>${name}</strong></a>`).join('')}
   </div></section>${progress()}</aside>
  </div>`
 listLessons()
}
function selector(kind,idx){
 const isCase=kind==='case',isQuiz=kind==='quiz'
 let list=(isCase?packets:units).map((u,j)=>{
  const title=isCase?u.name:u[0],link=isCase?caseUrl(j):isQuiz?quizUrl(j*2):unitUrl(j)
  const done=isCase?complete(j):isQuiz?read('q'+(j*2))&&read('q'+(j*2+1)):read('d'+j)
  return `<a href="${link}" ${j===idx?'aria-current="page"':''}><span>${done?icon('tick',17):two(j)}</span>${title}</a>`}).join('')
 return `<details class="card side" open><summary>${isCase?'7 tình huống':'6 chuyên đề'}</summary><div>${list}</div></details>`
}
function fields(prefix,indices){
 root.querySelectorAll('textarea').forEach((el,j)=>{
  const k=prefix+(indices?indices[j]:j)
  el.value=read(k)
  el.oninput=()=>{save(k,el.value);if(get('saveState')&&!temp.has(k))get('saveState').textContent='Đã lưu trên thiết bị';if(get('doneWatch'))watchProgress()}
 })
}
function download(prefix){
 const ls={plan:planLabels,watch:packetPrompts,exam:prompts,mixed}[prefix]
 const text=ls.map((l,i)=>l+'\n'+read(prefix+i)).join('\n\n')
 let a=document.createElement('a')
 a.download='EDUT2802-'+prefix+'.txt'
 a.href=URL.createObjectURL(new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'}))
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
const area=l=>`<label class="field">${l}<textarea rows="4" placeholder="Viết ở đây…"></textarea></label>`
const downloadBtn=(key,title='Tải bài làm')=>action(icon('download',17)+title,`download('${key}')`,'secondary')
const note=(title,body)=>`<div class="note"><h3>${title}</h3><p>${body}</p></div>`
const fold=(title,body)=>`<details class="fold"><summary>${title}</summary><div>${body}</div></details>`
const row=(link,title,ic)=>`<a class="resource" href="${link}">${icon(ic)}<span>${title}</span>${icon('right',17)}</a>`
function finish(i){
 save('d'+i,read('d'+i)?'':'1')
 savedOnly=false
 location.hash='tong-quan'
}
function lesson(i,tab){
 const u=units[i],isWrite=tab==='tu-luan'
 save('last',i)
 const essay=u.slice(11).map((x,k)=>`<h3>${['Vận dụng','Nâng cao'][k]}</h3>${area(x.split('|')[0])}${fold('Đối chiếu gợi ý',x.split('|')[1])}`).join('')
 const content=[1,3,5].map(j=>`<h3>${u[j]}</h3><p>${u[j+1]}</p>`).join('')+
 `<div class="note warm"><div class="eyebrow">Ví dụ môn Tin học</div><h3>${u[7]}</h3><p>${u[8]}</p></div>`
 root.innerHTML=`<a class="back" href="#tong-quan">${icon('left',16)} Lộ trình học tập</a>
 <div class="layout"><article class="card">
   <div class="flex"><span class="eyebrow">Chuyên đề ${two(i)} / 06</span>${star(i)}</div>
   <h1>${u[0]}</h1>
   ${tabs([[unitUrl(i),'Lý thuyết'],[unitUrl(i,'tu-luan'),'Tự luận (2)'],[quizUrl(i*2),'Trắc nghiệm']],isWrite?1:0)}
   ${isWrite?essay:content}
   <h3>Học qua tình huống</h3>
   ${packets.map((p,k)=>p.unit===i?row(caseUrl(k),p.name,p.url.includes('youtube')?'play':'file'):'').join('')}
   <div class="tools split">${action(icon('check',17)+(read('d'+i)?'Bỏ đánh dấu đã học':'Hoàn thành bài'),`finish(${i})`)}
   ${!isWrite?pageLink(unitUrl(i,'tu-luan'),'Làm tự luận '+icon('arrow',17),'text'):pageLink(quizUrl(i*2),'Trắc nghiệm '+icon('arrow',17),'text')}</div>
 </article><aside>${selector('lesson',i)}<div class="tools split">${i?pageLink(unitUrl(i-1),icon('left',16)+' Bài trước','text'):''}${i<5?pageLink(unitUrl(i+1),'Bài sau '+icon('right',16),'text'):''}</div></aside></div>`
 if(isWrite)fields('write'+i)
}
function practice(j){
 const i=Math.floor(j/2),[question,...opts]=units[i][9+j%2].split('|'),correct=+opts[3]
 root.innerHTML=studyHeading(0)+`<div class="layout"><article class="card">
 <div class="flex"><span class="tag">Câu ${j+1} / 12</span><small id="points"></small></div>
 <a href="${unitUrl(i)}" class="back">${icon('book',17)} ${units[i][0]}</a><h2>${question}</h2>
 <div class="answers">${opts.slice(0,3).map((a,k)=>`<button class="opt"><b>${'ABC'[k]}</b>${a}</button>`).join('')}</div>
 <div role="status" id="feedback"></div>
 <div class="tools split">${j?pageLink(quizUrl(j-1),icon('left',16)+' Câu trước','text'):'<span></span>'}${pageLink(quizUrl((j+1)%12),(j===11?'Về câu đầu':'Câu tiếp')+icon('arrow',16))}</div>
 </article><aside>${selector('quiz',i)}</aside></div>`
 const score=()=>get('points').textContent=total(12,'q')+'/12 câu đã làm đúng'
 score()
 const buttons=root.querySelectorAll('.opt')
 buttons.forEach((e,k)=>e.onclick=()=>{
  buttons.forEach(b=>b.disabled=true)
  buttons[correct].classList.add('yes')
  if(k===correct){
   save('q'+j,'1')
   if(read('q'+(2*i))&&read('q'+(2*i+1)))root.querySelector('.side [aria-current] span').innerHTML=icon('tick',17)
  }else e.classList.add('no')
  get('feedback').innerHTML=note(k===correct?'Chính xác!':'Đáp án '+('ABC'[correct]),opts[4])
  score()
 })
}
function watchProgress(){
 const n=packets.filter((_,i)=>complete(i)).length
 get('doneWatch').textContent=n+'/7 bài đã viết và tự đánh giá'
 const s=root.querySelectorAll('.side a span')
 s.forEach((v,i)=>v.innerHTML=complete(i)?icon('tick',17):two(i))
}
function workshop(i){
 const p=packets[i],isVid=p.url.includes('youtube.com'),key='watch'+i
 root.innerHTML=studyHeading(1)+`<div class="layout">
 <article class="card"><div class="flex"><span class="eyebrow">Tình huống ${two(i)}</span><small id="doneWatch"></small></div>
 <h1>${p.name}</h1><a class="back" href="${unitUrl(p.unit)}">${icon('book',16)} ${units[p.unit][0]}</a>
 <div class="note warm"><strong>${p.author}</strong><p>${p.tip}</p>${external(p.url,isVid?'Xem trên YouTube':'Mở đề cương')}</div>
 <small>Học liệu tham khảo bên ngoài. Bài thực hành do Phấn Xanh biên soạn.</small>
 <h3>Thực hành Sư phạm Tin học</h3>${area(p.prompt)}<small id="saveState">Tự lưu trên trình duyệt này</small>
 ${fold('Đối chiếu một phương án',p.key)}
 <h3>Tự đánh giá</h3>${p.checks.map((x,j)=>`<label class="choice"><input type="checkbox" ${read(key+'c'+j)?'checked':''} onchange="save('${key}c${j}',this.checked?'1':'');watchProgress()"> ${x}</label>`).join('')}
 <div class="tools split">${downloadBtn('watch')}${i<6?pageLink(caseUrl(i+1),'Tình huống tiếp '+icon('arrow',16)):pageLink('#thi-thu','Thi thử')}</div></article>
 <aside>${selector('case',i)}</aside></div>`
 fields('watch',[i])
 watchProgress()
}

const packetPrompts=packets.map(p=>p.name+'\n'+p.prompt)
const planSteps=['Mục tiêu','Cách dạy','Tiến trình']
const planIndexes=[[0,1],[2,3,4],[5,6,7,8]]
function plan(step){
 const next=step===2?'':'<a class="primary" href="#soan-bai/'+(step+2)+'">Tiếp tục '+icon('arrow',17)+'</a>'
 root.innerHTML=`<div class="narrow"><div class="intro"><h1>Soạn bài</h1><div class="tools">
 ${action('Điền ví dụ lớp 6','fillPlan()','text')}${downloadBtn('plan','Tải bản soạn')}</div></div>
 <article class="card"><div class="flex"><strong>Khung hoạt động học</strong><small id="saveState">Tự lưu trên thiết bị</small></div>
 ${tabs(planSteps.map((title,k)=>['#soan-bai/'+(k+1),`${k+1}. ${title}`]),step)}
 ${planIndexes[step].map(i=>area(planLabels[i])).join('')}
 ${step==2?fold('Tự rà soát','Học sinh tạo ra gì? Dấu hiệu nào chứng minh đã đạt mục tiêu? Nếu thiếu máy tính, học sinh vẫn làm được phần nào?'):''}
 <div class="tools split">${step?pageLink('#soan-bai/'+step,icon('left',17)+' Quay lại','text'):external(refs[2][1],'Xem Phụ lục IV')}${next||downloadBtn('plan','Tải bản soạn')}</div></article></div>`
 fields('plan',planIndexes[step])
}
function fillPlan(){
 if(planLabels.some((_,i)=>read('plan'+i))&&!confirm('Thay cả 9 ô trong bản soạn bằng ví dụ lớp 6?'))return
 sample.forEach((v,i)=>save('plan'+i,v))
 render()
}
function tick(){
 const el=get('clock')
 if(!el)return
 const left=read('end')?Math.max(0,Math.ceil((+read('end')-Date.now())/1000)):5400
 el.textContent=left?Math.floor(left/60)+':'+String(left%60).padStart(2,'0'):'Hết giờ'
}
function timer(){
 if(read('end')&&+read('end')>Date.now()&&!confirm('Dừng đồng hồ và đặt lại 90 phút? Bài làm vẫn được giữ.'))return
 save('end',read('end')?'':Date.now()+5400000)
 get('timer').textContent=read('end')?'Đặt lại đồng hồ':'Bắt đầu 90 phút'
 tick()
}
function exam(){
 const review=`<p>Đối chiếu câu 1 với ví dụ ở chuyên đề 03. Ở câu 2, cho học sinh diễn đạt thuật toán bằng lời và sơ đồ, đổi sản phẩm để chạy thử rồi thảo luận điểm chưa rõ.</p>
 <p>Mỗi mục tự chọn được 1 điểm luyện tập.</p>${checks.map((c,i)=>`<label class="choice"><input type="checkbox" ${read('c'+i)?'checked':''} onchange="save('c${i}',this.checked?'1':'');mark()"> ${c}</label>`).join('')}<b id="total"></b>`
 root.innerHTML=`<div class="narrow">${examHeading(0)}<article class="card">
 <div class="timer flex"><strong>${icon('time',23)} <time id="clock"></time></strong><button class="primary" id="timer" onclick="timer()">${read('end')?'Đặt lại đồng hồ':'Bắt đầu 90 phút'}</button></div>
 <p>Đề tự soạn dựa trên bản đề học kỳ II năm 2025–2026. Hình thức thi của lớp hiện tại chưa được xác nhận.</p>
 <small>Đồng hồ vẫn chạy khi rời trang. Bạn có thể sửa bài sau khi hết giờ.</small>
 ${prompts.map(area).join('')}${fold('Gợi ý và tự đánh giá trên 10 điểm',review)}
 <div class="tools split"><small id="saveState">Tự lưu trên thiết bị</small>${downloadBtn('exam')}</div></article></div>`
 fields('exam');mark();tick()
}
function mark(){get('total').textContent='Tự đánh giá · '+total(10,'c')+'/10'}
function mix(){
 const hints=['Nêu dấu hiệu đổi cách hiểu sau khi kiểm chứng. Cho học sinh đoán công thức sau sao chép, thử trên máy, giải thích thay đổi rồi áp dụng sang ô mới.','Xác định mục tiêu phân biệt hai khái niệm, giao hai bộ dữ liệu cho cặp học sinh. Yêu cầu chọn biểu đồ và bảo vệ lựa chọn. Chốt rằng lựa chọn phụ thuộc câu hỏi cần trả lời. Đánh giá theo độ chính xác, lí do và khả năng phát hiện cách trình bày gây hiểu sai.']
 root.innerHTML=`<div class="narrow">${examHeading(1)}<article class="card">
 <p>Đề bổ trợ tự soạn. <a class="text" href="${extraExam}" target="_blank" rel="noopener">Bản tham khảo trên Studocu ${icon('up',16)}</a>. Chưa có xác nhận về hình thức thi của lớp.</p>
 <h3>Phần 1 · Chọn cách tổ chức</h3><p>Ba thành viên tìm hiểu ba loại dữ liệu khác nhau, sau đó mỗi em sang nhóm mới và hướng dẫn các bạn. Đâu là dấu hiệu quyết định để gọi đây là mảnh ghép?</p>
 ${['Dùng phiếu lớn','Chuyên gia chia sẻ để hoàn thành nhiệm vụ tổng hợp','Mỗi nhóm có ba bạn'].map((s,i)=>`<button class="opt"><b>${'ABC'[i]}</b>${s}</button>`).join('')}<div id="mixfb" role="status"></div>
 ${mixed.map((s,i)=>`<h3>Phần ${i+2} · ${i?'Tự luận dài':'Tự luận ngắn'}</h3>${area(s)}${fold('Gợi ý tự chấm',hints[i])}`).join('')}
 <div class="tools split"><small id="saveState">Tự lưu trên thiết bị</small>${downloadBtn('mixed','Tải phần tự luận')}</div></article></div>`
 fields('mixed')
 const buttons=root.querySelectorAll('.opt')
 function select(i){
  buttons.forEach((b,j)=>{b.classList.remove('yes','no');if(j===i)b.classList.add(j===1?'yes':'no')})
  get('mixfb').textContent=i===1?'Đúng. Nhiệm vụ cuối cần kiến thức của các chuyên gia.':'Hãy xét cách phân phối kiến thức giữa hai vòng nhóm.'
 }
 buttons.forEach((e,i)=>e.onclick=()=>{save('mixedChoice',i);select(i)})
 if(read('mixedChoice')!=='')select(+read('mixedChoice'))
}
const resourceLink=(url,l,sub)=>`<a class="resource" href="${url}" target="_blank" rel="noopener">${icon('file')}<span>${l}<small>${sub}</small></span>${icon('up',17)}</a>`
function library(){
 root.innerHTML=`<div class="intro"><h1>Thư viện</h1>${action(icon('search',18)+' Tìm tài liệu','findAll(true)','secondary')}</div>
 <div class="grid2">${[['Tài liệu giảng dạy',[2,3,4,0]],['Tài liệu ôn tập',[1,5,6,7]]].map(([t,ids])=>`<section class="card"><h2>${t}</h2>${ids.map(i=>resourceLink(refs[i][1],...refs[i][0].split(' · '),new URL(refs[i][1]).hostname)).join('')}</section>`).join('')}</div>
 <div class="note flex"><div><h3>Học liệu cộng đồng</h3>6 video và 1 đề cương kèm bài tập Sư phạm Tin học</div>${pageLink('#tinh-huong','Xem tình huống '+icon('arrow',18))}</div>
 <small>Một số nguồn yêu cầu đăng nhập. Quy định thi và cách tính điểm theo thông báo của lớp.</small>`
}
const catalog=[
 ...units.map((u,i)=>[unitUrl(i),u[0],'Chuyên đề '+two(i),u.slice(1,9).join(' ')]),
 ...packets.map((p,i)=>[caseUrl(i),p.name,'Tình huống '+two(i),p.tip+' '+p.prompt+' '+p.author]),
 ...navItems.slice(1).map(([hash,title])=>['#'+hash,title,'Chức năng','']),
 ['#de-ket-hop','Đề kết hợp','Thi thử','trắc nghiệm tự luận'],
 ...refs.map(([l,url])=>[url,l,'Tài liệu','']),
 ...units.flatMap((u,i)=>[0,1].map(j=>[quizUrl(2*i+j),u[9+j].split('|')[0],'Trắc nghiệm',u[0]]))
]
const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
function searchResults(){
 const q=normalize(get('term').value.trim())
 const matches=catalog.filter(([,name,tag,extra])=>(!libraryOnly||tag==='Tài liệu')&&normalize([tag,name,extra].join(' ')).includes(q))
 matches.sort((a,b)=>Number(normalize(b[1]).includes(q))-Number(normalize(a[1]).includes(q)))
 get('results').scrollTop=0
 get('results').innerHTML=matches.map(([url,name,tag])=>url.startsWith('https')?resourceLink(url,name,tag):`<a class="resource" href="${url}">${icon('book')}<span>${name}<small>${tag}</small></span>${icon('right',17)}</a>`).join('')||'<p class="empty">Không có kết quả. Thử một từ khóa ngắn hơn.</p>'
}
const modal=get('finder')
let libraryOnly=false
const defaultHint=get('term').placeholder
function findAll(inLibrary=false){
 libraryOnly=inLibrary
 const term=get('term')
 term.value=''
 term.placeholder=libraryOnly?'Tìm tài liệu trong Thư viện…':defaultHint
 searchResults()
 modal.showModal()
 term.focus()
}
get('search').innerHTML=icon('search',21)
get('search').onclick=()=>findAll()
get('close').innerHTML=icon('close')
get('close').onclick=()=>modal.close()
get('results').onclick=e=>{if(e.target.closest('a'))modal.close()}
modal.onclick=e=>{if(e.target===modal)modal.close()}
get('term').oninput=searchResults
get('term').onkeydown=e=>{if(e.key==='Enter')get('results').querySelector('a')?.click()}
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(!modal.open)findAll()}
})
function theme(dark){
 document.documentElement.dataset.theme=dark?'dark':'light'
 const btn=get('theme')
 btn.title=dark?'Chuyển sang nền sáng':'Chuyển sang nền tối'
 btn.setAttribute('aria-label',btn.title)
 btn.innerHTML=icon(dark?'sun':'moon',21)
}
get('theme').onclick=()=>{
 const dark=document.documentElement.dataset.theme!=='dark'
 save('theme',dark?'dark':'light')
 theme(dark)
}
theme(read('theme')==='dark')
function render(){
 const [slug,n,part]=location.hash.slice(1).split('/')
 const idx=(max,fallback=0)=>Number.isInteger(+n)&&+n>0&&+n<=max?+n-1:fallback
 let active=0
 switch(slug){
  case 'bai':lesson(idx(6),part);break
  case 'luyen-tap':active=1;practice(idx(12,nextQuiz()));break
  case 'tinh-huong':active=1;workshop(idx(7,nextCase()));break
  case 'soan-bai':active=2;plan(idx(3));break
  case 'thi-thu':active=3;exam();break
  case 'de-ket-hop':active=3;mix();break
  case 'thu-vien':active=4;library();break
  default:home()
 }
 document.querySelector('nav').innerHTML=navItems.map(([hash,label,ic],i)=>`<a href="#${hash}" ${i===active?'aria-current="page"':''}>${icon(ic,18)}${label}</a>`).join('')
 const sidebar=root.querySelector('.side')
 if(sidebar&&matchMedia('(max-width:800px)').matches)sidebar.open=false
 document.title=(root.querySelector('h1')?.textContent.replace('vềlí','về lí')||'EDUT2802')+' · Phấn Xanh'
 if(modal.open)modal.close()
 root.focus({preventScroll:true})
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
document.querySelector('.skip').onclick=e=>{e.preventDefault();root.focus()}
setInterval(tick,1000)
render()
