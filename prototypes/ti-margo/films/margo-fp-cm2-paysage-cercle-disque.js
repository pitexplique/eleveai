/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 92 : « Les visites de la médecin », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-cercle-disque-paysage.json.
   Ambre, médecin à la campagne : maisons à 10 km pile du cabinet O = un cercle ; à 10 km ou moins = le disque.
   Q1 E 4 km, F 10 km, G 13 km → A F (sur le cercle) ; Q2 ferme à 7 km → C dans le disque, pas sur le cercle.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP92P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP92P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP92P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP92P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP92P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP92P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP92P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP92P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP92P(c,txt,0,0,taille,'','',false); texteFP92P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP92P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP92P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-470,104,104,30); c.fill(); }
  if(coupe==='queue'){ c.strokeStyle=cheveux; c.lineWidth=22; c.beginPath(); c.moveTo(34,-476); c.quadraticCurveTo(78,-470,66,-396); c.stroke(); }
  c.fillStyle=bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,205,28); c.fill(); c.stroke();
  if(gilet){ c.fillStyle=gilet===1?'#ff7a00':gilet; c.beginPath(); c.roundRect(-60,-383,120,200,24); c.fill(); c.stroke(); c.fillStyle=bandes; c.fillRect(-60,-290,120,18); c.fillRect(-60,-240,120,18); c.fillRect(-42,-380,16,92); c.fillRect(26,-380,16,92); c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-184); c.stroke(); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); if(taches){ c.fillStyle=taches; for(const [a,b,r] of [[-24,-160,13],[18,-190,10],[4,-140,8],[-14,-230,7],[28,-250,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); } } }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,gants?20:17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='casque'){ c.fillStyle='#fff'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,47,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-470,116,12,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-8,-514,16,46,6); c.fill(); c.stroke(); }
  if(coiffe==='loupe'){ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.moveTo(-42,-468); c.quadraticCurveTo(0,-482,42,-468); c.stroke(); c.fillStyle='#bfe3ff'; c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-480,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(-5,-485,5,0,7); c.fill(); }
  if(coiffe==='foulard'){ c.fillStyle='#e8590c'; c.strokeStyle='#a33c05'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-462); c.quadraticCurveTo(-40,-504,0,-504); c.quadraticCurveTo(40,-504,45,-462); c.quadraticCurveTo(0,-482,-45,-462); c.fill(); c.stroke(); c.fillStyle='#ffe066'; for(const a of [-24,0,24]){ c.beginPath(); c.arc(a,-489+Math.abs(a)*.2,4,0,7); c.fill(); } }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); c.restore(); }
