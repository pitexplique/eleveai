/* ============================================================
   Série Ti Margo, défi des tables et calcul CM1 (lot 4 de la fin du CM1) — PAYSAGE 32 : « Les assiettes du plongeur » (micro calcul_multiplication_posee), 17/12/2026.
   Voix (« go » du 17/12) : manim/voix/margo-ca-cm1-multiplication-posee-paysage.json.
   Ibrahim, plongeur de restaurant. 128 × 3 = 384 ; 36 × 24 = 144 + 720 = 864.
   Q1 : 167 × 4 ; A 668, B 1 628, C 448 → A. Q2 : 48 × 23 ; A 240, B 1 104, C 1 004 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Ca32P).
   ============================================================ */

/* Une PERSONNE debout : (x, yBas) les pieds ; bras = [coude, main] de chaque côté ; coupe : 'court', 'long', 'chignon' */
function persoCa32P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',tablier=null,peau='#c68642',cheveux='#212529',coupe='court',bonnet=null,foulard=null,bottes='#212529',brasG=null,brasD=null}={}){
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
function apprisCa32P(c,T,n,x,y,lignes,t,{taille=66,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,40*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,50,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+66,y+i*taille*1.3,taille,coul,'left')); }
/* Une ASSIETTE brillante, debout, de face : (x, y) le centre, r */
function assietteCa32P(c,x,y,r){ c.save(); c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=Math.max(2,r*.06); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.strokeStyle='#4dabf7'; c.lineWidth=r*.09; c.beginPath(); c.arc(x,y,r*.82,0,7); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=r*.05; c.beginPath(); c.arc(x,y,r*.56,0,7); c.stroke(); c.restore(); }
/* Une PILE de n assiettes vue de côté : (x, yBas), w ; pas = l'écart entre deux */
function pileCa32P(c,x,yBas,w,n,pas,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); for(let i=0;i<n;i++){ const y=yBas-w*.1-i*pas; c.fillStyle=i%2?'#e7f5ff':'#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.ellipse(x,y,w/2,w*.1,0,0,7); c.fill(); c.stroke(); }
  c.strokeStyle='#4dabf7'; c.lineWidth=3; c.beginPath(); c.ellipse(x,yBas-w*.1-(n-1)*pas,w*.4,w*.07,0,0,7); c.stroke(); c.restore(); }
/* Un VERRE : (x, yBas), h */
function verreCa32P(c,x,yBas,h){ c.save(); c.fillStyle='rgba(165,216,255,.75)'; c.strokeStyle='#e7f5ff'; c.lineWidth=Math.max(2,h*.05); c.lineJoin='round'; c.beginPath(); c.moveTo(x-h*.3,yBas-h); c.lineTo(x-h*.22,yBas); c.lineTo(x+h*.22,yBas); c.lineTo(x+h*.3,yBas-h); c.closePath(); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=h*.06; c.beginPath(); c.moveTo(x-h*.14,yBas-h*.82); c.lineTo(x-h*.1,yBas-h*.25); c.stroke(); c.restore(); }
/* Une FOURCHETTE debout, dents en haut : (x, yBas), h */
function fourchetteCa32P(c,x,yBas,h){ c.save(); c.strokeStyle='#dee2e6'; c.lineCap='round'; c.lineJoin='round'; c.lineWidth=h*.055; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h*.6); c.stroke(); c.lineWidth=h*.04; for(const k of [-1,0,1]){ c.beginPath(); c.moveTo(x+k*h*.085,yBas-h*.66); c.lineTo(x+k*h*.085,yBas-h); c.stroke(); } c.beginPath(); c.moveTo(x-h*.085,yBas-h*.68); c.quadraticCurveTo(x-h*.07,yBas-h*.58,x,yBas-h*.57); c.quadraticCurveTo(x+h*.07,yBas-h*.58,x+h*.085,yBas-h*.68); c.stroke(); c.restore(); }
/* Un PANIER de lavage : (x, yBas), w, h ; dedans = 'verres' ou 'fourchettes' (n visibles derrière le bord) */
function panierCa32P(c,x,yBas,w,h,dedans,n,z=1){ if(z<=0) return; c.save(); c.translate(x,yBas); const k=Math.min(1.06,z); c.scale(k,k);
  for(let i=0;i<n;i++){ const a=-w*.42+(i+.5)*w*.84/n; dedans==='verres'?verreCa32P(c,a,-h*.4,h*1.05):fourchetteCa32P(c,a,-h*.1,h*(1.75+.12*(i%2))); }
  c.fillStyle='#1971c2'; c.strokeStyle='#0b2e4f'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h,w,h,10); c.fill(); c.stroke(); c.fillStyle='#0b2e4f'; const m=Math.round(w/34); for(let i=0;i<m;i++){ c.beginPath(); c.roundRect(-w/2+10+i*(w-20)/m+4,-h*.7,(w-20)/m-8,h*.42,4); c.fill(); } c.restore(); }
