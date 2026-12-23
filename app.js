const $=id=>document.getElementById(id),esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),main=$('main');
const nav={home:'首頁',book:'讀茶書',regions:'地方茶誌',tea:'茶品圖鑑',design:'設計研究',goods:'選貨',find:'搜尋'};
const chapters=[[1,'一碗，一壺'],[5,'茶與海路'],[28,'地方茶誌'],[75,'三地對飲'],[85,'器物與手藝'],[97,'茶品圖鑑'],[193,'索引與出處']];
const src=(u,label='查看原站')=>{
 if(!/^https?:\/\//.test(u))return '';
 const st=D.checks[u],a=D.alts[u],tip=!st?'未逐條測試，或需登入':st==='200'?'':st==='404'?'原頁失效':st==='未能連線'?'連線未成功':'需手動核對';
 const link=(v,name)=>'<a rel="noopener noreferrer" target="_blank" href="'+esc(v)+'">'+esc(name)+' ↗</a>';
 return '<div class="source">'+(st==='404'?esc(label):link(u,label))+'<small>'+esc(new URL(u).hostname.replace(/^www\./,''))+(tip?' · '+tip:'')+'</small>'+(a?link(a,'相關資料補查'):'')+'</div>'
}
let pin=new Set();try{pin=new Set(JSON.parse(localStorage.getItem('tea-list')||'[]'))}catch{}
function home(){
main.innerHTML='<section class="hero"><div><small>茶朝夕　／　香港 · 松江</small><h1>茶之間<br>資料室</h1><p>宋人點茶，為何以白為上？從一碗茶的顏色出發，沿着茶葉、手藝和器物，讀懂今天的日本茶。</p><div class="actions"><a class="btn" href="#book/6">從宋代點茶讀起 →</a><a href="#goods">翻閱選貨筆記</a></div></div><figure><img src="art/tea.jpg" alt="一碗薄茶與一壺焙茶，茶朝夕創作影像"></figure></section><div class="line"><h2>研究索引</h2><a href="#find">搜尋全站 ↗</a></div><div class="grid">'+[
['book','20','一碗，一壺','200 頁','從唐宋製茶、江戶煎茶到中日台對飲。逐頁翻讀研究初稿。'],
['regions','10','日本地方茶誌','47 地','從北海道的雪下茶樹，到沖繩首里的白泡。'],
['tea','34','茶品圖鑑','96 款','按商號或茶種查茶，對讀產品介紹與不同人的試飲感受。'],
['design','03','設計與傳播',D.room.length+' 筆','比較茶品牌的包裝、手冊、取景和社交帖文。'],
['goods','15','選貨筆記','80 筆 ＋ 松江補遺','從釉色、器型、售價到起訂量，對照茶品與器具的公開資料。'],
['refs','09','查證來源','307 筆','依茶書頁碼追查原始出處，對照歷史記述與當代研究。']
].map(([k,img,h,n,p])=>'<a class="tile" href="#'+k+'"><img loading="lazy" src="art/'+img+'.png" alt=""><small class="badge">'+n+'</small><h3>'+h+'　↗</h3><p>'+p+'</p></a>').join('')+'</div>'}
function book(n){
 n=Math.max(1,Math.min(200,parseInt(n)||1))
 let refs=D.refs.filter(r=>+r[0]===n)
 main.innerHTML='<form class="jump" id="jump"><a href="#book/'+Math.max(1,n-1)+'">← 上頁</a><input id="number" type="number" min="1" max="200" value="'+n+'" aria-label="頁碼"> / 200 <button>跳頁</button><a href="#book/'+Math.min(200,n+1)+'">下頁 →</a><a href="#find">查找內文</a></form><div class="book"><a href="book/'+n+'.jpg" target="_blank"><img src="book/'+n+'.jpg" alt="一碗，一壺 第 '+n+' 頁，按圖放大"></a><aside><small class="badge">茶朝夕　／　研究初稿 03</small><h2>一碗，一壺</h2>'+chapters.map(([i,t])=>'<a class="toc" href="#book/'+i+'"><span class="num">'+String(i).padStart(3,'0')+'</span>　'+t+'</a>').join('')+'<h3>本頁查考</h3>'+(refs.map(r=>src(r[3],r[2])).join('')||'<a href="#refs">查看全書來源索引 ↗</a>')+'<details><summary>閱讀文字</summary><p>'+esc(D.pages[n-1]||'封底')+'</p></details></aside></div>'
 $('jump').onsubmit=e=>{e.preventDefault();location.hash='book/'+$('number').value}
}
const pg=n=>'<a href="#book/'+Number(n)+'">茶書第 '+Number(n)+' 頁 →</a>';
const text=x=>'<p>'+esc(x)+'</p>',head=x=>'<h3>'+esc(x)+'</h3>',badge=x=>'<small class="badge">'+esc(x)+'</small>';
let rows=[]
function row(k,g,t,s,body,extra='',key=''){rows.push({k,g,t,s,body,extra,key})}
for(const x of D.regions)row('regions',x.no<=34?'北海道與東北':x.no<=41?'關東':x.no<=50?'中部與三重':x.no<=57?'近畿':x.no<=62?'中國地方':x.no<=66?'四國':'九州與沖繩',x.area+' · '+x.title,x.body+x.tip,text(x.body)+'<div class="quote">'+text(x.tip)+'</div>'+src(x.source),pg(x.no))
for(const r of D.teas){
 let [n,b,t,area,type,series,desc,review]=r
 let axes=[Number(n)>=175?'焙香':'鮮味','甜感','苦味','澀感','厚度','餘韻']
 row('tea',b,t, r.slice(1,14).join(' '),badge(type+'　／　'+series)+text(area)+text(desc)+(review?'<div class="quote">'+text(review)+'</div>':'<small>未有可配對的外部試飲。</small>')+'<details><summary>六項風味紀錄</summary><div class="tags">'+axes.map((v,i)=>'<div><b>'+v+'</b>'+esc(r[i+8]||'未記述')+'</div>').join('')+'</div></details>'+src(r[14],'茶品出處')+src(r[15],'試飲出處'),pg(n))
}
for(let [g,t,l,u] of D.room)row('design',g,t,l+' '+u,text(l)+src(u))
for(let [i,g,t,v,p,m,u] of D.items){
 let key=i+' '+t
 row('goods',g,t,[i,v,p,m,u].join(' '),'<small>'+esc(v)+'</small><p class="money">'+esc(p)+'</p>'+text('起訂條件　'+m)+src(u,i===66?'平台入口':g==='標準'?'查閱標準':'原站資料與圖片'),'<button data-pin="'+esc(key)+'"></button>',key)
}
for(let [n,t,l,u] of D.refs)row('refs',chapters.filter(c=>c[0]<=+n).pop()[1],t,n+' '+l+' '+u,src(u,l),pg(n))
for(let [i,t] of D.pages.entries())row('book','茶書',t.split('\n').slice(i===0?0:5, i===0?1:7).join(' ')||'封底',t,text(t.slice(0,102)),pg(i+1))
const notes={regions:'按茶書順序走過日本四十七個都道府縣。記錄種植、製茶、器物和地方飲俗。',tea:'商號所在地未必是茶葉產地。六項紀錄整理自品牌及外部試飲，未記述不等於沒有這種味道。',design:'從茶品牌的設計手冊到茶席影片。對照編排和取景方法，原作請到出處觀看。社交帖文編號為收錄次序。',goods:'80 筆資料分列不同款式，另收松江 3 筆補遺。標價與起訂量為 2026 年 12 月的資料快照，未向商戶確認。只供研究，未計運費，並無出售。請到原站核對實物、庫存和轉售條件。',refs:'按頁查閱茶書所引資料。重複引用的來源會依頁列出。',find:'搜尋茶書全文、地區、茶名、設計、選貨及參考來源。'}
function library(k,start){
 const all=rows.filter(x=>k==='find'||x.k===k),goods=k==='goods'
 const groups=[...new Set(all.map(x=>k==='find'?nav[x.k]||'查證來源':x.g))]
 main.innerHTML='<div class="intro"><small class="badge">茶之間　／　'+(k==='design'?'2026.12.21':'2026.12.22')+' 收錄</small><h1>'+(k==='goods'?'選貨筆記':k==='design'?'設計與傳播':nav[k]||'查證來源')+'</h1><p>'+notes[k]+'</p></div>'+(goods?'<div class="stripe"><img src="art/20.png" alt="茶碗及茶筅示意"><span>茶朝夕器物示意　／　按原站連結查看各款商品相片。<br><small>按「收藏」可在這個瀏覽器保留選擇。</small></span></div>':'')+'<div class="filters"><input type="search" id="q" aria-label="關鍵字" placeholder="輸入茶名、地區或關鍵字"><select aria-label="分組" id="group"><option value="">全部'+(k==='tea'?'商號':'分類')+'</option>'+groups.map(g=>'<option>'+esc(g)+'</option>').join('')+'</select>'+(goods?'<button id="only">只看收藏</button>':'')+'<span id="count"></span></div><div id="list" class="grid compact"></div><div class="pager" id="pager"></div>'
 let only=false,offset=0
 function show(){
 let val=$('q').value.toLowerCase().trim(),filter=$('group').value
 let found=all.filter(x=>(!only||pin.has(x.key))&&(!filter||(k==='find'?nav[x.k]||'查證來源':x.g)===filter)&&[x.t,x.g,x.s].join(' ').toLowerCase().includes(val))
 if(offset>=found.length)offset=0
 $('count').textContent=found.length+' 筆'+(goods?'　已收藏 '+pin.size+' 款':'')
 $('list').innerHTML=found.slice(offset,offset+12).map(x=>'<article>'+badge((k==='find'?(nav[x.k]||'查證來源')+'　／　':'')+x.g)+head(x.t)+x.body+x.extra+'</article>').join('')||'<p>未有符合條件的紀錄。</p>'
 for(let el of document.querySelectorAll('[data-pin]')){
 let id=el.dataset.pin;el.textContent=pin.has(id)?'已收藏 ✓':'＋ 收藏';el.classList.toggle('on',pin.has(id))
 el.onclick=()=>{pin.has(id)?pin.delete(id):pin.add(id);try{localStorage.setItem('tea-list',JSON.stringify([...pin]))}catch{}show()}
 }
 $('pager').innerHTML=(offset?'<button id="prev">上一頁</button>':'')+(found.length>12?Math.floor(offset/12+1)+' / '+Math.ceil(found.length/12):'')+(offset+12<found.length?'<button id="next">下一頁</button>':'')
 for(let id of ['next','prev'])if($(id))$(id).onclick=()=>{offset+=id==='next'?12:-12;show();$('q').scrollIntoView()}
 }
 if(goods)$('only').onclick=()=>{only=!only;$('only').classList.toggle('on',only);offset=0;show()}
 $('q').oninput=$('group').onchange=()=>{offset=0;show()};show()
}
function render(){
 let [k,n]=location.hash.slice(1).split('/');k=Object.hasOwn(nav,k)||['refs','about'].includes(k)?k:'home'
 document.querySelector('nav').innerHTML=Object.entries(nav).map(([key,v])=>'<a class="'+(key===k?'sel':'')+'" href="#'+key+'">'+v+'</a>').join('')
 if(k==='home')home();else if(k==='book')book(n);else if(k==='about')main.innerHTML='<div class="prose intro"><h1>資料說明</h1><h3>茶朝夕・茶之間</h3><p>茶朝夕在香港整理日本茶與東亞飲茶文化。松江是文化靈感。圖中印章年款為設計落款。</p><h3>版本與出處</h3><p>設計索引取自 2026 年 12 月 21 日的資料室。茶書、地方誌、產品及選貨以 12 月 22 日的研究稿為本。日期是資料整理日，原作發表時間以各來源為準。書中部分插圖為生成影像，不能用作實物或產地證明。</p><p>12 月 24 日檢測公開連結。網頁有回應只代表當時可連線。Instagram 未逐帖測試，部分網站需要登入。原頁失效時另列相關來源，不能據此核實舊版頁碼或商品。價格、規格、進貨資格與庫存未經供應商確認。</p><p>第三方照片、影片及品牌手冊請於原站查看。收藏只存於目前瀏覽器，可逐款取消。本站不接收訂單。</p><a href="#refs">查證來源 →</a></div>';else library(k)
 window.scrollTo(0,0)
}
onhashchange=render;render()