function polyFP92P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP92P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP92P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP92P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP92P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function nomFP92P(c,s,x,y,coul='#212529',t=40){ c.font=`italic 800 ${t}px Cambria, Georgia, serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='#fff'; c.strokeText(s,x,y); c.fillStyle=coul; c.fillText(s,x,y); }
/* UNE MAISON (vue de face, petite), en (x, y) = le milieu du bas */
function maisonFP92P(c,x,y,s=1,mur='#fff3bf'){ c.save(); c.translate(x,y); c.scale(s,s); c.fillStyle=mur; c.strokeStyle='#495057'; c.lineWidth=3; c.fillRect(-22,-30,44,30); c.strokeRect(-22,-30,44,30);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-28,-28); c.lineTo(0,-50); c.lineTo(28,-28); c.closePath(); c.fill(); c.fillStyle='#8a5a2b'; c.fillRect(-6,-16,12,16); c.restore(); }
/* LE CABINET : une croix verte, en (x, y) */
function cabinetFP92P(c,x,y){ c.fillStyle='#fff'; c.strokeStyle='#2b8a3e'; c.lineWidth=3; c.beginPath(); c.arc(x,y,20,0,7); c.fill(); c.stroke(); c.fillStyle='#2b8a3e'; c.fillRect(x-4,y-13,8,26); c.fillRect(x-13,y-4,26,8); }
function carteFP92P(c,x0,w){ c.fillStyle='#d8f5a2'; c.fillRect(x0,0,w,720); c.strokeStyle='rgba(166,140,100,.5)'; c.lineWidth=10; c.beginPath(); c.moveTo(x0,600); c.bezierCurveTo(x0+w*.3,520,x0+w*.5,700,x0+w,560); c.stroke(); c.strokeStyle='#a5d8ff'; c.lineWidth=14; c.beginPath(); c.moveTo(x0+w*.8,0); c.bezierCurveTo(x0+w*.7,200,x0+w*.95,350,x0+w*.85,720); c.stroke(); }

FILMS['cercle-disque']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.13,"01-cercle":7.985,"02-definition":8.11,"03-disque":9.84,"04-question":22.96,"04b-reponse":13.85,"05-question":17.455,"05b-reponse":12.235,"06-appris":8.795,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-cercle":1.2,"02-definition":1.2,"03-disque":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['cercle-disque'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;} #carte .choix .deux{display:inline-block;font-size:.6em;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', CR='#f8f9fa';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-cercle'), m2=M('02-definition'), m3=M('03-disque'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Ambre')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const O=[380,370], RK=24, R=10*RK, angs=[-1.9,-.9,.1,1.0,2.0,2.9,3.9,4.9];
  const O1=[210,370], K1=17, R1=10*K1, E1=[O1[0]-4*K1*.8,O1[1]-4*K1*.6], F1=[O1[0]+R1*Math.cos(-.5),O1[1]+R1*Math.sin(-.5)], G1=[O1[0]+13*K1*Math.cos(2.3),O1[1]+13*K1*Math.sin(2.3)], FE=[O1[0]+7*K1*Math.cos(.9),O1[1]+7*K1*Math.sin(.9)];
  const disque=(c,o,r,a=.35)=>{ c.fillStyle=`rgba(116,192,252,${a})`; c.beginPath(); c.arc(...o,r,0,7); c.fill(); }, cercle=(c,o,r,coul='#1c7ed6',lw=6)=>{ c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.arc(...o,r,0,7); c.stroke(); };
  const rayon=(c,o,p,coul='#868e96')=>{ c.strokeStyle=coul; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(...o); c.lineTo(...p); c.stroke(); c.setLineDash([]); };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP92P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP92P(c,T,mA('cercle'),'cercle : même distance du centre',-60,250,56,CRAIE.jaune,1180);
      ligneFP92P(c,T,mA('disque'),'disque : le cercle et son intérieur',-60,420,56,CRAIE.jaune,1180);
    } else if(T>=q1){ /* les deux questions, sur la même carte */
      carteFP92P(c,-120,640); const deux=T>=q2, rep1=T>=r1&&!deux, rep2=T>=r2;
      if((rep1&&T>=p1("l'intérieur"))||deux&&rep2&&T>=p2('disque')) disque(c,O1,R1,.4);
      cercle(c,O1,R1,rep1&&T>=p1('F')&&T<p1('cercle')+.5&&Math.sin(T*10)>0?'#e03131':'#1c7ed6'); cabinetFP92P(c,...O1); nomFP92P(c,'O',O1[0]-30,O1[1]+30);
      if(!deux){ [[E1,'E','quatre','4 km'],[F1,'F','dix','10 km'],[G1,'G','treize','13 km']].forEach(([p,L,w,km])=>{ if(T<n1(w)) return; rayon(c,O1,p); const bat=rep1&&L==='F'&&T>=p1('F')&&T<p1('cercle')+.5&&Math.sin(T*10)>0; maisonFP92P(c,p[0],p[1]+16,bat?1.25:1,L==='F'&&rep1?'#ffd43b':'#fff3bf');
          const mx=(O1[0]+p[0])/2, my=(O1[1]+p[1])/2; et(n1(w),km,mx+(L==='E'?-10:L==='G'?-50:44),my+(L==='F'?18:-24),30,ROSE); nomFP92P(c,L,p[0]+34,p[1]-28); });
        if(!rep1) et(n1('Laquelle'),`laquelle est sur le cercle${NBSP}?`,200,70,40,ROSE,{lueur:1,maxW:580});
        else { et(p1('rayon'),'10 km = le rayon : sur le cercle',200,70,36,VERT,{lueur:T<p1('E')?1:0,maxW:580}); et(p1('disque'),'E : à l\'intérieur, dans le disque',200,612,32,BLEU,{maxW:600}); et(p1('dehors'),'G : dehors, trop loin',200,668,32,ROUGE,{maxW:600}); } }
      else { if(T>=n2('ferme')){ rayon(c,O1,FE); c.fillStyle='#a0642c'; c.fillRect(FE[0]-24,FE[1]-14,48,30); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(FE[0]-30,FE[1]-12); c.lineTo(FE[0],FE[1]-38); c.lineTo(FE[0]+30,FE[1]-12); c.fill(); }
        if(T>=n2('sept')) et(n2('sept'),'7 km',(O1[0]+FE[0])/2-46,(O1[1]+FE[1])/2+8,32,ROSE); et(n2('cabinet'),'le rayon : 10 km',200,600,32,BLEU,{maxW:560});
        if(!rep2) et(n2('Où'),`où est la ferme${NBSP}?`,200,70,42,ROSE,{lueur:1,maxW:560});
        else { formuleFP92P(c,T,[[p2('Sept'),'7 km'],[p2('moins'),' < '],[p2('dix'),'10 km']],200,70,44,{maxW:560}); et(p2('disque'),'dans le disque, pas sur le cercle',200,665,32,VERT,{maxW:600}); } }
    } else if(T>=l1){ carteFP92P(c,-120,1300); /* la carte d'Ambre */
      const nM=T<m1('maisons')?0:Math.min(8,Math.floor((T-m1('maisons'))/.32)+1), dsk=T>=l3?lisse(entreE(T,m3('remplissent'),m3('disque')+.3)):0;
      if(dsk>0) disque(c,O,R,.45*dsk); if(T>=m1('cercle')) cercle(c,O,R,T>=l3&&T>=m3('bord')&&Math.sin(T*9)>0?'#e03131':'#1c7ed6',T>=l3&&T>=m3('bord')?10:6);
      angs.slice(0,nM).forEach(a=>{ const p=[O[0]+R*Math.cos(a),O[1]+R*Math.sin(a)]; rayon(c,O,p); maisonFP92P(c,p[0],p[1]+16); });
      cabinetFP92P(c,...O); if(T>=m1('O')) nomFP92P(c,'O',O[0]-30,O[1]+32);
      if(T>=m1('dix')&&T<l2) et(m1('dix'),'10 km',O[0]+R*Math.cos(.1)/2,O[1]+R*Math.sin(.1)/2+26,34,ROSE);
      if(T<l2) et(m1('cercle'),['un cercle','de centre O'],870,330,52,VERT,{lueur:1,maxW:380});
      else if(T<l3){ et(m2('même'),['cercle :','tous les points à','la même distance','du centre'],870,300,42,VERT,{maxW:400}); et(m2('rayon'),'cette distance : le rayon',870,540,36,BLEU,{maxW:400}); }
      else { et(m3('moins'),'10 km ou moins',870,220,44,ROSE,{maxW:400}); et(m3('disque'),['disque :','le cercle et','tout l\'intérieur'],870,400,46,VERT,{lueur:1,maxW:400}); et(m3('bord'),'cercle = le bord',870,580,42,ORANGE,{maxW:400}); }
    } else { /* l'accroche : la route de campagne */
      c.fillStyle='#a5d8ff'; c.fillRect(-120,0,1300,420); c.fillStyle='#8ce99a'; c.fillRect(-120,420,1300,300); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(380,720); c.lineTo(620,420); c.lineTo(680,420); c.lineTo(1000,720); c.fill();
      maisonFP92P(c,900,430,4.2); c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(420,520,220,90,20); c.fill(); c.fillStyle='#a5d8ff'; c.fillRect(450,535,70,34); c.fillRect(540,535,70,34); c.fillStyle='#212529'; for(const x of [460,600]){ c.beginPath(); c.arc(x,612,22,0,7); c.fill(); }
      cabinetFP92P(c,530,580);
      persoFP92P(c,170,720,.95,{peau:'#f1c27d',cheveux:'#8a5a2b',coupe:'queue',haut:'#f8f9fa',bas:'#1c7ed6',mains:[[-70,-250],[90,-200]]});
      c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(170+76,720-.95*210,60,46,8); c.fill();
      et(m0('Ambre'),'Ambre',170,48,52,BLEU); et(m0('médecin'),'médecin',470,48,48,VERT); et(m0('dix'),'jusqu\'à 10 km',760,90,48,ORANGE,{lueur:1});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('E : 4 km, F : 10 km,',[n1('E'),n1('E')+.1,n1('quatre'),n1('kilomètres'),n1('F'),n1('F')+.1,n1('dix'),n1('kilomètres',2)]),phraseE('G : 13 km.',[n1('G'),n1('G')+.1,n1('treize'),n1('kilomètres',3)]),phraseE(`Laquelle est sur le cercle${NBSP}?`,[n1('Laquelle'),n1('est',2),n1('sur'),n1('le'),n1('cercle')])],
      ['<span class="deux">F,<br>à 10 km</span>','<span class="deux">E,<br>à 4 km</span>','<span class="deux">G,<br>à 13 km</span>'],
      [phraseE('10 km pile :',[p1('dix'),p1('kilomètres'),p1('pile')]),phraseE('sur le cercle',[p1('sur'),p1('le',2),p1('cercle')])]),
    question('05-question','05b-reponse','C',[phraseE('Une ferme à 7 km.',[n2('Une'),n2('ferme'),n2('à'),n2('sept'),n2('kilomètres')]),phraseE(`Où est-elle${NBSP}?`,[n2('Où'),n2('est-elle')])],
      ['<span class="deux">sur<br>le cercle</span>','<span class="deux">en dehors<br>du disque</span>','<span class="deux">dans le disque,<br>pas sur le cercle</span>'],
      [phraseE('7 < 10 :',[p2('Sept'),p2('moins'),p2('dix'),p2('dix')+.1]),phraseE('dans le disque',[p2('dans'),p2('le'),p2('disque')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Sur le cercle<br>ou dans le disque&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les visites de la médecin",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
