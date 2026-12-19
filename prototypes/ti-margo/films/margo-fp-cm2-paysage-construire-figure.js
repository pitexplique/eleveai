/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 95 : « La scène de la chanteuse », 19/12/2026 (mère n° 16).
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-construire-figure-paysage.json.
   Louise dessine le plan de sa scène : rectangle 8 cm sur 5 cm (côté EF à la règle, perpendiculaires à l'équerre, 5 cm, on relie, on vérifie).
   Q1 un angle droit en E → A l'équerre ; Q2 carré de 5 cm → C 5 cm sur chaque perpendiculaire.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP95P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP95P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP95P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP95P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP95P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP95P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP95P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP95P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP95P(c,txt,0,0,taille,'','',false); texteFP95P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP95P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP95P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP95P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP95P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP95P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP95P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP95P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function segFP95P(c,p,q,coul='#212529',lw=6,k=1){ if(k<=0) return; k=Math.min(1,k); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k); c.stroke(); c.lineCap='butt'; }
/* L'ÉQUERRE : angle droit en o, un côté vers u, l'autre vers v (vecteurs unitaires), côtés a et b */
function equerreFP95P(c,o,u,v,a=200,b=130){ c.fillStyle='rgba(116,192,252,.45)'; c.strokeStyle='#1864ab'; c.lineWidth=4; c.beginPath(); c.moveTo(...o); c.lineTo(o[0]+u[0]*a,o[1]+u[1]*a); c.lineTo(o[0]+v[0]*b,o[1]+v[1]*b); c.closePath(); c.fill(); c.stroke(); }
/* LA RÈGLE jaune graduée, coin haut gauche (x, y), longueur L, un trait tous les pas px */
function regleFP95P(c,x,y,L,pas){ c.fillStyle='#ffe066'; c.strokeStyle='#e67700'; c.lineWidth=3; c.fillRect(x,y,L,44); c.strokeRect(x,y,L,44); c.strokeStyle='#5c3d00'; c.lineWidth=2;
  for(let i=0;i*pas<=L+1;i++){ c.beginPath(); c.moveTo(x+i*pas,y); c.lineTo(x+i*pas,y+(i%5?12:20)); c.stroke(); } }
function pointFP95P(c,p,nom,d,T,t){ if(T<t) return; c.fillStyle='#212529'; c.beginPath(); c.arc(...p,8,0,7); c.fill(); c.font='italic bold 38px Georgia'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,p[0]+d[0],p[1]+d[1]); }

