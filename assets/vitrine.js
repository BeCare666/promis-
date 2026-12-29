'use strict';
const $=q=>document.querySelector(q),$$=q=>[...document.querySelectorAll(q)],calme=matchMedia('(prefers-reduced-motion:reduce)').matches,F=n=>Math.round(n).toLocaleString('fr-FR').replace(/\s/g,'\u00a0');
/* film : les images suivent le doigt */
const NF=48,film=$('.film'),cv=$('.film canvas'),cx=cv.getContext('2d'),im=[];let large=null,voulu=0,vu=-1;
const charge=i=>im[i]??=new Promise(k=>{const m=new Image;m.onload=()=>{im[i].ok=m;k();if(Math.abs(i-voulu)<5)peint(1)};m.onerror=k;m.src=`/assets/film/${large?'d':'m'}${String(i).padStart(2,'0')}.webp`});
const proche=i=>{for(let d=0;d<NF;d++)for(const j of[i-d,i+d])if(im[j]?.ok)return j;return-1};
function peint(f){const j=proche(voulu);if(j<0||j===vu&&!f)return;vu=j;const m=im[j].ok,W=cv.width,H=cv.height,k=Math.max(W/m.width,H/m.height)*(large?1:1.07),w=m.width*k,h=m.height*k;cx.drawImage(m,large?Math.min(0,Math.max(W-w,.74*W-.719*w)):(W-w)/2,large?H-h:0,w,h)}
async function taille(){const l=innerWidth/innerHeight>=1,d=Math.min(devicePixelRatio||1,2);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;if(l!==large){large=l;im.length=0;vu=-1;await charge(calme?NF-1:0);peint(1);if(calme)return;const lent=navigator.connection?.saveData||/2g/.test(navigator.connection?.effectiveType||'');for(const p of lent?[6]:[8,4,2,1])await Promise.all([...Array(NF).keys()].filter(i=>i%p===0||i===NF-1).map(charge))}else peint(1)}
const T=$$('.film .t'),R=[[-1,.24],[.3,.66],[.74,2]];
/* quatre moments */
const mo=$('.mo'),pas=$$('.mo .pas'),ec=$$('.mo .tel img');let ici=-1;
function suit(){const y=scrollY,H=innerHeight;
 if(!calme){const p=Math.max(0,Math.min(1,y/(film.offsetHeight-H)));voulu=Math.round(Math.min(1,p/.88)*(NF-1));peint();T.forEach((e,i)=>{const[a,b]=R[i],o=Math.max(0,Math.min(1,Math.min((p-a)/.05,(b-p)/.05)));e.style.opacity=o;e.style.transform=`translateY(${p<a+.05?(1-o)*40:(o-1)*40}px)`;e.style.visibility=o?'visible':'hidden'})}
 const a=mo.offsetTop,n=Math.max(0,Math.min(pas.length-1,Math.round((y-a)/H)));
 if(n!==ici){ici=n;const e=pas[n].dataset;mo.style.backgroundColor=e.c;pas.forEach((q,i)=>q.classList.toggle('on',i===n))}
 const v=Math.max(0,Math.min(ec.length-1,Math.floor(((y-a)/H+.5)/pas.length*ec.length)));ec.forEach((q,i)=>{q.className=i===v?'on':i<v?'av':''});
 let clair=1;for(const s of $$('[data-n]')){const r=s.getBoundingClientRect();if(r.top<=34&&r.bottom>34)clair=0}$('.top').classList.toggle('s',!!clair)}
let att=0;addEventListener('scroll',()=>{if(!att){att=1;requestAnimationFrame(()=>{att=0;suit()})}},{passive:true});let tr;addEventListener('resize',()=>{clearTimeout(tr);tr=setTimeout(()=>{taille();suit()},120)});
/* calcul */
const S=['#s1','#s2','#s3'].map($);function calcule(){const[n,r,c]=S.map(e=>+e.value);S.forEach(e=>e.style.setProperty('--f',(e.value-e.min)/(e.max-e.min)*100+'%'));$('#o1').value=F(n);$('#o2').value=r+' sur 10';$('#o3').value=F(c)+' F';const p=Math.round(n*r/10)*c;const t=F(p)+' F',R0=$('.res');R0.textContent=t;R0.style.setProperty('--n',Math.min(1,8/t.length));const k=Math.ceil(n*100/c);$('#ph').textContent=`partis en courses pour rien, chaque mois. Promettre ces ${F(n)} ventes te coûterait ${F(n*100)} F : ${k>1?k+' courses évitées suffisent':'une seule course évitée suffit'} à le rembourser.`}S.forEach(e=>e.addEventListener('input',calcule));calcule();
/* téléphone du visiteur */
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1;
if(ios)$$('[data-dl]').forEach(a=>{a.href='/ouvrir';a.removeAttribute('download');a.querySelector('i').textContent='Ouvrir Promis'});
else $$('[data-dl]').forEach(a=>a.addEventListener('click',()=>{$('#ok').hidden=false;setTimeout(()=>$('#installer').scrollIntoView(),350)}));
if(ios)$('#sou').textContent='Sur iPhone, Promis s’ouvre dans Safari.';
/* essai : la vraie application, avec des données inventées */
const fr=$('#fr');let vue='app';const montre=()=>{fr.contentWindow?.vers?.(vue)};
$('#ess').addEventListener('click',()=>{if(innerWidth<900){location.href='/demo';return}fr.src='/demo?vue=nue';fr.hidden=false;$('#ess').hidden=true;$('.seg').hidden=false;$('.es .tel img').remove();fr.addEventListener('load',montre)});
$$('.seg button').forEach(b=>b.addEventListener('click',()=>{vue=b.dataset.i;$$('.seg button').forEach(x=>x.setAttribute('aria-pressed',x===b));montre()}));
taille();suit();
