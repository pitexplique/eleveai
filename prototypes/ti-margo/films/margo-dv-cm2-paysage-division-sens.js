/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 30 : « Les biscuits de l'emballeuse »
   (micro division_sens), 16/12/2026. Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-division-sens-paysage.json.
   Julie range 96 biscuits par boîtes de 8 : 96 ÷ 8 = 12 boîtes (groupes) ; elle les partage entre 4 cartons : 96 ÷ 4 = 24 par carton (parts).
   Q1 : 72 biscuits, boîtes de 6 : A 66, B 78, C 12 → C. Q2 : 84 biscuits, 7 sachets : A 12, B 588, C 77 → A.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV30P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV30P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV30P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV30P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV30P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle='#2b8a3e'; c.strokeStyle='#1b5e2a'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
/* Un BISCUIT rond aux pépites de chocolat, (x, y) = le centre */
function biscuitDV30P(c,x,y,r){ c.save(); c.translate(x,y); c.scale(r/30,r/30); c.fillStyle='#e3a857'; c.strokeStyle='#a66a22'; c.lineWidth=3; c.beginPath(); c.arc(0,0,28,0,7); c.fill(); c.stroke();
  c.fillStyle='#5c3317'; for(const [a,b,k] of [[-12,-9,5],[9,-13,4],[13,6,5],[-5,8,4.5],[-16,9,3],[3,18,3.5]]){ c.beginPath(); c.arc(a,b,k,0,7); c.fill(); } c.restore(); }