FILMS['construire-figure']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.12,"01-cote":5.62,"02-angles":9.73,"03-fermer":10.49,"04-question":16.635,"04b-reponse":12.7,"05-question":23.88,"05b-reponse":9.985,"06-appris":10.545,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-cote":1.2,"02-angles":1.2,"03-fermer":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['construire-figure'];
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
  const m0=M('00-accroche'), m1=M('01-cote'), m2=M('02-angles'), m3=M('03-fermer'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Louise')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const E=[100,560], F=[660,560], H=[100,210], G=[660,210], BL='#f8f9fa', HAUT=[0,-1];
  const kk=(T,t,d=1)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP95P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP95P(c,T,mA('côté'),'1. un côté à la règle',-60,200,52,CRAIE.jaune,1180);
      ligneFP95P(c,T,mA('angles'),"2. les angles droits à l'équerre",-60,340,52,CRAIE.jaune,1180);
      ligneFP95P(c,T,mA('longueurs'),'3. les longueurs à la règle',-60,480,52,CRAIE.jaune,1180);
      ligneFP95P(c,T,mA('vérifie'),'et à la fin, je vérifie !',-60,610,56,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le carré du pupitre */
      const e=[50,500], f2=[350,500], h=[50,200], g=[350,200];
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      segFP95P(c,e,[50,150],'#adb5bd',4); segFP95P(c,f2,[350,150],'#adb5bd',4); segFP95P(c,e,f2,'#212529',8);
      carreFP95P(c,e,f2,h,{s:30,coul:'#1c7ed6'}); carreFP95P(c,f2,e,g,{s:30,coul:'#1c7ed6'});
      pointFP95P(c,e,'E',[-30,28],T,-9); pointFP95P(c,f2,'F',[30,28],T,-9);
      et(n2('cinq'),'5 cm',200,548,32,BLEU);
      if(!rep){ if(T>=n2('Combien')){ et(n2('Combien'),'?',-10,350,56,ROSE); et(n2('Combien'),'?',410,350,56,ROSE); }
        et(n2('carré'),`un carré${NBSP}: combien sur chacune${NBSP}?`,200,70,40,ROSE,{lueur:1,maxW:600}); }
      else { const k=kk(T,p2('carré')); segFP95P(c,e,h,'#e64980',10,k); segFP95P(c,f2,g,'#e64980',10,k);
        if(k>=1){ segFP95P(c,h,g,'#e64980',10,kk(T,p2('carré')+1)); pointFP95P(c,h,'H',[-30,-24],T,-9); pointFP95P(c,g,'G',[30,-24],T,-9); }
        if(T>=p2('égaux')){ [[e,f2],[f2,g],[g,h],[h,e]].forEach(([a,b])=>codeFP95P(c,a,b,1)); et(p2('égaux'),'5 cm',-30,350,32,VERT); et(p2('égaux'),'5 cm',430,350,32,VERT); }
        et(p2('égaux'),'carré : tous les côtés égaux',200,70,40,VERT,{lueur:T<p2('double')?1:0,maxW:600});
        et(p2('double'),'✗ A : le double',200,612,32,ROUGE,{maxW:600}); et(p2('moitié'),'✗ B : la moitié',200,668,32,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : l'angle droit en E */
      const e=[20,480], f2=[420,480], h=[20,130];
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      segFP95P(c,e,f2,'#212529',8); pointFP95P(c,e,'E',[-30,30],T,-9); pointFP95P(c,f2,'F',[30,30],T,-9);
      if(!rep){ c.setLineDash([16,12]); segFP95P(c,e,h,'#adb5bd',5); c.setLineDash([]); if(T>=n1('angle')) et(n1('angle'),'?',80,300,60,ROSE);
        et(n1('angle'),`un angle droit en E${NBSP}?`,200,70,42,ROSE,{lueur:1,maxW:600}); }
      else { if(T>=p1("L'équerre")) equerreFP95P(c,e,[1,0],HAUT,260,330);
        if(T>=p1('trace')) segFP95P(c,e,h,'#e64980',8,kk(T,p1('trace'),1.2));
        if(T>=p1('trace')+1.2) carreFP95P(c,e,f2,h,{s:34,coul:'#e03131'});
        et(p1("L'équerre"),"l'équerre a un angle droit",200,70,40,VERT,{lueur:T<p1('compas')?1:0,maxW:600});
        et(p1('compas'),'✗ B : le compas trace des cercles',200,612,32,ROUGE,{maxW:600}); et(p1('seule'),"✗ C : pas d'angle droit",200,668,32,ROUGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720);
      const kEF=T<l2?kk(T,m1('segment'),1.4):1; segFP95P(c,E,F,'#212529',8,kEF);
      pointFP95P(c,E,'E',[-30,32],T,m1('E')); pointFP95P(c,F,'F',[30,32],T,m1('F'));
      if(T<l2){ if(T>=m1('règle')) regleFP95P(c,E[0],E[1]+16,F[0]-E[0],14); et(m1('huit'),'8 cm',380,500,40,BLEU);
        et(m1('segment'),['1. un côté','à la règle'],950,260,48,VERT,{lueur:1,maxW:420}); }
      else { et(-9,'8 cm',380,606,36,BLEU);
        const kp=T<l3?kk(T,m2('perpendiculaires')):1; segFP95P(c,E,[E[0],120],'#adb5bd',4,kp); segFP95P(c,F,[F[0],120],'#adb5bd',4,kp);
        if(T<l3&&T>=m2("l'équerre")&&T<m2('chacune')) equerreFP95P(c,T<m2('F')?E:F,T<m2('F')?[1,0]:[-1,0],HAUT,220,300);
        if(kp>=1){ carreFP95P(c,E,F,H,{s:34,coul:'#1c7ed6'}); carreFP95P(c,F,E,G,{s:34,coul:'#1c7ed6'}); }
        const kh=T<l3?kk(T,m2('cinq')):1; segFP95P(c,E,H,'#e64980',8,kh); segFP95P(c,F,G,'#e64980',8,kh);
        if(T>=m2('cinq')){ et(m2('cinq'),'5 cm',30,385,36,ROSE); et(m2('cinq'),'5 cm',730,385,36,ROSE); }
        pointFP95P(c,H,'H',[-32,-22],T,m2('voici')); pointFP95P(c,G,'G',[32,-22],T,m2('voici'));
        if(T<l3) et(m2("l'équerre"),['2. les angles droits',"à l'équerre"],960,260,44,VERT,{lueur:1,maxW:420});
        else { segFP95P(c,H,G,'#212529',8,kk(T,m3('relie')));
          if(T>=m3('aussi')) et(m3('aussi'),'8 cm',380,170,36,BLEU);
          if(T>=m3('angles')){ const cl=T<m3('angles')+1.6&&Math.sin(T*10)>0?'#e03131':'#2b8a3e'; [[E,F,H],[F,G,E],[G,H,F],[H,E,G]].forEach(([o,a,b])=>carreFP95P(c,o,a,b,{s:34,coul:cl})); }
          et(m3('relie'),['3. je relie','G et H'],960,240,46,VERT,{maxW:420}); et(m3('juste'),['rectangle','juste !'],960,470,54,ORANGE,{lueur:1,maxW:420}); } }
    } else { /* l'accroche : la scène de Louise */
      c.fillStyle='#3b2a55'; c.fillRect(-120,0,1300,720); c.fillStyle='#8a5a2b'; c.fillRect(-120,560,1300,160);
      [[120,'#ffd43b'],[560,'#ff8787'],[1000,'#74c0fc']].forEach(([x,k])=>{ c.fillStyle=k+'55'; c.beginPath(); c.moveTo(x,0); c.lineTo(x-140,560); c.lineTo(x+140,560); c.closePath(); c.fill(); });
      persoFP95P(c,200,720,.95,{peau:'#8d5524',cheveux:'#212529',haut:'#e64980',bas:'#5f3dc4',mains:[[-30,-300],[100,-260]]});
      c.fillStyle='#343a40'; c.beginPath(); c.arc(170,410,14,0,7); c.fill();
      if(T>=m0('cahier')){ c.fillStyle='#f8f9fa'; c.fillRect(560,170,460,330); c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let y=200;y<500;y+=30){ c.beginPath(); c.moveTo(560,y); c.lineTo(1020,y); c.stroke(); }
        if(T>=m0('rectangle')){ c.strokeStyle='#1c7ed6'; c.lineWidth=6; c.strokeRect(630,230,320,200); } }
      et(m0('Louise'),'Louise',200,50,52,BLEU); et(m0('chanteuse'),'chanteuse',520,50,48,VERT);
      et(m0('huit'),'8 cm sur 5 cm',790,662,46,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('Un côté à angle droit',[n1('un'),n1('côté'),n1('à'),n1('angle'),n1('droit')]),phraseE('au point E.',[n1('au'),n1('point'),n1('point')+.3]),phraseE(`Quel instrument${NBSP}?`,[n1('Quel'),n1('instrument')])],
      ['<span class="deux">l\'équerre</span>','<span class="deux">le compas</span>','<span class="deux">la règle seule</span>'],
      [phraseE("L'équerre",[p1("L'équerre")]),phraseE('a un angle droit',[p1('a',2),p1('un'),p1('angle'),p1('droit')])]),
    question('05-question','05b-reponse','C',[phraseE(`Un carré de 5${NBSP}cm.`,[n2('un'),n2('carré'),n2('de'),n2('cinq')]),phraseE(`Combien sur chacune${NBSP}?`,[n2('Combien'),n2('sur'),n2('chacune')])],
      ['<span class="deux">10 cm</span>','<span class="deux">2,5 cm</span>','<span class="deux">5 cm</span>'],
      [phraseE('tous les côtés égaux :',[p2('tous'),p2('les'),p2('côtés'),p2('égaux')]),phraseE(`5${NBSP}cm partout`,[p2('cinq'),p2('partout')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Comment<br>le construire&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La scène de la chanteuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