/* Ibrahim, le plongeur : tablier bleu, calot, gants jaunes */
function ibrahimCa32P(c,x,yBas,s,o={}){ const G=o.brasG||[[-92,-290],[-58,-236]], D=o.brasD||[[92,-290],[62,-240]]; persoCa32P(c,x,yBas,s,{haut:'#f8f9fa',bas:'#495057',tablier:'#1c7ed6',peau:'#8d5524',cheveux:'#1a1008',...o});
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; for(const [co,ma] of [G,D]){ c.strokeStyle='#fcc419'; c.lineWidth=27; c.beginPath(); c.moveTo(co[0]+(ma[0]-co[0])*.35,co[1]+(ma[1]-co[1])*.35); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(ma[0],ma[1],20,0,7); c.fill(); }
  c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.moveTo(-44,-486); c.lineTo(-38,-526); c.lineTo(38,-526); c.lineTo(44,-486); c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* La CUISINE du restaurant : carrelage, étagère, plan de travail en inox et évier plein de mousse */
function cuisineCa32P(c,T){ c.fillStyle='#d8f3ee'; c.fillRect(-140,-60,1340,860); c.strokeStyle='#aedfd5'; c.lineWidth=3; for(let x=-140;x<1200;x+=78){ c.beginPath(); c.moveTo(x,-60); c.lineTo(x,560); c.stroke(); } for(let y=-40;y<560;y+=78){ c.beginPath(); c.moveTo(-140,y); c.lineTo(1200,y); c.stroke(); } c.fillStyle='#b08968'; c.fillRect(-140,640,1340,200);
  c.fillStyle='#8a5a2b'; c.fillRect(580,322,540,18); for(let i=0;i<4;i++) verreCa32P(c,630+i*74,322,86);
  c.fillStyle='#868e96'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(920,238,150,84,10); c.fill(); c.stroke(); c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(1070,262); c.lineTo(1122,262); c.stroke(); c.beginPath(); c.lineWidth=10; c.moveTo(912,238); c.lineTo(1078,238); c.stroke(); }
function evierCa32P(c,T){ c.strokeStyle='#868e96'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(520,500); c.lineTo(520,400); c.quadraticCurveTo(520,362,470,362); c.quadraticCurveTo(440,362,440,398); c.stroke(); c.strokeStyle='#74c0fc'; c.lineWidth=12; c.beginPath(); c.moveTo(440,412); c.lineTo(440,505); c.stroke();
  c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(205,505,940,235,14); c.fill(); c.stroke(); c.fillStyle='#adb5bd'; c.fillRect(205,524,940,14);
  c.fillStyle='#fff'; c.strokeStyle='#a5d8ff'; c.lineWidth=3; for(let i=0;i<13;i++){ const a=238+i*28, b=497-(i*37)%30+Math.sin(T*1.2+i)*2, r=23+(i*11)%13; c.beginPath(); c.arc(a,b,r,0,7); c.fill(); c.stroke(); } c.fillStyle='#fff'; c.beginPath(); c.roundRect(222,495,380,26,12); c.fill(); }
/* les chiffres d'un nombre, l'un après l'autre, à partir de t (unités d'abord) */
const suiteCa32P=(t,p=.16)=>({u:t,d:t+p,c:t+2*p,m:t+3*p});

FILMS['multiplication-posee']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':13.45, '01-unites':12.54, '02-retenue':10.785, '03-deux-lignes':17.9, '04-question':18.795, '04b-reponse':23.3, '05-question':18.375, '05b-reponse':17.96, '06-appris':9.97, '07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{[K[0]]:1.1,[K[1]]:1.2,[K[2]]:1.2,[K[3]]:1.4,'04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l)=>{ const m=window.CUES['multiplication-posee'][clip].find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:62px!important;min-height:92px;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const finTitre=m0('Ibrahim')-.08, tPlo=m0('plongeur'), tCui=m0('cuisine'), tLav=m0('lave');
  const t128=m1('Cent'), tTr=m1('trois'), tUni=m1('unités'), t8=m1('huit'), tF8=m1('fois'), t83=m1('trois',2), t24=m1('vingt-quatre'), tE4=m1('quatre'), tR2=m1('deux');
  const a2=m2('Deux'), aF=m2('fois'), a3=m2('trois'), a6=m2('six'), aAj=m2("j'ajoute"), aRe=m2('retenue'), a8=m2('huit'), b1=m2('Un'), bF=m2('fois',2), b3=m2('trois',2), b3r=m2('trois',3), t384=m2('Trois',4);
  const p24=m3('Vingt-quatre'), p36=m3('trente-six'), pVe=m3('verres'), c24=m3('Vingt-quatre',2), c4=m3('quatre'), c20=m3('vingt'), tDL=m3('deux'), d36=m3('Trente-six',2), dF=m3('fois'), d4=m3('quatre',2), d144=m3('cent'), e36=m3('Trente-six',3), eF=m3('fois',2), e20=m3('vingt',2), e720=m3('sept'), tAdd=m3("J'additionne"), t864=m3('huit');
  const t167=mq1('Cent'), tJr=mq1('jour'), t4=mq1('quatre'), t4j=mq1('jours'), tComb=mq1('Combien');
  const R1=w=>lettreT('04b-reponse',w), r7=mr1('Sept'), rF=mr1('fois'), r4=mr1('quatre'), r28=mr1('vingt-huit'), r8=mr1('huit'), rr2=mr1('deux'), s6=mr1('Six'), sF=mr1('fois',2), s4=mr1('quatre',2), s24=mr1('vingt-quatre'), sP=mr1('plus'), s2=mr1('deux',2), s26=mr1('vingt-six'), s6b=mr1('six',2), sr2=mr1('deux',3), u1=mr1('Un'), uF=mr1('fois',3), u4=mr1('quatre',3), u42=mr1('quatre',4), uP=mr1('plus',2), u2=mr1('deux',4), u6=mr1('six',3), t668=mr1('Six',4), tAva=mr1('avant'), tAjo=mr1('ajoute'), tEt=mr1('C'), tOu=mr1("l'oublie");
  const q23=mq2('vingt-trois'), q48=mq2('quarante-huit'), qFo=mq2('fourchettes'), tComb2=mq2('Combien');
  const R2=w=>lettreT('05b-reponse',w), v48=mr2('Quarante-huit'), vF=mr2('fois'), v3=mr2('trois'), v144=mr2('cent'), w48=mr2('Quarante-huit',2), wF=mr2('fois',2), w20=mr2('vingt'), w960=mr2('neuf'), tTout=mr2('tout'), t1104=mr2('mille'), tMu=mr2('multiplie'), tLieu=mr2('lieu'), tEt2=mr2('C'), tRet=mr2('retenue'), tAd2=mr2("l'addition");
  const tA1=mA('multiplie'), tA1b=mA("j'ajoute"), tA2=mA('multiplier'), tA4=mA('ligne'), tA4b=mA('quatre',1), tA20=mA('ligne',2);
  const rep1=r7-.15, rep2=v48-.15, tB1=R1('B')-.1, NB=s=>s.replace(/ (?=[:×=?])/g,NBSP);
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisCa32P(c,T,1,-20,120,[`je multiplie,`],tA1,{taille:88,coul:'#74c0fc'}); if(T>=tA1b) ecrire(c,"puis j'ajoute la retenue",46,232,88,'#74c0fc','left');
      apprisCa32P(c,T,2,-20,420,[`× 24${NBSP}: une ligne pour × 4`],tA2,{taille:80}); if(T>=tA20) ecrire(c,'une ligne pour × 20',206,530,80,'#8ce99a','left'); }
    else if(T>=rep2){ /* 48 × 23, deux lignes */
      poseeCA(c,T,452,84,['48','23'],{taille:82,signe:'×',partiels:[{n:'144',t:suiteCa32P(v144)},{n:'960',t:suiteCa32P(w960),zero:true}],tSomme:tTout,res:'1104',tRes:suiteCa32P(t1104)});
      ligneTA(c,T,-88,281,[['48',v48,J],['×',vF,J],['3',v3,J]],56,{align:'left'}); ligneTA(c,T,-88,375,[['48',w48,J],['×',wF,J],['20',w20,J]],56,{align:'left'});
      piegeTA(c,T,'A',-50,582,['48 × 2',"au lieu de 48 × 20"],R2('A'),tMu,tLieu+.3,{taille:46}); piegeTA(c,T,'C',-50,682,['une retenue oubliée'],tEt2,tRet-.3,tAd2+.3,{taille:46}); }
    else if(T>=q2){ /* 23 paniers de 48 fourchettes */
      if(T>=q48) poseeCA(c,T,330,96,['48','23'],{taille:108,signe:'×',tNb:[q48,q48+.5]});
      ibrahimCa32P(c,-2,1000,1,{brasD:[[96,-330],[112,-392]]}); panierCa32P(c,330,620,270,78,'fourchettes',10,T>=q23?zoom(T,q23,.3):0);
      ligneTA(c,T,322,392,[['23',q23,J],['paniers',q23+.2]],58); ligneTA(c,T,330,672,[['de',q48],['48',q48,J],['fourchettes',qFo]],46); }
    else if(T>=rep1){ /* 167 × 4, retenues */
      poseeCA(c,T,360,126,['167','4'],{taille:104,signe:'×',retenues:[{r:'d',t:rr2,v:2},{r:'c',t:sr2,v:2}],res:'668',tRes:{u:r8,d:s6b,c:u6},lueurs:{u:T<s6-.1?1:0,d:T>=s6-.1&&T<u1-.1?1:0,c:T>=u1-.1&&T<t668?1:0}});
      if(T<tB1){ ligneTA(c,T,200,494,[['7',r7],['×',rF,J],['4',r4],['=',r28],['28',r28]],70,{maxW:540}); ligneTA(c,T,200,582,[['6',s6],['×',sF,J],['4',s4],['+',sP,J],['2',s2,CRAIE.ret],['=',s26],['26',s26]],70,{maxW:540}); ligneTA(c,T,200,670,[['1',u1],['×',uF,J],['4',u4],['+',uP,J],['2',u2,CRAIE.ret],['=',u6],['6',u6]],70,{maxW:540}); }
      piegeTA(c,T,'B',-50,510,['retenue ajoutée','avant de multiplier'],R1('B'),tAjo,tAva+.2,{taille:48}); piegeTA(c,T,'C',-50,640,['retenues oubliées'],tEt,tOu,tOu+.4,{taille:48}); }
    else if(T>=q1){ /* 167 assiettes par jour, 4 jours */
      if(T>=t167) poseeCA(c,T,370,110,['167','4'],{taille:110,signe:'×',tNb:[t167,t4]});
      ibrahimCa32P(c,-2,1000,1,{brasD:[[96,-330],[112,-392]]}); for(let i=0;i<4;i++) if(T>=t4+i*.15) pileCa32P(c,212+i*82,616,74,11,9,zoom(T,t4+i*.15,.25));
      ligneTA(c,T,322,424,[['167',t167,J],['par jour',tJr]],56); ligneTA(c,T,322,666,[['4',t4,J],['jours',t4j]],56); }
    else if(T>=l3){ /* 36 × 24 : deux lignes */
      if(T>=p36) poseeCA(c,T,330,96,['36','24'],{taille:108,signe:'×',tNb:[p36,p36+.4],partiels:[{n:'144',t:suiteCa32P(d144)},{n:'720',t:suiteCa32P(e720),zero:true}],tSomme:tAdd,res:'864',tRes:suiteCa32P(t864)});
      ligneTA(c,T,800,80,[['24',p24,J],['paniers de',p24+.3],['36',p36,J],['verres',pVe]],62,{maxW:610});
      ligneTA(c,T,800,200,[['24',c24],['=',c4-.25],['4',c4,J],['+',c20-.3,J],['20',c20,J]],92); et(c,T,tDL,'deux lignes',800,312,58,ORANGE);
      ligneTA(c,T,800,426,[['36',d36],['×',dF,J],['4',d4,J],['=',d144],['144',d144]],84); ligneTA(c,T,800,526,[['36',e36],['×',eF,J],['20',e20,J],['=',e720],['720',e720]],84); 
      if(T<d36-.2) for(let i=0;i<2;i++) panierCa32P(c,640+i*310,690,280,90,'verres',6,T>=p24+i*.25?zoom(T,p24+i*.25,.3):0); ligneTA(c,T,800,642,[['864',t864,OK],['verres',t864+1.2,OK]],92); }
    else if(T>=l1){ /* 128 × 3, la retenue après */
      poseeCA(c,T,320,180,['128','3'],{taille:132,signe:'×',tNb:[t128,tTr],retenues:[{r:'d',t:tR2,v:2}],res:'384',tRes:{u:tE4,d:a8,c:b3r},lueurs:{u:T>=tUni&&T<l2?1:0,d:T>=a2&&T<b1-.1?1:0,c:T>=b1-.1&&T<t384?1:0}});
      if(T<l2) ligneTA(c,T,810,170,[['8',t8],['×',tF8,J],['3',t83],['=',t24],['24',t24]],112);
      else { ligneTA(c,T,810,90,[['2',a2],['×',aF,J],['3',a3],['=',a6],['6',a6]],98); ligneTA(c,T,810,210,[['6',aAj],['+',aAj+.15,J],['2',aRe,CRAIE.ret],['=',a8],['8',a8]],98); ligneTA(c,T,810,330,[['1',b1],['×',bF,J],['3',b3],['=',b3r],['3',b3r]],98); }
      for(let i=0;i<3;i++){ const t=tTr+i*.2; if(T>=t) pileCa32P(c,630+i*180,624,150,13,12,zoom(T,t,.25)); } if(T<t384) ligneTA(c,T,810,670,[['3',tTr,J],['services',tTr+.3]],62); else ligneTA(c,T,810,670,[['384',t384,OK],['assiettes',t384+.5,OK]],72); }
    else { /* l'accroche : la plonge du restaurant */
      cuisineCa32P(c,T); ibrahimCa32P(c,115,745,1.12,{brasD:[[110,-316],[172,-258]],brasG:[[-92,-290],[-30,-246]]}); evierCa32P(c,T); assietteCa32P(c,318,430+Math.sin(T*1.5)*4,66);
      c.save(); c.fillStyle='#fcc419'; c.beginPath(); c.arc(262,456+Math.sin(T*1.5)*4,21,0,7); c.fill(); c.restore(); for(let i=0;i<3;i++) pileCa32P(c,710+i*155,506,138,[9,12,10][i],11);
      et(c,T,finTitre+.08,'Ibrahim',60,66,62,BLEU); et(c,T,tPlo,'plongeur',400,66,62,VERT); et(c,T,tCui,"la cuisine d'un restaurant",690,168,56,ORANGE); et(c,T,tLav,'assiettes, verres, casseroles',675,625,50,BLEU); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:[ph('Combien',tComb),ph(`d'assiettes${NBSP}?`,mq1("d'assiettes"))],pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['668','soixante-huit'],[`1${NBSP}628`,'vingt-huit'],['448','quarante-huit']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph(`668${NBSP}assiettes`,t668)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:lettreT('05b-reponse','B')-r2,
      phrase:[ph('Combien',tComb2),ph(`de fourchettes${NBSP}?`,mq2('de',2),mq2('fourchettes',2))],pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['240','quarante'],[`1${NBSP}104`,'mille'],[`1${NBSP}004`,'mille',2]]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','B'),'B !']],reponse:[ph(`1${NBSP}104${NBSP}fourchettes`,t1104)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,t384+.8,'Poser une<br>multiplication');
  return { clips,FIN,titre:"Les assiettes du plongeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
