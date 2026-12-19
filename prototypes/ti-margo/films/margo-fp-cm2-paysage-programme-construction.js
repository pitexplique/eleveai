/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 93 : « La cabane du constructeur », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-programme-construction-paysage.json.
   Jules écrit un programme : [EF] 6 cm ; perpendiculaire en E ; G à 4 cm de E ; [FG] → triangle rectangle en E.
   Q1 « Trace la … à [EF] qui passe par F » → C perpendiculaire ; Q2 cercle de centre O, rayon 3 cm → A pique en O, écarte de 3 cm.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP93P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP93P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP93P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP93P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP93P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP93P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP93P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP93P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP93P(c,txt,0,0,taille,'','',false); texteFP93P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP93P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP93P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP93P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP93P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP93P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP93P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP93P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function segFP93P(c,p,q,coul='#212529',lw=6,k=1){ if(k<=0) return; c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k); c.stroke(); }
function nomFP93P(c,s,x,y,coul='#212529',t=40){ c.font=`italic 800 ${t}px Cambria, Georgia, serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='#fff'; c.strokeText(s,x,y); c.fillStyle=coul; c.fillText(s,x,y); }
function pointFP93P(c,p,coul='#212529'){ c.fillStyle=coul; c.beginPath(); c.arc(...p,9,0,7); c.fill(); }
/* LE COMPAS : pointe en p, mine en m, charnière au-dessus */
function compasFP93P(c,p,m){ const h=[(p[0]+m[0])/2,Math.min(p[1],m[1])-170]; segFP93P(c,h,p,'#495057',12); segFP93P(c,h,m,'#495057',12); c.fillStyle='#868e96'; c.beginPath(); c.arc(...h,15,0,7); c.fill();
  c.fillStyle='#fab005'; c.beginPath(); c.moveTo(m[0]-7,m[1]-26); c.lineTo(m[0]+7,m[1]-26); c.lineTo(...m); c.fill(); }

FILMS['programme-construction']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.7,"01-etape-1":9.165,"02-etapes-2-3":10.19,"03-etape-4":10.725,"04-question":15.905,"04b-reponse":10.895,"05-question":24.49,"05b-reponse":10.775,"06-appris":9.725,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-etape-1":1.2,"02-etapes-2-3":1.2,"03-etape-4":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['programme-construction'];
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
  const m0=M('00-accroche'), m1=M('01-etape-1'), m2=M('02-etapes-2-3'), m3=M('03-etape-4'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Jules')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const U=40, E=[760,560], F=[E[0]+6*U,560], Gp=[760,560-4*U], kt=(T,t,d=1)=>lisse(entreE(T,t,t+d));
  const E1=[20,520], F1=[380,520], O2=[200,370], R2=150;
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP93P(c,T,t,txt,x,y,taille,coul,o);
    const carte=(t,txt,y,o={})=>et(t,txt,250,y,28,'#212529',{maxW:560,fond:'#fff',...o});
    if(T>=ap){ /* ce que tu as appris */
      ligneFP93P(c,T,mA('étapes'),'des étapes, dans l\'ordre',-60,200,58,CRAIE.jaune,1180);
      ligneFP93P(c,T,mA('mots'),'avec les mots justes :',-60,340,56,CRAIE.jaune,1180);
      ligneFP93P(c,T,mA('segment'),'segment, perpendiculaire, parallèle,',-60,460,48,CR,1180);
      ligneFP93P(c,T,mA('centre'),'centre, rayon',-60,560,48,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le cercle au compas */
      c.fillStyle='#f8f9fa'; c.fillRect(-120,0,640,720);
      c.strokeStyle=rep&&T>=p2('compas')?'#1c7ed6':'rgba(28,126,214,.35)'; c.lineWidth=rep&&T>=p2('compas')?6:4; if(!(rep&&T>=p2('compas'))) c.setLineDash([12,10]); c.beginPath(); c.arc(...O2,R2,0,rep&&T>=p2('compas')?2*Math.PI*kt(T,p2('compas'),1.2)+.001:7); c.stroke(); c.setLineDash([]);
      pointFP93P(c,O2); nomFP93P(c,'O',O2[0]-30,O2[1]+26);
      if(T>=n2('rayon')){ segFP93P(c,O2,[O2[0]+R2,O2[1]],'#e64980',5); et(n2('trois'),'3 cm',O2[0]+R2/2,O2[1]+40,32,ROSE); }
      if(!rep) et(n2('Quelle'),`quelle étape est juste${NBSP}?`,200,70,40,ROSE,{lueur:1,maxW:560});
      else { if(T>=p2('pointe')) compasFP93P(c,O2,[O2[0]+R2,O2[1]]);
        et(p2('rayon'),'pointe en O, écart = rayon',200,70,38,VERT,{lueur:T<p2('B')?1:0,maxW:560});
        et(p2('diamètre'),'✗ B : 6 cm, c\'est le diamètre',200,612,32,ROUGE,{maxW:600}); et(p2('oublie'),'✗ C : il oublie le centre',200,668,32,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : le mot qui manque */
      c.fillStyle='#f8f9fa'; c.fillRect(-120,0,640,720);
      const mot=rep&&T>=p1('Perpendiculaire'); et(n1('Quel'),[mot?'Trace la perpendiculaire':'Trace la ……… ','à [EF] qui passe par F.'],200,210,32,'#212529',{maxW:580,fond:mot?'#d3f9d8':'#fff'});
      segFP93P(c,E1,F1); pointFP93P(c,E1); pointFP93P(c,F1); nomFP93P(c,'E',E1[0]-6,E1[1]+36); nomFP93P(c,'F',F1[0]+6,F1[1]+36);
      if(rep&&T>=p1('angle')){ segFP93P(c,[F1[0],F1[1]+30],[F1[0],330],'#1c7ed6',5); c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.strokeRect(F1[0]-28,F1[1]-28,28,28); }
      else { c.strokeStyle=`rgba(230,73,128,${.5+.5*Math.sin(T*6)})`; c.lineWidth=4; c.setLineDash([6,5]); c.strokeRect(F1[0]-28,F1[1]-28,28,28); c.setLineDash([]); }
      if(!rep) et(n1('Quel'),`quel mot manque${NBSP}?`,200,70,44,ROSE,{lueur:1,maxW:560});
      else { et(p1('droit'),'perpendiculaire = à angle droit',200,70,36,VERT,{maxW:580});
        et(p1('parallèle'),'✗ A : une parallèle ne couperait pas [EF]',200,612,30,ROUGE,{maxW:620}); et(p1('droite'),'✗ B : « droite » ne dit pas comment',200,668,30,ROUGE,{maxW:620}); }
    } else if(T>=l1){ /* le programme, étape par étape */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); c.fillStyle='#f8f9fa'; c.fillRect(610,110,560,560);
      et(m1('étapes'),'des étapes, dans l\'ordre',250,60,40,BLEU,{maxW:560});
      carte(m1('Étape'),['1. Trace un segment [EF]','de 6 cm.'],160); carte(m2('Étape'),['2. Trace la perpendiculaire','à [EF] qui passe par E.'],290);
      carte(m2('Étape',2),['3. Place G sur cette droite,','à 4 cm de E.'],420); carte(m3('Étape'),'4. Trace le segment [FG].',535);
      segFP93P(c,E,F,'#212529',6,T>=m1('trace')?kt(T,m1('trace'),1.2):0); if(T>=m1('E')){ pointFP93P(c,E); nomFP93P(c,'E',E[0]-30,E[1]+30); } if(T>=m1('F')){ pointFP93P(c,F); nomFP93P(c,'F',F[0]+26,F[1]+30); }
      if(T>=m1('six')) et(m1('six'),'6 cm',(E[0]+F[0])/2,E[1]+52,32,ROSE);
      if(T>=m2('perpendiculaire')){ segFP93P(c,[E[0],E[1]+40],[E[0],E[1]-400],'#1c7ed6',4,kt(T,m2('perpendiculaire'),1)); if(T>=m2('E',2)){ c.strokeStyle='#1c7ed6'; c.lineWidth=4; c.strokeRect(E[0],E[1]-28,28,28); } }
      if(T>=m2('G')){ pointFP93P(c,Gp,'#e03131'); nomFP93P(c,'G',Gp[0]-34,Gp[1]); } if(T>=m2('quatre')) et(m2('quatre'),'4 cm',E[0]-58,(E[1]+Gp[1])/2,30,ROSE);
      if(T>=m3('segment')){ segFP93P(c,F,Gp,'#212529',6,kt(T,m3('segment'),1)); }
      if(T>=m3('triangle')){ c.fillStyle=`rgba(255,212,59,${.35*kt(T,m3('triangle'),.6)})`; c.beginPath(); c.moveTo(...E); c.lineTo(...F); c.lineTo(...Gp); c.closePath(); c.fill(); }
      et(m3('rectangle'),'triangle rectangle en E',900,210,36,VERT,{maxW:440});
    } else { /* l'accroche : la cabane dans l'arbre */
      c.fillStyle='#d3f9d8'; c.fillRect(-120,0,1300,720); c.fillStyle='#8ce99a'; c.fillRect(-120,600,1300,120);
      c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(760,170,260,0,7); c.fill(); c.fillStyle='#8a5a2b'; c.fillRect(720,200,80,420);
      c.fillStyle='#a0642c'; c.fillRect(620,220,280,150); c.fillStyle='#c92a2a'; c.beginPath(); c.moveTo(600,225); c.lineTo(760,120); c.lineTo(920,225); c.closePath(); c.fill(); c.fillStyle='#ffe066'; c.fillRect(700,260,60,60);
      persoFP93P(c,150,720,.95,{peau:'#e0ac69',cheveux:'#3b2314',haut:'#e8590c',bas:'#1c3f7a',mains:[[-40,-260],[110,-300]]});
      c.fillStyle='#5c3a1e'; c.fillRect(150-62,720-.95*262,124,22); c.fillStyle='#e9c46a'; c.save(); c.translate(260,720-.95*310); c.rotate(-.3); c.fillRect(-10,-60,150,44); c.fillStyle='#212529'; c.fillRect(10,-48,90,4); c.fillRect(10,-36,110,4); c.fillRect(10,-24,70,4); c.restore();
      et(m0('Jules'),'Jules',150,50,52,BLEU); et(m0('cabanes'),'des cabanes',480,50,48,VERT); et(m0('programme'),'un programme de construction',640,660,46,ORANGE,{lueur:1,maxW:900});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('Un angle droit en F.',[n1('un'),n1('angle'),n1('droit'),n1('au'),n1('F')]),phraseE(`Quel mot manque${NBSP}?`,[n1('Quel'),n1('mot'),n1('manque')])],
      ['<span class="deux">parallèle</span>','<span class="deux">droite</span>','<span class="deux">perpendiculaire</span>'],
      [phraseE('perpendiculaire :',[p1('Perpendiculaire'),p1('Perpendiculaire')+.1]),phraseE('à angle droit',[p1('à'),p1('angle'),p1('droit')])]),
    question('05-question','05b-reponse','A',[phraseE(`Quelle étape est juste${NBSP}?`,[n2('Quelle'),n2('étape'),n2('est'),n2('juste')]),phraseE('Cercle de centre O,',[n2('cercle'),n2('de'),n2('centre'),n2('O')]),phraseE('rayon 3 cm.',[n2('rayon'),n2('trois'),n2('centimètres')])],
      ['<span class="deux">pique en O,<br>écarte de 3 cm</span>','<span class="deux">pique en O,<br>écarte de 6 cm</span>','<span class="deux">écarte de 3 cm,<br>pique n\'importe où</span>'],
      [phraseE('pointe au centre,',[p2('pointe'),p2('au'),p2('centre')]),phraseE('écart = rayon',[p2("l'écart"),p2("c'est"),p2('rayon')])])
  ];
  miniPaysageE(outils,fin('03-etape-4')-.3,'Le bon<br>programme&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La cabane du constructeur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
