/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 38 : « Les repas de l'astronaute » (micro calcul_defi), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-calcul-defi-paysage.json.
   Yuna, astronaute. 5 × 12 + 8 = 68 ; code : ? × 3 + 5 = 26 → 7 (à l'envers).
   Q1 : 4 × 15 − 18 = 42 ; A 78, B 42, C 60 → B. Q2 : ? × 4 + 6 = 42 → 9 ; A 9, B 36, C 12 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca38P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa38P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill(); }
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-520,24,0,7); c.fill(); }
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-44,-362,88,250,14); c.fill(); c.strokeStyle=tablier; c.lineWidth=7; c.beginPath(); c.moveTo(-34,-356); c.lineTo(-16,-402); c.moveTo(34,-356); c.lineTo(16,-402); c.stroke(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  if(foulard){ c.fillStyle=foulard; c.beginPath(); c.roundRect(-34,-424,68,26,12); c.fill(); c.beginPath(); c.moveTo(6,-404); c.lineTo(34,-356); c.lineTo(2,-362); c.closePath(); c.fill(); }
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(bonnet){ c.fillStyle=bonnet; c.beginPath(); c.arc(0,-480,47,Math.PI,0); c.closePath(); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-51,-494,102,20,10); c.fill(); c.beginPath(); c.arc(0,-532,15,0,7); c.fill(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-464,5,0,7); c.arc(14,-464,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-450,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* « Ce que tu as appris » : le numéro dans un rond, puis une ou deux lignes */
function apprisCa38P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Yuna, l'astronaute : combinaison bleue, badges ; (x, yBas) les pieds ; tete = la tête en bas (x, y = le haut de la tête, donc le point le plus BAS) */
function yunaCa38P(c,x,yBas,s,{envers=false,rot=0,...o}={}){ c.save(); c.translate(x,yBas); c.rotate(rot+(envers?Math.PI:0)); persoCa38P(c,0,envers?265*s:0,s,{haut:'#1c7ed6',bas:'#1c7ed6',bottes:'#f1f3f5',peau:'#f1c27d',cheveux:'#212529',coupe:'chignon',...o}); c.translate(0,envers?265*s:0); c.scale(s,s); c.fillStyle='#f5a50a'; c.beginPath(); c.arc(32,-350,13,0,7); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-398); c.lineTo(0,-200); c.stroke(); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-46,-360,34,20,4); c.fill(); c.fillStyle='#e03131'; c.fillRect(-46,-353,34,6); c.restore(); }
/* Un SACHET de repas : (x, y) le centre, w, rot */
function sachetCa38P(c,x,y,w,rot=0,z=1,coul='#adb5bd',alpha=1){ if(z<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,y); c.rotate(rot); const k=Math.min(1.08,z)*w/100; c.scale(k,k); c.fillStyle='#dee2e6'; c.strokeStyle='#495057'; c.lineWidth=5; c.lineJoin='round'; c.beginPath(); c.roundRect(-40,-54,80,108,10); c.fill(); c.stroke(); c.fillStyle=coul; c.fillRect(-37,-22,74,44); c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.moveTo(-38,-40); c.lineTo(38,-40); c.moveTo(-38,42); c.lineTo(38,42); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-2,2,13,0,7); c.fill(); c.strokeStyle='#2b8a3e'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-2,-10); c.lineTo(5,-18); c.stroke(); c.restore(); }
/* Un SAC (ou une caisse) : (x, y) le centre, w, h ; deux lignes : le nombre et « repas » */
function sacCa38P(c,x,y,w,h,n,z=1,{caisse=false}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=Math.min(1.06,z); c.scale(k,k); c.lineJoin='round'; c.strokeStyle='#212529'; c.lineWidth=5; if(caisse){ c.fillStyle='#ced4da'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,10); c.fill(); c.stroke(); c.fillStyle='#868e96'; for(const a of [-1,1]) c.fillRect(a*w*.4-w*.04,-h/2+3,w*.08,h-6); c.beginPath(); c.roundRect(-w*.14,-h/2-10,w*.28,16,6); c.fill(); c.stroke(); }
  else { c.lineWidth=9; c.strokeStyle='#8a5a00'; c.beginPath(); c.arc(0,-h/2,w*.16,Math.PI,0); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=5; c.fillStyle='#f5a50a'; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,w*.16); c.fill(); c.stroke(); } if(n){ ecrire(c,String(n),0,-h*.14,h*.46,'#212529'); ecrire(c,'repas',0,h*.26,h*.25,'#212529'); } c.restore(); }
