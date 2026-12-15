(()=>{
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),AN=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const TRACKER='https://claude.ai/artifact/JdnWN1jAFYy8Vy5SEVhGuF';$('back').href=TRACKER;
const BSM='بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const AN0=t=>t.replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g,'').replace(/[ٱأإآاء]/g,'').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^ء-ي]/g,'');
function lev(a,b){const m=a.length,n=b.length;if(!m)return n;if(!n)return m;let p=Array.from({length:n+1},(_,j)=>j);for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
const near=(a,b)=>{if(!a||!b)return false;if(a===b)return true;const L=Math.max(a.length,b.length);return lev(a,b)<=(L<=3?0:L<=5?1:L<=8?2:3)};
const MQ={2:[1],3:[1],7:[1],10:[1],11:[1],12:[1],13:[1],14:[1],15:[1],19:[1],20:[1],26:[1],27:[1],28:[1],29:[1],30:[1],31:[1],32:[1],36:[1],38:[1],40:[1],41:[1],42:[1,2],43:[1],44:[1],45:[1],46:[1],50:[1],68:[1]};
const LN=new Set(['لف','لم','ميم','ر','صد','كف','ه','ي','عين','طه','ط','سين','ح','حم','قف','نون','يس','طس','طسم','لمر','لر','لمص','كهيعص','عسق']),OPEN=new Set(['عوذ','بلله','من','لشيطن','لرجيم','بسم','لله','لرحمن','لرحيم']);
let SU=[],rc=null;
function rcAdv(r){while(r.i<r.E.length&&r.E[r.i].m){r.E[r.i].st=1;r.i++}if(r.i>=r.E.length)r.done=true}
function rcNew(sg,Q){const E=[];let o=0;for(const{s,a:A,b:B}of sg)for(let a=A;a<=B;a++,o++)Q[s][a-1].split(/\s+/).filter(Boolean).forEach((w,k)=>{const n=AN0(w),l=E[E.length-1];if(!n){if(l&&l.o===o)l.t+=' '+w;return}E.push({t:w,n,s,a,o,m:!!(MQ[s]&&MQ[s].includes(a)&&k===0),st:0})});
 const r={sg,E,i:0,err:-1,mist:0,hint:0,buf:'',used:{},on:false,msg:'',heard:'',done:false,rec:null};rcAdv(r);return r}
function feed(r,w){if(r.done)return;const n=AN0(w);if(!n)return;const E=r.E,e=E[r.i],nx=E[r.i+1];
 const ok=k=>{for(let x=0;x<k&&r.i<E.length;x++){E[r.i].st=r.err===r.i?2:1;r.i++}r.err=-1;r.buf='';r.msg='';rcAdv(r)};
 if(near(n,e.n))return ok(1);
 if(r.buf&&near(r.buf+n,e.n))return ok(1);
 if(nx&&near(n,e.n+nx.n))return ok(2);
 if(e.n.startsWith(r.buf+n)&&(r.buf+n).length<e.n.length){r.buf+=n;return}
 if(r.i>0&&E[r.i-1].m&&LN.has(n))return;
 if(!E.some(z=>z.st&&!z.m)&&OPEN.has(n))return;
 r.buf='';
 if(r.err===r.i&&E.slice(Math.max(0,r.i-40),r.i).some(z=>near(n,z.n)))return;
 let j=-1;if(n.length>=3)for(let x=r.i+1;x<Math.min(E.length,r.i+40);x++)if(near(n,E[x].n)){j=x;break}
 if(r.err!==r.i)r.mist++;r.err=r.i;
 r.msg=j>=0&&E[j].o!==e.o?'You jumped ahead to ayah '+E[j].a+'. Go back to ayah '+e.a+' and recite the underlined word.':j>=0?'You missed a word. Recite the underlined word.':'That was not the next word of ayah '+e.a+'. Recite the underlined word.'}
function rcText(r){const cur=r.done?1e9:r.E[r.i].o,multi=r.sg.length>1;let h='',lo=-1,la=0,full=true;
 r.E.forEach((z,x)=>{if(z.o>cur+1)return;if(z.o!==lo){if(lo>=0)h+=(full?`<span class="ae">${AN(la)}</span>`:'')+' ';if(z.a===1||(multi&&(lo<0||r.E[x-1].s!==z.s))){h+=`<span class="sn">${esc(SU[z.s-1][1])}</span>`;if(z.a===1&&z.s!==1&&z.s!==9)h+=`<span class="bis">${BSM}</span>`}lo=z.o;la=z.a;full=true}if(!z.st)full=false;
  const c=z.st===1?'':z.st===2?'fx':z.st===3?'hn':'h'+(x===r.i?' cur':'')+(x===r.err?' err':'');h+=`<span class="rw ${c}">${esc(z.t)}</span> `});
 if(lo>=0&&full)h+=`<span class="ae">${AN(la)}</span>`;return h}
function rcStat(r){const n=r.E.filter(z=>z.st).length;if(r.done)return`Finished. ${r.E.length} words, ${r.mist} ${r.mist===1?'mistake':'mistakes'}, ${r.hint} ${r.hint===1?'word':'words'} shown.`+(r.mist+r.hint?' Red wavy lines show where you slipped.':' A clean recitation, masha\'Allah.');
 return(r.on?'Listening. ':'Paused. ')+`${SU[r.E[r.i].s-1][0]}, ayah ${r.E[r.i].a}, ${n} of ${r.E.length} words.`+(r.heard?' Heard: '+r.heard:'')}
function upd(){const r=rc;if(!r)return;$('rcp').innerHTML=rcText(r);$('rcs').textContent=rcStat(r);$('rcm').textContent=r.msg;$('rcm').hidden=!r.msg;
 const g=$('rcgo');g.textContent=r.on?'Pause':'Start reciting';g.disabled=!SR||r.done;$('rchn').disabled=r.done;const c=document.querySelector('.rw.cur');if(c&&r.on)c.scrollIntoView({block:'nearest',behavior:'smooth'})}
function mic(on){const r=rc;if(!r)return;if(!on){r.on=false;const g=r.rec;r.rec=null;if(g)try{g.stop()}catch(e){}upd();return}
 if(!SR||r.on)return;const g=new SR();g.lang='ar-SA';g.continuous=true;g.interimResults=true;r.used={};r.msg='';
 g.onresult=e=>{if(rc!==r||r.rec!==g)return;for(let k=e.resultIndex;k<e.results.length;k++){const x=e.results[k],ws=x[0].transcript.trim().split(/\s+/).filter(Boolean),up=x.isFinal?ws.length:ws.length-1;r.heard=x[0].transcript.trim();for(let j=r.used[k]||0;j<up;j++)feed(r,ws[j]);r.used[k]=Math.max(r.used[k]||0,up)}if(r.done)mic(false);upd()};
 g.onerror=e=>{if(r.rec!==g)return;const bl='The microphone is blocked. Open "If the microphone does not work" below for the steps, then press Start again.';const m={'not-allowed':bl,'service-not-allowed':'Speech recognition is off. On iPhone turn on Enable Dictation in Settings, General, Keyboard, with Arabic as a dictation language.','audio-capture':'No microphone was found.','network':'Speech recognition needs an internet connection. Check it and press Start again.','language-not-supported':'This browser cannot recognise Arabic. On iPhone add Arabic as a dictation language.'}[e.error];if(m){r.on=false;r.rec=null;r.msg=m;upd()}};
 g.onend=()=>{if(rc===r&&r.on&&r.rec===g){r.used={};try{g.start()}catch(e){r.on=false;r.rec=null;upd()}}};
 r.rec=g;r.on=true;try{g.start()}catch(e){r.on=false;r.rec=null;r.msg='The microphone could not start. Press Start again.'}upd()}
const Q={},getS=s=>Q[s]||(Q[s]=fetch('s/'+s+'.json').then(x=>{if(!x.ok)throw 0;return x.json()}).catch(e=>{delete Q[s];throw e}));
async function open(sg){mic(false);sg=sg.map(({s,a,b})=>{const n=SU[s-1][2];a=Math.min(Math.max(a||1,1),n);return{s,a,b:Math.max(a,Math.min(b||n,n))}});const f=sg[0];$('su').value=f.s;$('fa').value=f.a;$('ta').value=f.b;$('fa').max=$('ta').max=SU[f.s-1][2];
 $('rcs').textContent='Loading.';try{const Q={};for(const x of sg)if(!Q[x.s])Q[x.s]=await getS(x.s);rc=rcNew(sg,Q);upd()}catch(e){$('rcs').textContent='This surah did not load. Check your connection and press Load.'}}
function fromHash(){const sg=location.hash.slice(1).split(',').map(t=>t.match(/^(\d+)(?:-(\d+)-(\d+))?$/)).filter(m=>m&&+m[1]>0&&+m[1]<115).map(m=>({s:+m[1],a:+m[2]||0,b:+m[3]||0})).slice(0,40);open(sg.length?sg:[{s:114,a:0,b:0}])}
$('nosr').hidden=!!SR;
$('su').onchange=()=>{const s=+$('su').value;$('fa').value=1;$('ta').value=SU[s-1][2];location.hash=s+'-1-'+SU[s-1][2]};
$('load').onclick=()=>{const s=+$('su').value;location.hash=s+'-'+(+$('fa').value||1)+'-'+(+$('ta').value||SU[s-1][2])};
$('rcgo').onclick=()=>mic(!(rc&&rc.on));
$('rchn').onclick=()=>{const r=rc;if(!r||r.done)return;r.E[r.i].st=3;r.hint++;r.i++;r.err=-1;r.msg='';r.buf='';rcAdv(r);if(r.done)mic(false);upd()};
$('rcre').onclick=()=>{if(rc)open(rc.sg)};
addEventListener('hashchange',fromHash);
fetch('surahs.json').then(x=>x.json()).then(x=>{SU=x;$('su').innerHTML=SU.map((z,i)=>`<option value="${i+1}">${i+1}. ${esc(z[0])} ${esc(z[1])}</option>`).join('');fromHash()}).catch(()=>{$('rcs').textContent='The page did not load. Check your connection and reload.'});
})();
