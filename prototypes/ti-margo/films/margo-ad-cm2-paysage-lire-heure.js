/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 107 : « Le studio de l'animateur radio », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-lire-heure-paysage.json.
   Kylian, animateur radio : petite aiguille = heures, grande = minutes ; 2 h 45 = 14 h 45 ; heure ≠ durée (14 h → 15 h 30 : 1 h 30).
   Q1 petite juste après 5, grande sur 4, fin d'après-midi → B 17 h 20 ; Q2 bulletin 7 h 55 → 8 h 05 → C 10 min.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD107P). Horloges JUSTES (la petite avance avec les minutes), frises à l'échelle.
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD107P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD107P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD107P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD107P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD107P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD107P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD107P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD107P(c,txt,0,0,taille,'','',false); texteAD107P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD107P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD107P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD107P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD107P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD107P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD107P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD107P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];

/* UNE HORLOGE À AIGUILLES, centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes ; lp / lg = lueur de la petite / la grande */
function horlogeAD107P(c,x,y,r,h,m,{lp=0,lg=0,cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
  c.fillStyle=cadre; c.beginPath(); c.arc(0,0,r*1.08,0,7); c.fill(); c.fillStyle=fond; c.beginPath(); c.arc(0,0,r,0,7); c.fill();
  for(let i=0;i<60;i++){ const a=i/60*2*Math.PI, l=i%5?r*.05:r*.11; c.strokeStyle='#495057'; c.lineWidth=i%5?r*.012:r*.03; c.beginPath(); c.moveTo(Math.sin(a)*(r*.95-l),-Math.cos(a)*(r*.95-l)); c.lineTo(Math.sin(a)*r*.95,-Math.cos(a)*r*.95); c.stroke(); }
  c.fillStyle='#212529'; c.font=`800 ${Math.round(r*.17)}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let n=1;n<=12;n++){ const a=n/12*2*Math.PI; c.fillText(String(n),Math.sin(a)*r*.74,-Math.cos(a)*r*.74+r*.01); } /* corr-3b (20/12) : chiffres plus près du bord, aiguilles plus courtes : la grande ne passe plus sur les chiffres */
  const ap=((h%12)+m/60)/12*2*Math.PI, ag=m/60*2*Math.PI;
  const aiguille=(a,L,lw,coul,lu)=>{ if(lu>0){ c.save(); c.globalAlpha=.6*Math.min(1,lu); c.strokeStyle='#ffd43b'; c.lineWidth=lw*3.2; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); c.restore(); }
    c.strokeStyle=coul; c.lineWidth=lw; c.beginPath(); c.moveTo(-Math.sin(a)*r*.1,Math.cos(a)*r*.1); c.lineTo(Math.sin(a)*L,-Math.cos(a)*L); c.stroke(); };
  aiguille(ap,r*.4,r*.075,'#1c7ed6',lp); aiguille(ag,r*.6,r*.045,'#e8590c',lg);
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,0,r*.065,0,7); c.fill(); c.restore(); }
/* UNE FRISE DU TEMPS : de x0 à x1 sur y ; un segment coloré de a à b (en px), tracé jusqu'à la fraction k */
function friseAD107P(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD107P(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }
/* LE MICRO DU STUDIO, posé sur la table en (x, y) */
function microAD107P(c,x,y){ c.strokeStyle='#495057'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-90); c.lineTo(x-40,y-150); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.ellipse(x-48,y-170,26,40,-.5,0,7); c.fill(); c.fillStyle='#868e96'; c.fillRect(x-30,y-6,60,10); }

FILMS['lire-heure']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.275,"01-aiguilles":10.605,"02-lire":16.35,"03-duree":11.04,"04-question":20.63,"04b-reponse":16.815,"05-question":19.39,"05b-reponse":14.925,"06-appris":8.965,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-aiguilles":1.2,"02-lire":1.2,"03-duree":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['lire-heure'];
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
  const m0=M('00-accroche'), m1=M('01-aiguilles'), m2=M('02-lire'), m3=M('03-duree'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Kylian')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD107P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAD107P(c,T,mA('petite'),`petite aiguille : les heures`,-60,190,52,CR,1180);
      ligneAD107P(c,T,mA('grande'),`grande aiguille : les minutes`,-60,310,52,CR,1180);
      ligneAD107P(c,T,mA('cinq'),`de 5 en 5`,-60,420,52,CR,1180);
      ligneAD107P(c,T,mA('durée'),`durée : du début à la fin`,-60,540,56,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, X=mn=>-60+(mn-55)*52, Y=390; /* question 2 : le bulletin météo, frise de 7 h 55 à 8 h 05 */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(110,330,70,0,7); c.fill(); c.fillStyle='#fff'; for(const [x,y,rr] of [[180,370,50],[240,360,60],[300,380,46]]){ c.beginPath(); c.arc(x,y,rr,0,7); c.fill(); }
        et(n2('météo'),'le bulletin météo',200,80,38,BLEU,{maxW:600}); et(n2('cinquante-cinq'),`début : 7 h 55`,200,510,42,ORANGE,{maxW:600}); et(n2('cinq'),`fin : 8 h 05`,200,585,42,VERT,{maxW:600});
        et(n2('Combien'),`combien de temps${NBSP}?`,200,670,36,ROSE,{lueur:1,maxW:600}); }
      else { const th=p2('huit'), t5=p2('cinq'), te=p2('encore'), t5b=p2('cinq',2);
        friseAD107P(c,X(55),X(65),Y,[X(55),X(60),X(65)]); bandeAD107P(c,X(55),X(60),Y,ORANGE,pr(T,th,t5-th)); bandeAD107P(c,X(60),X(65),Y,VERT,pr(T,te,t5b-te));
        et(p2('cinquante-cinq'),'7 h 55',X(55)+60,Y+64,38,'#343a40'); et(th,'8 h 00',X(60),Y+64,38,'#343a40'); et(p2('huit',2),'8 h 05',X(65)-60,Y+64,38,'#343a40');
        et(t5,'5 min',(X(55)+X(60))/2,Y-64,42,ORANGE); et(t5b,'5 min',(X(60)+X(65))/2,Y-64,42,VERT);
        if(T>=p2('dix')) et(p2('dix'),`10 min en tout`,200,80,44,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p2('soustrait')) et(p2('soustrait'),[`A et B ont`,`soustrait`,`les nombres`],200,590,34,ROUGE,{maxW:560}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : l'horloge à 17 h 20 */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      const lp=(!rep&&T>=n1('petite')&&T<n1('grande'))||(rep&&T>=p1('petite')&&T<p1('lit'))?1:0, lg=(!rep&&T>=n1('grande')&&T<n1('Quelle'))||(rep&&T>=p1('grande')&&T<p1('petite'))?1:0;
      horlogeAD107P(c,110,370,165,5,20,{lp,lg}); /* corr-3 (20/12) : horloge et étiquettes de droite écartées (≥ 25 px) ; corr-3b : à ≥ 30 px du bord gauche */
      if(!rep){ et(n1("l'après-midi"),`fin de l'après-midi`,200,70,36,VERT,{maxW:600}); et(n1('Quelle'),`quelle heure${NBSP}?`,200,665,38,ROSE,{lueur:1,maxW:600}); }
      else { et(p1('vingt'),'4 × 5 = 20 min',360,164,34,ORANGE,{maxW:270}); et(p1('heures'),'5 h 20',410,270,38,BLEU,{maxW:190}); /* relecture 4 (20/12) : « 4 × 5 = 20 min » sur une ligne, au-dessus de l'horloge */
        if(T>=p1('dix-sept')) et(p1('dix-sept'),`17 h 20`,200,70,44,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p1('lit')) et(p1('lit'),['A : le 4','n\'est pas','4 min'],410,400,34,ROUGE,{maxW:190}); /* relecture 4 : lignes courtes, plus de texte rétréci */
        if(T>=p1('inverse')) et(p1('inverse'),['C : les','aiguilles','inversées'],410,565,34,ROUGE,{maxW:190}); }
    } else if(T>=l3){ /* heure ou durée : frise de 14 h à 16 h, à l'échelle (480 px par heure) */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); const X=mn=>30+mn*8, Y=450, tq=m3('quatorze'), tf=m3('trente');
      et(m3('heure'),`une heure : quand ça arrive`,530,80,42,BLEU,{maxW:1150}); et(m3('durée'),`une durée : combien de temps ça dure`,530,165,42,VERT,{maxW:1150});
      friseAD107P(c,X(0),X(120),Y,[X(0),X(30),X(60),X(90),X(120)]); bandeAD107P(c,X(0),X(90),Y,ROSE,pr(T,tq,tf-tq));
      if(T>=tq){ horlogeAD107P(c,X(0),310,90,2,0); et(tq,'14 h',X(0)+20,Y+60,44,'#343a40'); }
      if(T>=m3('quinze')){ horlogeAD107P(c,X(90),310,90,3,30); et(m3('quinze'),'15 h 30',X(90),Y+60,44,'#343a40'); }
      if(T>=m3('heure',2)) et(m3('heure',2),`durée : 1 h 30`,530,620,50,ROSE,{lueur:1,maxW:900});
    } else if(T>=l2){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* lire 2 h 45 */
      const lp=T>=m2('petite')&&T<m2('grande')?1:0, lg=T>=m2('grande')&&T<m2('quarante-cinq',2)?1:0; horlogeAD107P(c,260,370,260,2,45,{lp,lg});
      et(m2('deux'),`petite : entre 2 et 3`,880,110,40,BLEU,{maxW:480}); et(m2('neuf'),`grande : sur le 9`,880,210,40,ORANGE,{maxW:480});
      et(m2('quarante-cinq'),`9 × 5 = 45 min`,880,310,42,ORANGE,{maxW:480}); et(m2('quarante-cinq',2),`2 h 45`,880,430,58,VERT,{maxW:480});
      if(T>=m2('quatorze')) et(m2('quatorze'),[`l'après-midi :`,`14 h 45`],880,580,46,ROSE,{lueur:1,maxW:480});
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* les deux aiguilles ; la grande fait un tour : 3 h → 4 h */
      const tt=m1('tour'), k=pr(T,tt,2.6), lp=T>=m1('petite')&&T<m1('grande')?1:0, lg=(T>=m1('grande')&&T<m1('Quand'))||(T>=tt&&T<tt+2.8)?1:0;
      horlogeAD107P(c,260,370,260,3,k*60,{lp,lg});
      et(m1('petite'),['petite aiguille :','les heures'],880,150,44,BLEU,{maxW:480}); et(m1('grande'),['grande aiguille :','les minutes'],880,330,44,ORANGE,{maxW:480});
      if(T>=m1('soixante')) et(m1('soixante'),`1 tour = 60 min`,880,530,50,ROSE,{lueur:1,maxW:480});
    } else { /* l'accroche : le studio de radio */
      c.fillStyle='#e7f5ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#d0bfff'; for(let k=0;k<6;k++) c.fillRect(-120+k*230,0,110,500);
      horlogeAD107P(c,870,300,150,9,0);
      persoAD107P(c,200,720,.95,{peau:'#8d5524',cheveux:'#1b1b1b',coupe:'court',haut:'#1c7ed6',bas:'#343a40',mains:[[120,-250],[150,-240]]});
      c.fillStyle='#495057'; c.fillRect(-120,520,1300,40); c.fillStyle='#343a40'; c.fillRect(-120,560,1300,160); microAD107P(c,400,520);
      c.fillStyle='#e03131'; c.beginPath(); c.arc(560,470,20,0,7); c.fill(); et(m0('radio'),'ON AIR',654,470,30,ROUGE,{fond:'#fff'}); /* 19/12 : décollé du voyant rouge */
      et(m0('Kylian'),'Kylian',200,50,52,BLEU); et(m0('animateur'),'animateur radio',870,50,46,VERT,{maxW:600}); et(m0('exacte'),`l'heure exacte`,870,622,48,ORANGE,{lueur:1,maxW:600}); /* 19/12 : sur le bureau sombre, loin de « ON AIR » */
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`C'est la fin de l'après‑midi.`,[n1("C'est"),n1('la'),n1('fin'),n1('de'),n1("l'après-midi")]),phraseE(`Quelle heure est-il${NBSP}?`,[n1('Quelle'),n1('heure'),n1('est-il')])],
      [`17${NBSP}h${NBSP}04`,`17${NBSP}h${NBSP}20`,`4${NBSP}h${NBSP}25`],
      [phraseE('Grande sur 4 :',[p1('grande'),p1('sur'),p1('quatre'),p1('quatre')]),phraseE(`4 × 5 = 20${NBSP}min.`,[p1('quatre',2),p1('fois'),p1('cinq'),p1('vingt'),p1('vingt')]),
       phraseE(`Petite après 5 : 17${NBSP}h${NBSP}20`,[p1('petite'),p1('après'),p1('cinq',2),p1('cinq',2),p1('heures',2)])]),
    question('05-question','05b-reponse','C',[phraseE(`Le bulletin météo : 7${NBSP}h${NBSP}55 → 8${NBSP}h${NBSP}05.`,[n2('Le'),n2('bulletin'),n2('météo'),n2('météo'),n2('cinquante-cinq'),n2('finit'),n2('cinq')]),phraseE(`Combien de temps dure-t-il${NBSP}?`,[n2('Combien'),n2('de'),n2('temps'),n2('dure-t-il')])],
      [`50${NBSP}min`,`1${NBSP}h${NBSP}50`,`10${NBSP}min`],
      [phraseE(`7${NBSP}h${NBSP}55 → 8${NBSP}h${NBSP}00 : 5${NBSP}min`,[p2('cinquante-cinq'),p2('à'),p2('heures',2),p2('cinq'),p2('minutes')]),
       phraseE(`+ 5${NBSP}min jusqu'à 8${NBSP}h${NBSP}05`,[p2('encore'),p2('minutes',2),p2("jusqu'à"),p2('cinq',3)]),
       phraseE(`= 10${NBSP}min en tout`,[p2('dix'),p2('minutes',3),p2('en'),p2('tout')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Quelle<br>heure&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le studio de l'animateur radio",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