/* La PORTE de la station et son clavier : (x, yBas), w, h ; ouv = 0 à 1 (elle glisse) ; ecr = le texte de l'écran du clavier */
function porteCa38P(c,x,yBas,w,h,{ouv=0,ecr='?'}={}){ c.save(); c.translate(x,yBas); c.fillStyle='#495057'; c.strokeStyle='#ced4da'; c.lineWidth=7; c.beginPath(); c.roundRect(-w/2-16,-h-16,w+32,h+16,w*.2); c.fill(); c.stroke(); c.save(); c.beginPath(); c.roundRect(-w/2,-h,w,h,w*.14); c.clip(); c.fillStyle='#fff3bf'; c.fillRect(-w/2,-h,w,h); for(const [a,b,r] of [[-.2,-.28,-.2],[.2,-.44,.25],[-.1,-.64,.1]]) sachetCa38P(c,a*w,b*h,w*.26,r); const d=ouv*w*.94; c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2+d,-h,w,h,w*.14); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.fillRect(-w/2+d,-h*.2,w,h*.05); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(d,-h*.78,w*.13,0,7); c.fill(); c.stroke();
  if(ouv<.5){ const u=w*.62; c.fillStyle='#343a40'; c.strokeStyle='#212529'; c.beginPath(); c.roundRect(d-u/2,-h*.64,u,u*1.2,10); c.fill(); c.stroke(); c.fillStyle=ecr==='?'?'#fff3bf':'#8ce99a'; c.beginPath(); c.roundRect(d-u*.4,-h*.64+u*.09,u*.8,u*.36,6); c.fill(); ecrire(c,ecr,d,-h*.64+u*.28,u*.32,'#212529'); c.fillStyle='#ced4da'; for(let i=0;i<9;i++){ c.beginPath(); c.arc(d+(i%3-1)*u*.26,-h*.64+u*(.6+Math.floor(i/3)*.22),u*.08,0,7); c.fill(); } } c.restore(); c.restore(); }
/* L'INTÉRIEUR de la station et le hublot avec la Terre : (xh, yh) le centre du hublot, r */
function stationCa38P(c,xh,yh,r){ c.fillStyle='#dfe6ee'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#b4c0cc'; c.lineWidth=5; for(const y of [120,600]){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); } for(let i=0;i<7;i++){ const x=-90+i*205; c.fillStyle=i%2?'#cdd7e1':'#c3ced9'; c.beginPath(); c.roundRect(x,622,186,92,12); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x,-30,186,130,12); c.fill(); c.stroke(); c.fillStyle='#868e96'; c.beginPath(); c.roundRect(x+68,684,50,10,5); c.fill(); }
  c.save(); c.fillStyle='#8a97a5'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.arc(xh,yh,r+30,0,7); c.fill(); c.stroke(); for(let i=0;i<8;i++){ const g=i*.7854+.39; c.fillStyle='#495057'; c.beginPath(); c.arc(xh+Math.cos(g)*(r+15),yh+Math.sin(g)*(r+15),6,0,7); c.fill(); } c.beginPath(); c.arc(xh,yh,r,0,7); c.clip(); c.fillStyle='#0b1437'; c.fillRect(xh-r,yh-r,2*r,2*r); c.fillStyle='#fff'; for(let i=0;i<16;i++){ c.beginPath(); c.arc(xh-r+(i*97)%(2*r),yh-r+(i*53)%(r*.9),2+i%2,0,7); c.fill(); } c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(xh+r*.1,yh+r*1.02,r*1.12,0,7); c.fill(); c.strokeStyle='#a5d8ff'; c.lineWidth=8; c.stroke(); c.fillStyle='#37a04a'; for(const [a,b,e,f,g] of [[-.3,.42,.34,.17,.3],[.42,.36,.26,.2,-.4],[.12,.82,.3,.16,.1]]){ c.beginPath(); c.ellipse(xh+a*r,yh+b*r,e*r,f*r,g,0,7); c.fill(); } c.fillStyle='rgba(255,255,255,.8)'; for(const [a,b,e] of [[-.05,.2,.24],[.5,.64,.22],[-.46,.72,.24]]){ c.beginPath(); c.ellipse(xh+a*r,yh+b*r,e*r,r*.05,.1,0,7); c.fill(); } c.restore(); }