/* Une BOÎTE ouverte vue de dessus (x, y = coin haut gauche) */
function boiteDV30P(c,x,y,w,h,{lueur=0,sachet=0}={}){ if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-8,y-8,w+16,h+16,16); c.fill(); }
  c.fillStyle=sachet?'#d0ebff':'#c98f4e'; c.strokeStyle=sachet?'#4dabf7':'#7a4f1f'; c.lineWidth=4; c.beginPath(); c.roundRect(x,y,w,h,sachet?18:10); c.fill(); c.stroke();
  c.fillStyle=sachet?'#e7f5ff':'#e9c990'; c.beginPath(); c.roundRect(x+8,y+8,w-16,h-16,sachet?12:6); c.fill();
  if(sachet){ c.strokeStyle='#e8590c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x+w*.2,y+4); c.lineTo(x+w*.8,y+4); c.stroke(); } }
/* n biscuits qui volent un à un du tas (place de départ dep(k)) à leur case (arr(k)), entre t0 et t1 */
function volDV30P(c,T,n,dep,arr,r,rB,t0,t1){ const dt=(t1-t0-.5)/n; for(let k=0;k<n;k++){ const u=entreE(T,t0+k*dt,t0+k*dt+.5), e=u*u*(3-2*u), a=dep(k), b=arr(k); if(r<1&&u<=0) continue;
    biscuitDV30P(c,a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e-Math.sin(e*Math.PI)*30,r+(rB-r)*e); } }

FILMS['division-sens']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.43, '01-groupes':13.76, '02-partage':11.48, '03-deux-sens':5.71, '04-question':16.94, '04b-reponse':12.1, '05-question':18.98, '05b-reponse':11.74, '06-appris':8.55, '07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-groupes':1.2,'02-partage':1.2,'03-deux-sens':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['division-sens'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-groupes'), m2=M('02-partage'), m3=M('03-deux-sens'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Julie')-.08;
  /* les tas de biscuits, en rangées serrées */
  const tas=(x0,y0,cols,dx,dy)=>k=>[x0+(k%cols)*dx+(Math.floor(k/cols)%2)*dx*.25,y0+Math.floor(k/cols)*dy];
  const tas96=tas(-30,215,16,70,74), tas72=tas(-50,165,12,44,44), tas84=tas(-52,165,14,38,40);
  const t96=m1('quatre-vingt-seize',3), tBo=m1('Je');
  const boite8=k=>[-75+(k%4)*300,150+Math.floor(k/4)*188], case8=k=>{ const b=boite8(Math.floor(k/8)), j=k%8; return [b[0]+38+(j%4)*62,b[1]+44+Math.floor(j/4)*72]; };
  const carton=j=>-75+j*300, case24=k=>{ const j=k%4, i=Math.floor(k/4); return [carton(j)+42+(i%4)*61,208+Math.floor(i/4)*69]; };
  const boite6=k=>[-70+(k%4)*146,135+Math.floor(k/4)*112], case6=k=>{ const b=boite6(Math.floor(k/6)), j=k%6; return [b[0]+27+(j%3)*38,b[1]+29+Math.floor(j/3)*40]; };
  const sachet=j=>-72+j*83, case12=k=>{ const j=k%7, i=Math.floor(k/7); return [sachet(j)+20+(i%2)*32,164+Math.floor(i/2)*37]; };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDV30P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ardoise(c);
      ligneDV30P(c,T,mA('partager'),'1. partager en parts égales → ÷',0,175,58,CRAIE.jaune);
      ligneDV30P(c,T,mA('faire'),'2. faire des groupes égaux → ÷',0,325,58,CRAIE.jaune);
      for(let j=0;j<4;j++){ if(T>=mA('partager')) for(let i=0;i<2;i++) biscuitDV30P(c,60+j*130+i*50,247,23); }
      if(T>=mA('faire')) for(let j=0;j<2;j++){ boiteDV30P(c,34+j*290,372,250,70); for(let i=0;i<4;i++) biscuitDV30P(c,72+j*290+i*58,407,23); }
      formuleDV30P(c,T,[[mA('Quatre-vingt-seize'),'96'],[mA('divisé'),' ÷ '],[mA('huit'),'8'],[mA('douze'),' = 12',VERT]],528,580,92,{lueur:T>=mA('douze')?1:0});
      tab.maj(); return; }

    if(T>=q2){ /* Q2 : 84 biscuits entre 7 sachets ; réponse : 12 par sachet */
      ardoise(c); const rep=T>=r2;
      if(!rep){ if(T>=n2('quatre-vingt-quatre')) for(let k=0;k<84;k++) biscuitDV30P(c,...tas84(k),17);
        et(n2('quatre-vingt-quatre'),'84 biscuits',215,75,54,BLEU);
        if(T>=n2('sept')) for(let j=0;j<7;j++) boiteDV30P(c,sachet(j),440,72,130,{sachet:1});
        if(T>=n2('Combien')) et(n2('Combien'),['7 sachets :',`combien par sachet${NBSP}?`],215,655,40,ROSE,{lueur:1,maxW:575});
        else et(n2('sept'),'7 sachets',215,640,50,ORANGE); }
      else { for(let j=0;j<7;j++) boiteDV30P(c,sachet(j),132,74,252,{sachet:1,lueur:T>=p2('douze')&&T<p2('sept',2)?1:0});
        volDV30P(c,T,84,k=>[215,480],case12,0.01,15,r2+.3,p2('douze')+.3);
        formuleDV30P(c,T,[[p2('Quatre-vingt-quatre'),'84'],[p2('divisé'),' ÷ '],[p2('sept'),'7'],[p2('douze'),' = 12',VERT]],215,65,58,{maxW:580});
        formuleDV30P(c,T,[[p2('sept',2),'7'],[p2('fois'),' × '],[p2('douze',2),'12'],[p2('quatre-vingt-quatre',2),' = 84']],215,458,58,{maxW:580});
        et(p2('multiplie')-.3,'✗ B : 84 × 7',215,560,50,ROUGE); et(p2('soustrait')-.3,'✗ C : 84 − 7',215,652,50,ROUGE); }
      tab.maj(); return; }

    if(T>=q1){ /* Q1 : 72 biscuits, boîtes de 6 ; réponse : 12 boîtes */
      ardoise(c); const rep=T>=r1;
      if(!rep){ if(T>=n1('soixante-douze')) for(let k=0;k<72;k++) biscuitDV30P(c,...tas72(k),20);
        et(n1('soixante-douze'),'72 biscuits',215,75,54,BLEU);
        if(T>=n1('boîtes')){ boiteDV30P(c,-60,455,190,124); c.strokeStyle='#a67c2e'; c.lineWidth=3; c.setLineDash([8,7]); for(let j=0;j<6;j++){ c.beginPath(); c.arc(-21+(j%3)*56,490+Math.floor(j/3)*54,21,0,7); c.stroke(); } c.setLineDash([]); }
        et(n1('six'),'boîtes de 6',335,517,52,ORANGE);
        et(n1('Combien'),`combien de boîtes${NBSP}?`,215,645,50,ROSE,{lueur:1}); }
      else { for(let j=0;j<12;j++) boiteDV30P(c,...boite6(j),132,98,{lueur:T>=p1('Douze')&&T<p1('six',2)?1:0});
        volDV30P(c,T,72,k=>[215,500],case6,0.01,17,r1+.3,p1('Douze'));
        formuleDV30P(c,T,[[p1('Combien'),'72 ÷ 6'],[p1('Douze'),' = 12',VERT]],215,65,58,{maxW:580});
        formuleDV30P(c,T,[[p1('six',2),'6'],[p1('fois',2),' × '],[p1('douze',2),'12'],[p1('soixante-douze',2),' = 72']],215,530,58,{maxW:580});
        et(p1('enlève'),'✗ A : 72 − 6',62,645,44,ROUGE); et(p1('ajoute'),'✗ B : 72 + 6',370,645,44,ROUGE); }
      tab.maj(); return; }

    if(T>=l3){ /* 03 : deux questions, la même opération */
      ardoise(c); const tG=m3('groupes'), tP=m3('part'), tD=m3('divise');
      if(T>=l3){ for(let j=0;j<3;j++){ boiteDV30P(c,-80+j*146,135,134,134,{lueur:T>=tG&&T<m3('combien',2)?1:0}); for(let i=0;i<4;i++) biscuitDV30P(c,-80+j*146+40+(i%2)*54,175+Math.floor(i/2)*54,24); } }
      if(T>=m3('combien',2)) for(let j=0;j<3;j++){ boiteDV30P(c,-80+j*146,430,134,134,{lueur:j===1?1:0}); for(let i=0;i<4;i++) biscuitDV30P(c,-80+j*146+40+(i%2)*54,470+Math.floor(i/2)*54,24); }
      et(l3+.05,`combien de groupes${NBSP}?`,680,203,60,BLEU,{maxW:570});
      et(m3('combien',2),[`combien dans`,`chaque part${NBSP}?`],680,497,62,ORANGE,{maxW:590});
      et(tD,'÷',1062,203,84,VERT,{lueur:1}); et(tD,'÷',1062,497,84,VERT,{lueur:1});
      tab.maj(); return; }

    if(T>=l2){ /* 02 : le partage entre 4 cartons, un biscuit à la fois */
      ardoise(c); const tC=m2('quatre'), t2=m2('Quatre-vingt-seize',2), tV=m2('vingt-quatre');
      if(T>=tC) for(let j=0;j<4;j++) boiteDV30P(c,carton(j),160,270,450,{lueur:T>=tV?1:0});
      volDV30P(c,T,96,tas96,case24,28,27,tC+.4,t2);
      if(T<t2) et(m2('quatre-vingt-seize'),'96 biscuits',270,75,60,BLEU);
      if(T<t2) et(tC,'4 cartons',780,75,60,ORANGE);
      formuleDV30P(c,T,[[t2,'96'],[m2('divisé'),' ÷ '],[m2('quatre',2),'4'],[tV,' = 24 par carton',VERT]],528,75,70);
      tab.maj(); return; }

    if(T>=l1){ /* 01 : des groupes de 8, une boîte après l'autre */
      ardoise(c); const tH=m1('huit'), tD=m1('douze');
      if(T>=tBo) for(let j=0;j<12;j++) boiteDV30P(c,...boite8(j),262,164,{lueur:T>=tD?1:0});
      if(T>=m1('quatre-vingt-seize')) volDV30P(c,T,96,tas96,case8,28,28,tBo+.2,t96+.2);
      if(T<t96){ et(m1('quatre-vingt-seize'),'96 biscuits',55,75,48,BLEU); et(tH,'boîtes de 8',370,75,48,ORANGE); if(T>=m1('Combien')) et(m1('Combien'),`combien de boîtes${NBSP}?`,840,75,48,ROSE,{lueur:1}); }
      formuleDV30P(c,T,[[t96,'96'],[m1('divisé'),' ÷ '],[m1('huit',3),'8'],[tD,' = 12 boîtes',VERT]],528,75,70);
      tab.maj(); return; }

    /* l'accroche : la biscuiterie, le tapis roulant, Julie range les biscuits */
    c.fillStyle='#fff4e0'; c.fillRect(-120,0,1300,720); c.fillStyle='#ffe3b8'; for(let y=40;y<460;y+=80) c.fillRect(-120,y,1300,6);
    c.fillStyle='#b98b55'; c.fillRect(-120,600,1300,120);
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(-140,190,210,260,16); c.fill(); c.stroke(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(10,330,60,96,8); c.fill(); c.fillStyle='#ff922b'; c.beginPath(); c.arc(-40,250,16,0,7); c.fill();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(40,410,560,46,23); c.fill(); c.fillStyle='#868e96'; for(let k=0;k<8;k++){ c.beginPath(); c.arc(70+k*72,433,14,0,7); c.fill(); } c.fillRect(90,456,22,150); c.fillRect(520,456,22,150);
    for(let k=0;k<7;k++){ const x=70+((k*76+T*34)%532); biscuitDV30P(c,x,383,27); }
    const b=.5+.5*Math.sin(T*2.2); persoDV30P(c,770,700,1.06,{peau:'#c68642',tablier:'#ffd8a8',coiffe:'charlotte',gants:'#74c0fc',bas:'#364fc7',mains:[[-118,-288+b*18],[96,-236]]});
    c.fillStyle='#8a5a2b'; c.fillRect(850,500,330,22); c.fillRect(880,522,22,90); c.fillRect(1120,522,22,90);
    boiteDV30P(c,880,384,240,112); for(let k=0;k<Math.min(8,Math.max(0,Math.floor((T-m0('range'))*2.6)));k++) biscuitDV30P(c,913+(k%4)*58,417+Math.floor(k/4)*46,21);
    et(m0('Julie'),'Julie',600,90,62,BLEU); et(m0('emballeuse'),'emballeuse',945,90,56,VERT);
    et(m0('tapis'),'tapis roulant',318,534,50,'#495057'); et(m0('biscuits'),'biscuits',318,300,52,ORANGE); et(m0('boîtes'),'boîtes',1000,318,52,ORANGE); et(m0('serrés')-.3,'bien serrés',985,652,46,ROSE);
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('autant');
  const questions=[
    question('04-question','04b-reponse','C',[qa('Combien de boîtes'),phraseE(`de 6 biscuits${NBSP}?`,[n1('Combien'),n1('Combien'),n1('Combien')])],['66','78','12'],[phraseE('12 boîtes,',[p1('Douze'),p1('Douze')]),phraseE('car 6 × 12 = 72',[p1('car'),p1('six',2),p1('fois',2),p1('douze',2),p1('soixante-douze',2),p1('soixante-douze',2)])]),
    question('05-question','05b-reponse','A',[qb('Autant dans chacun.'),qb(`Combien par sachet${NBSP}?`)],['12','588','77'],[phraseE('84 ÷ 7 = 12',[p2('Quatre-vingt-quatre'),p2('divisé'),p2('sept'),p2('douze'),p2('douze')]),phraseE('12 par sachet',[p2('douze'),p2('biscuits'),p2('sachet')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-groupes')-.3,'Partager ou<br>grouper&nbsp;:<br>diviser&nbsp;!');
  return { clips,FIN,titre:'Les biscuits de l\'emballeuse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
