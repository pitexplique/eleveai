/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 109 : « Les tours du pilote de course », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-convertir-durees-paysage.json.
   Romain, pilote de course : repères 60 s, 60 min, 24 h, 100 ans ; 1 min 20 s = 80 s (barre à l'échelle) ; 1,5 h = 1 h 30 min (pas 50).
   Q1 2 min 15 s → C 135 s ; Q2 2,5 h → A 2 h 30 min.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD109P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD109P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD109P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD109P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD109P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD109P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD109P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD109P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD109P(c,txt,0,0,taille,'','',false); texteAD109P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD109P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD109P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD109P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD109P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD109P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD109P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD109P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD109P(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
  c.fillStyle=cadre; c.beginPath(); c.arc(0,0,r*1.08,0,7); c.fill(); c.fillStyle=fond; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  for(let i=0;i<60;i++){ const a=i/60*2*Math.PI, l=i%5?r*.05:r*.11; c.strokeStyle='#495057'; c.lineWidth=i%5?r*.012:r*.03; c.beginPath(); c.moveTo(Math.sin(a)*(r*.95-l),-Math.cos(a)*(r*.95-l)); c.lineTo(Math.sin(a)*r*.95,-Math.cos(a)*r*.95); c.stroke(); }
  c.fillStyle='#212529'; c.font=`800 ${Math.round(r*.2)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let n=1;n<=12;n++){ const a=n/12*2*Math.PI; c.fillText(String(n),Math.sin(a)*r*.72,-Math.cos(a)*r*.72+r*.01); }
  for(const n of ref){ const a=n/12*2*Math.PI; c.save(); c.setLineDash([r*.04,r*.04]); c.strokeStyle='#868e96'; c.lineWidth=r*.015; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*r*.6,-Math.cos(a)*r*.6); c.stroke(); c.restore(); }
  const ap=(pet!=null?pet:((h%12)+m/60))/12*2*Math.PI, ag=m/60*2*Math.PI;
  const aiguille=(a,L,lw,coul,lu)=>{ if(lu>0){ c.save(); c.globalAlpha=.6*Math.min(1,lu); c.strokeStyle='#ffd43b'; c.lineWidth=lw*3.2; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
    c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.1,Math.cos(a)*r*.1); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); };
  if(!sansP) aiguille(ap,r*.5,r*.075,'#1c7ed6',lp); if(!sansG) aiguille(ag,r*.82,r*.045,'#e8590c',lg);
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,r*.065,0,7); c.fill(); c.restore(); }
/* UNE FRISE DU TEMPS de x0 à x1 sur y, avec des traits aux abscisses ticks ; une bande colorée de a à b, tracée jusqu'à la fraction k */
function friseAD109P(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD109P(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* LE CHRONOMÈTRE, centre (x, y), rayon r, texte affiché (ou rien) */
function chronoAD109P(c,x,y,r,txt=''){ c.save(); c.fillStyle='#adb5bd'; c.fillRect(x-r*.14,y-r*1.32,r*.28,r*.25); c.beginPath(); c.arc(x,y-r*1.36,r*.12,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*1.1,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  c.strokeStyle='#868e96'; c.lineWidth=r*.03; for(let i=0;i<12;i++){ const a=i/12*2*Math.PI; c.beginPath(); c.moveTo(Math.sin(a)*r*.82+x,-Math.cos(a)*r*.82+y); c.lineTo(Math.sin(a)*r*.95+x,-Math.cos(a)*r*.95+y); c.stroke(); }
  if(txt){ c.fillStyle='#212529'; c.fillRect(x-r*.75,y-r*.25,r*1.5,r*.5); c.fillStyle='#69db7c'; c.font=`800 ${Math.round(r*.3)}px "Consolas","Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(txt,x,y+r*.02); }
  c.restore(); }
/* LA VOITURE DE COURSE, vue de côté, roues sur y */
function voitureAD109P(c,x,y,s){ c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-s,y-s*.2); c.lineTo(x-s*.9,y-s*.42); c.lineTo(x-s*.2,y-s*.45); c.lineTo(x+s*.05,y-s*.7); c.lineTo(x+s*.35,y-s*.7); c.lineTo(x+s*.5,y-s*.42); c.lineTo(x+s,y-s*.35); c.lineTo(x+s,y-s*.2); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.fillRect(x-s*1.05,y-s*.62,s*.2,s*.14); for(const dx of [-.62,.62]){ c.beginPath(); c.arc(x+dx*s,y-s*.18,s*.2,0,7); c.fill(); }
  c.fillStyle='#fff'; c.beginPath(); c.arc(x-s*.25,y-s*.32,s*.1,0,7); c.fill(); c.fillStyle='#212529'; c.font=`900 ${Math.round(s*.14)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText('7',x-s*.25,y-s*.31); }

FILMS['convertir-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.745,"01-reperes":11.955,"02-convertir":9.105,"03-demi":10.335,"04-question":18.14,"04b-reponse":12.915,"05-question":18.01,"05b-reponse":12.705,"06-appris":11.285,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-reperes":1.2,"02-convertir":1.2,"03-demi":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['convertir-durees'];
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
  const m0=M('00-accroche'), m1=M('01-reperes'), m2=M('02-convertir'), m3=M('03-demi'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Romain')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD109P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAD109P(c,T,mA('repères'),`mes repères :`,-60,130,54,CR,1180);
      et(mA('soixante'),'1 min = 60 s',90,270,46,CR,{fond:'#1f3b2c'}); et(mA('soixante',2),'1 h = 60 min',420,270,46,CR,{fond:'#1f3b2c'});
      et(mA('vingt-quatre'),'1 jour = 24 h',90,380,46,CR,{fond:'#1f3b2c'}); et(mA('cent'),'1 siècle = 100 ans',470,380,46,CR,{fond:'#1f3b2c'});
      ligneAD109P(c,T,mA('demi-heure'),`une demi-heure = 30 min`,-60,530,56,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : 2,5 h */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ voitureAD109P(c,200,420,230); et(n2('heures'),`2,5 h`,200,80,56,ROSE,{lueur:1,fond:'#fff',maxW:600}); et(n2('Combien'),`combien de temps${NBSP}?`,200,620,40,BLEU,{lueur:1,maxW:600}); }
      else { const td=p2('demi-heure'); horlogeAD109P(c,110,390,150,2,30*pr(T,td,1.6),{lg:T>=td&&T<p2('lisent')?1:0});
        if(T<p2('trente')) et(r2+.1,`2,5 h`,200,80,56,ROSE,{lueur:1,fond:'#fff',maxW:600}); else et(p2('trente'),`2,5 h = 2 h 30 min`,200,80,44,ROSE,{lueur:1,fond:'#fff',maxW:600});
        et(td,['0,5 h =','½ heure'],420,190,36,BLEU,{maxW:190}); if(T>=p2('trente')) et(p2('trente'),'= 30 min',420,300,38,VERT,{maxW:190});
        if(T>=p2('lisent')) et(p2('lisent'),['B et C : le 5','lu en minutes'],420,430,28,ROUGE,{maxW:190}); if(T>=p2('cent')) et(p2('cent'),['1 h = 60 min,',`pas 100${NBSP}!`],420,570,28,ROUGE,{maxW:190}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : 2 min 15 s */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); chronoAD109P(c,110,400,150,'2:15');
      et(n1('secondes'),`2 min 15 s`,200,70,48,ROSE,{lueur:1,fond:'#fff',maxW:600});
      if(!rep) et(n1('Combien'),`combien de secondes${NBSP}?`,200,660,38,BLEU,{lueur:1,maxW:600});
      else { et(p1('vingt'),['2 × 60','= 120 s'],420,180,36,ORANGE,{maxW:190}); if(T>=p1('trente-cinq')) et(p1('trente-cinq'),['120 + 15','= 135 s'],420,310,36,VERT,{maxW:190});
        if(T>=p1('colle')) et(p1('colle'),['A : 2 et 15','collés'],420,440,30,ROUGE,{maxW:190}); if(T>=p1('compte')) et(p1('compte'),['B : une seule','minute'],420,560,30,ROUGE,{maxW:190}); }
    } else if(T>=l3){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* 1,5 h = 1 h 30 min : la grande fait un demi-tour */
      const td=m3('demi-heure'); horlogeAD109P(c,260,370,250,1,30*pr(T,td,1.6),{lg:T>=td&&T<td+2?1:0});
      et(m3('cinq'),`1,5 h`,880,110,62,ROSE,{lueur:1,maxW:480}); et(td,['1 h +','une demi-heure'],880,260,46,BLEU,{maxW:480});
      if(T>=m3('trente')) et(m3('trente'),`= 1 h 30 min`,880,420,52,VERT,{lueur:1,maxW:480}); if(T>=m3('cinquante')) et(m3('cinquante'),`pas 50${NBSP}!`,880,570,50,ROUGE,{maxW:480});
    } else if(T>=l2){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* 1 min 20 s = 80 s : barre à l'échelle, 9 px par seconde */
      const X0=60, U=9, Y=380, t6=m2('soixante'), t2=m2('vingt',2);
      et(m2('secondes'),`1 min 20 s`,530,110,62,ROSE,{lueur:1,maxW:1100});
      bandeAD109P(c,X0,X0+60*U,Y,BLEU,pr(T,t6,1)); bandeAD109P(c,X0+60*U,X0+80*U,Y,VERT,pr(T,t2,.6)); friseAD109P(c,X0,X0+80*U,Y+28,[X0,X0+60*U,X0+80*U]);
      et(m2('minute',2),'1 min',X0+30*U,Y-70,44,BLEU); if(T>=t6) et(t6,'= 60 s',X0+30*U,Y+90,44,BLEU); if(T>=t2) et(t2,'20 s',X0+70*U,Y+90,44,VERT);
      if(T>=m2('quatre-vingts')) et(m2('quatre-vingts'),`60 s + 20 s = 80 s`,530,610,54,ROSE,{lueur:1,maxW:1100});
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* mes repères */
      et(m1('repères'),'mes repères',530,60,50,'#343a40',{maxW:1100});
      et(m1('soixante'),'1 min = 60 s',530,180,60,ORANGE,{maxW:1100}); et(m1('soixante',2),'1 h = 60 min',530,310,60,BLEU,{maxW:1100});
      et(m1('vingt-quatre'),'1 jour = 24 h',530,440,60,VERT,{maxW:1100}); et(m1('cent'),'1 siècle = 100 ans',530,570,60,ROSE,{maxW:1100});
    } else { /* l'accroche : les stands du circuit */
      c.fillStyle='#d0ebff'; c.fillRect(-120,0,1300,720); for(let k=0;k<13;k++){ c.fillStyle=k%2?'#e03131':'#fff'; c.fillRect(-120+k*100,0,100,40); }
      c.fillStyle='#868e96'; c.fillRect(-120,470,1300,250); for(let k=0;k<13;k++){ c.fillStyle=k%2?'#e03131':'#fff'; c.fillRect(-120+k*100,460,100,18); }
      voitureAD109P(c,560,640,200); chronoAD109P(c,880,280,110,'1:20');
      persoAD109P(c,200,720,.95,{peau:'#f1c27d',cheveux:'#6b4423',coupe:'court',haut:'#e03131',bas:'#e03131',mains:[[110,-260],[150,-250]]});
      et(m0('Romain'),'Romain',200,60,52,BLEU); et(m0('pilote'),'pilote de course',880,60,46,VERT,{maxW:600}); et(m0('secondes'),`minutes et secondes`,880,450,44,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Un tour dure 2${NBSP}min 15${NBSP}s.`,[n1('Un'),n1('tour'),n1('dure'),n1('minutes'),n1('secondes')]),phraseE(`Combien de secondes en tout${NBSP}?`,[n1('Combien'),n1('de'),n1('secondes',2),n1('en'),n1('tout')])],
      [`215${NBSP}s`,`75${NBSP}s`,`135${NBSP}s`],
      [phraseE(`2${NBSP}min = 2 × 60 = 120${NBSP}s.`,[p1('minutes'),p1("c'est"),p1('deux',2),p1('fois'),p1('soixante'),p1('cent'),p1('vingt')]),phraseE(`120 + 15 = 135${NBSP}s`,[p1('Plus'),p1('Plus'),p1('quinze'),p1('trente-cinq'),p1('trente-cinq')])]),
    question('05-question','05b-reponse','A',[phraseE(`Une course d'endurance dure 2,5${NBSP}h.`,[n2('Une'),n2('course'),n2("d'endurance"),n2('dure'),n2('heures')]),phraseE(`Combien de temps est\u2011ce${NBSP}?`,[n2('Combien'),n2('de'),n2('temps'),n2('est-ce')])],
      [`2${NBSP}h${NBSP}30${NBSP}min`,`2${NBSP}h${NBSP}50${NBSP}min`,`2${NBSP}h${NBSP}05${NBSP}min`],
      [phraseE(`0,5${NBSP}h = une demi\u2011heure`,[p2('heure'),p2("c'est"),p2('une'),p2('demi-heure')]),phraseE(`= 30${NBSP}min.`,[p2('trente'),p2('trente')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Combien de<br>secondes&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les tours du pilote de course",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