/* Une coche verte */
function cocheCa38P(c,T,t,x,y,s){ if(T<t) return; c.save(); c.strokeStyle=CRAIE.ok; c.lineWidth=s*.2; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(x-s*.45,y); c.lineTo(x-s*.1,y+s*.36); c.lineTo(x+s*.5,y-s*.42); c.stroke(); c.restore(); }

FILMS['calcul-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.55, '01-etapes':14.615, '02-code':10.715, '03-envers':16.53, '04-question':18.205, '04b-reponse':15.135, '05-question':17.655, '05b-reponse':14.395, '06-appris':10.04, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['calcul-defi'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Yuna')-.08, tAs=m0('astronaute'), tTe=m0('Terre'), tEx=m0('expériences'), tRe=m0('répare'), tMg=m0('mange'), tFl=m0('flottent');
  const t5=m1('Cinq'), t12=m1('douze'), t8=m1('huit'), tPl=m1('plusieurs'), tE1=m1('Étape'), t5b=m1('cinq',2), tF=m1('fois'), t12b=m1('douze',2), t60=m1('soixante'), tE2=m1('Étape',2), t60b=m1('soixante',2), tPs=m1('plus',2), t8b=m1('huit',2), t68=m1('soixante-huit');
  const tPo=m2('porte'), tCo=m2('code'), tMu=m2('multiplie'), t3=m2('trois'), tAj=m2('ajoute'), tC5=m2('cinq'), t26=m2('vingt-six'), tQu=m2('Quel');
  const tEnv=m3("l'envers"), tEn=m3("J'enlève"), t5e=m3('cinq'), t21=m3('vingt'), tDi=m3('divise'), t3e=m3('trois'), t7=m3('sept'), tVe=m3('vérifie'), t7v=m3('sept',2), tFv=m3('fois'), t3v=m3('trois',2), tPv=m3('plus'), t5v=m3('cinq',2), t26v=m3('vingt-six'), tOuv=m3("C'est");
  const t4Q=mq1('Quatre'), t15Q=mq1('quinze'), t18Q=mq1('dix-huit'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r1a=mr1('Étape'), t4=mr1('quatre'), tFa=mr1('fois'), t15=mr1('quinze'), t60r=mr1('soixante'), r1b=mr1('Étape',2), t60s=mr1('soixante',2), tMo=mr1('moins'), t18=mr1('dix-huit'), t42=mr1('quarante-deux'), tAjo=mr1('ajoute'), tMan=mr1('mangés'), tArr=mr1("s'arrête"), tPre=mr1('première');
  const tMuQ=mq2('multiplie'), t4x=mq2('quatre'), tAjQ=mq2('ajoute'), t6Q=mq2('six'), t42Q=mq2('quarante-deux'), tQuQ=mq2('Quel');
  const R2=w=>lettreT('05b-reponse',w), tEv=mr2("l'envers"), t42r=mr2('quarante-deux'), tM6=mr2('moins'), t6r=mr2('six'), t36=mr2('trente-six'), t36b=mr2('Trente-six',2), tDv=mr2('divisé'), t4r=mr2('quatre'), t9=mr2('neuf'), tOu=mr2('oublie'), tDiv=mr2('diviser'), tAj2=mr2('ajoute'), tLi=mr2('lieu');
  const tA1=mA('étape'), tA2=mA('nombre'), tA2b=mA('fin'), tA3=mA('vérifie'), rep1=r1a-.12, rep2=tEv-.12, fl=(T,k)=>Math.sin(T*1.1+k)*9;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      et(c,T,ap+.3,'résoudre un défi',520,66,64,ORANGE); apprisCa38P(c,T,1,-20,205,[`j'avance étape par étape`],tA1,{taille:80,coul:'#74c0fc'});
      apprisCa38P(c,T,2,-20,345,[`un nombre secret${NBSP}: je pars`,`de la fin, à l'envers`],tA2,{taille:80});
      apprisCa38P(c,T,3,-20,595,['je vérifie'],tA3,{taille:80,coul:'#ffd43b'}); }
    else if(T>=rep2){ /* à l'envers : 42 − 6, puis ÷ 4 */
      machineCA(c,T,205,128,560,[['?',0],['',0],['42',0]],[['× 4',0],['+ 6',0]],{inverses:[['÷ 4',tDv],['− 6',tM6]],trouves:[['9',t9],['36',t36],null],taille:68});
      ligneTA(c,T,205,306,[['42',t42r],['−',tM6,J],['6',t6r],['=',t36-.05],['36',t36]],84,{maxW:540}); ligneTA(c,T,205,392,[['36',t36b],['÷',tDv,J],['4',t4r],['=',t9-.05],['9',t9,OK]],84,{maxW:540}); ligneTA(c,T,180,474,[['9',t9+.7],['×',t9+.7,J],['4',t9+.7],['+',t9+.7,J],['6',t9+.7],['=',t9+.7],['42',t9+.7]],68,{maxW:470}); cocheCa38P(c,T,t9+.9,462,472,50);
      piegeTA(c,T,'B',-54,562,['pas encore divisé'],R2('B'),tOu,tDiv+.3,{taille:52}); piegeTA(c,T,'C',-54,658,['42 + 6 = 48','48 ÷ 4 = 12'],R2('C'),tAj2,tLi,{taille:42}); }
    else if(T>=q2){ /* une autre porte, un autre code */
      machineCA(c,T,205,130,560,[['?',tMuQ-.5],['',0],['42',t42Q]],[['× 4',t4x-.2],['+ 6',t6Q-.2]],{taille:68});
      porteCa38P(c,330,716,200,400); yunaCa38P(c,40,1010+fl(T,0),1.06,{brasD:[[96,-330],[118,-388]]}); if(T>=tQuQ) et(c,T,tQuQ,'code ?',30,325,56,ORANGE); }
    else if(T>=rep1){ /* 4 × 15, puis − 18 */
      et(c,T,r1a,'étape 1',205,46,48,BLEU); ligneTA(c,T,205,142,[['4',t4],['×',tFa,J],['15',t15],['=',t60r-.05],['60',t60r]],104,{maxW:540}); et(c,T,r1b,'étape 2',205,245,48,BLEU); ligneTA(c,T,205,342,[['60',t60s],['−',tMo,J],['18',t18],['=',t42-.05],['42',t42,OK]],104,{maxW:540}); et(c,T,t42+.5,'42 repas',205,450,56,VERT);
      piegeTA(c,T,'A',-54,556,['60 + 18 = 78'],R1('A'),tAjo,tMan+.3,{taille:56}); piegeTA(c,T,'C',-54,654,['la 1re étape seulement'],R1('C'),tArr,tPre+.5,{taille:50}); }
    else if(T>=q1){ /* 4 caisses de 15, 18 mangés */
      for(let i=0;i<4;i++){ const t=t4Q+i*.12; if(T>=t) sacCa38P(c,60+(i%2)*290,104+Math.floor(i/2)*182,250,150,T>=t15Q?15:'',zoom(T,t,.25),{caisse:true}); }
      yunaCa38P(c,10,1045,1.06,{brasD:[[96,-330],[118,-388]]}); sachetCa38P(c,142,560+fl(T,1),62,.2*Math.sin(T)); et(c,T,t18Q,'18 mangés',340,462,50,ROSE); et(c,T,tComb,'reste = ?',345,586,56,ORANGE); }
    else if(T>=l3){ /* à l'envers */
      machineCA(c,T,690,170,800,[['?',0],['',0],['26',0]],[['× 3',0],['+ 5',0]],{inverses:[['÷ 3',t3e-.3],['− 5',t5e-.3]],trouves:[['7',t7],['21',t21],null],taille:88});
      porteCa38P(c,65,690,240,530,{ouv:Math.max(0,Math.min(1,(T-tOuv)/.9)),ecr:T>=t7?'7':'?'}); if(T<tEn) et(c,T,tEnv,`à l'envers${NBSP}!`,690,420,66,ORANGE);
      ligneTA(c,T,690,396,[['26',tEn],['−',t5e-.1,J],['5',t5e],['=',t21-.05],['21',t21]],96,{maxW:800}); ligneTA(c,T,690,506,[['21',tDi],['÷',t3e-.1,J],['3',t3e],['=',t7-.05],['7',t7,OK]],96,{maxW:800});
      ligneTA(c,T,655,632,[['7',t7v],['×',tFv,J],['3',t3v],['+',tPv,J],['5',t5v],['=',t26v-.05],['26',t26v]],86,{maxW:640}); cocheCa38P(c,T,t26v+.3,1045,628,70); }
    else if(T>=l2){ /* la porte et son code */
      porteCa38P(c,65,690,240,530); et(c,T,tCo,'un code secret',690,110,66,ORANGE); machineCA(c,T,690,400,800,[['?',tCo+.4],['',0],['26',t26]],[['× 3',t3-.2],['+ 5',tC5-.2]],{taille:88}); if(T>=tQu) et(c,T,tQu,`le code ?`,690,620,66,BLEU); }
    else if(T>=l1){ /* 5 sacs de 12, plus 8 repas */
      for(let i=0;i<5;i++){ const t=t5+i*.12; if(T>=t) sacCa38P(c,6+i*232,130,196,152,T>=t12?12:'',zoom(T,t,.25)); }
      for(let i=0;i<8;i++){ const t=t8+i*.08; if(T>=t) sachetCa38P(c,-30+i*148,290+fl(T,i*1.3),84,.22*Math.sin(T*.9+i),zoom(T,t,.25),['#ffc078','#b2f2bb','#ffec99'][i%3]); }
      if(T<tE1) et(c,T,tPl,'un défi : plusieurs étapes',520,480,66,ORANGE); et(c,T,tE1,'étape 1',60,450,58,BLEU); ligneTA(c,T,620,450,[['5',t5b],['×',tF,J],['12',t12b],['=',t60-.05],['60',t60]],124,{maxW:800}); et(c,T,tE2,'étape 2',60,610,58,BLEU); ligneTA(c,T,620,610,[['60',t60b],['+',tPs,J],['8',t8b],['=',t68-.05],['68',t68,OK]],124,{maxW:800}); }
    else { /* l'accroche : la station */
      stationCa38P(c,860,330,168); yunaCa38P(c,330,352+fl(T,0),1.06,{envers:true,rot:.05*Math.sin(T*.8),brasG:[[-104,-330],[-150,-282]],brasD:[[104,-330],[150,-282]]}); sachetCa38P(c,575,400+fl(T,2)*1.6,118,.25*Math.sin(T*.9),1,'#ffc078');
      et(c,T,finTitre+.08,'Yuna',0,62,62,BLEU); et(c,T,tAs,'astronaute',75,180,50,VERT); if(T<tEx) et(c,T,tTe,'la Terre',860,590,52,BLEU); else if(T<tFl) et(c,T,T>=tMg?tMg:T>=tRe?tRe:tEx,T>=tMg?'des repas en sachet':T>=tRe?'réparer la station':'des expériences',790,620,50,ORANGE); else et(c,T,tFl,`ça flotte${NBSP}!`,790,620,60,ROSE,1); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:[ph('Combien de repas',tComb),ph(`reste-t-il${NBSP}?`,mq1('reste-t-il'))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['78','soixante-dix-huit'],['42','quarante-deux'],['60','soixante']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph(`42${NBSP}repas`,t42)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:[ph('Quel est',tQuQ,mq2('est')),ph(`le code${NBSP}?`,mq2('le',2),mq2('code',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['9','neuf'],['36','trente-six'],['12','douze']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`le code${NBSP}: 9`,t9)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,tOuv-.4,'Défis<br>de calcul');
  return { clips,FIN,titre:"Les repas de l'astronaute",ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,l1,l2,l3,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      if(dansF) scene.x+=.32;
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
