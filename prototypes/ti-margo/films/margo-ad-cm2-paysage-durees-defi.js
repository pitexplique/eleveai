/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 112 : « Le direct de la présentatrice », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-durees-defi-paysage.json.
   Sonia, présentatrice : méthode (je note, je fais une frise, je calcule et je vérifie) ; à rebours : 23 h 00 − 2 h 30 = 20 h 30 ; − 45 min = 19 h 45.
   Q1 23 h 15 + 3 h 50 → A 3 h 05 du matin (passage de minuit) ; Q2 16 h 30 − (1 h 15 + 50 min) → C 14 h 25.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD112P). Frises à l'échelle.
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD112P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD112P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD112P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD112P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD112P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD112P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD112P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD112P(c,txt,0,0,taille,'','',false); texteAD112P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD112P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD112P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD112P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD112P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD112P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD112P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD112P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD112P(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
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
function friseAD112P(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD112P(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* LA CAMÉRA DE PLATEAU sur pied, en (x, y) = bas du pied */
function cameraAD112P(c,x,y,s){ c.strokeStyle='#495057'; c.lineWidth=s*.05; c.beginPath(); c.moveTo(x,y-s*.9); c.lineTo(x-s*.4,y); c.moveTo(x,y-s*.9); c.lineTo(x+s*.4,y); c.moveTo(x,y-s*.9); c.lineTo(x,y); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(x-s*.45,y-s*1.25,s*.7,s*.38); c.fillStyle='#212529'; c.fillRect(x-s*.75,y-s*1.18,s*.32,s*.24); c.fillStyle='#e03131'; c.beginPath(); c.arc(x+s*.15,y-s*1.17,s*.04,0,7); c.fill(); }

FILMS['durees-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":12.575,"01-methode":7.73,"02-frise":11.915,"03-a-rebours":11.335,"04-question":20.6,"04b-reponse":16.66,"05-question":23.86,"05b-reponse":18.395,"06-appris":9.515,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-methode":1.2,"02-frise":1.2,"03-a-rebours":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['durees-defi'];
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
  const m0=M('00-accroche'), m1=M('01-methode'), m2=M('02-frise'), m3=M('03-a-rebours'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Sonia')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD112P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAD112P(c,T,mA('frise'),`je fais une frise`,-60,200,56,CR,1180);
      ligneAD112P(c,T,mA('remonte'),`pour un début : je remonte le temps`,-60,340,54,CR,1180);
      ligneAD112P(c,T,mA('attention'),`attention à minuit${NBSP}!`,-60,480,58,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, X=mn=>-90+mn*4.4, Y=300; /* question 2 : 16 h 30 − (1 h 15 + 50 min), de 14 h 25 à 16 h 30 */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ et(n2('trente'),`tournage : 16 h 30`,200,90,44,BLEU,{maxW:600}); et(n2('décor'),`décor : 1 h 15`,200,200,42,ORANGE,{maxW:600}); et(n2('maquillage'),`maquillage : 50 min`,200,300,42,VERT,{maxW:600});
        et(n2('commencer'),`début : ?`,200,600,48,ROSE,{lueur:1,maxW:600}); }
      else { const ta=p2('quinze'), tb=p2('cinquante');
        bandeAD112P(c,X(125),X(50),Y,ORANGE,pr(T,ta,.8)); bandeAD112P(c,X(50),X(0),Y,VERT,pr(T,tb,.8)); friseAD112P(c,X(0),X(125),Y,[X(0),X(50),X(125)]);
        et(ta,'décor',X(87),Y-58,32,ORANGE); et(tb,'maquillage',X(25)+10,Y-58,32,VERT); et(r2+.1,'16 h 30',X(125)-40,Y+60,32,'#343a40'); if(T>=p2('vingt-cinq')) et(p2('vingt-cinq'),'14 h 25',X(0)+50,Y+60,32,'#343a40');
        et(p2('cinq'),`1 h 15 + 50 min = 2 h 05`,200,90,40,'#343a40',{fond:'#fff',maxW:600});
        if(T>=p2('trente',2)) et(p2('trente',2),`16 h 30 − 2 h = 14 h 30`,200,440,34,BLEU,{maxW:600}); if(T>=p2('vingt-cinq')) et(p2('vingt-cinq'),`14 h 30 − 5 min = 14 h 25`,200,515,36,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p2('oublie')) et(p2('oublie'),`A : oublie le maquillage`,200,600,30,ROUGE,{maxW:600}); if(T>=p2('ajoute')) et(p2('ajoute'),`B : ajoute au lieu de remonter`,200,665,30,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1, X=mn=>-90+mn*2.4, Y=330; /* question 1 : 23 h 15 + 3 h 50, passage de minuit */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ et(n1('quinze'),`début : 23 h 15`,200,100,46,BLEU,{maxW:600}); et(n1('cinquante'),`durée : 3 h 50`,200,210,46,VERT,{maxW:600}); et(n1('finit-il'),`fin : ?`,200,560,50,ROSE,{lueur:1,maxW:600}); }
      else { const ta=p1('Quarante-cinq'), tb=p1('reste');
        c.fillStyle='rgba(27,42,74,.12)'; c.fillRect(X(45),Y-40,X(230)-X(45),80);
        bandeAD112P(c,X(0),X(45),Y,ORANGE,pr(T,ta,.6)); bandeAD112P(c,X(45),X(230),Y,VERT,pr(T,tb,1)); friseAD112P(c,X(0),X(230),Y,[X(0),X(45),X(105),X(165),X(225),X(230)]);
        et(r1+.1,'23 h 15',X(0)+50,Y+60,30,'#343a40'); et(p1('minuit'),'minuit',X(45),Y-60,32,'#343a40'); if(T>=p1('cinq',2)) et(p1('cinq',2),'3 h 05',X(230)-40,Y+60,30,'#343a40');
        et(p1('minutes'),'45 min',X(22)+10,Y+130,34,ORANGE); if(T>=p1('cinq')) et(p1('cinq'),'reste 3 h 05',X(140),Y+130,34,VERT);
        if(T>=p1('matin')) et(p1('matin'),`fin : 3 h 05 du matin`,200,90,44,ROSE,{lueur:1,fond:'#fff',maxW:600});
        if(T>=p1('oublie')) et(p1('oublie'),`B : après minuit, on repart de 0`,200,570,30,ROUGE,{maxW:600}); if(T>=p1('oublie',2)) et(p1('oublie',2),`C : 65 min = 1 h 05`,200,645,30,ROUGE,{maxW:600}); }
    } else if(T>=l2){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* la frise de la soirée : de 19 h 45 à 23 h 00, 5 px par minute */
      const X=mn=>20+mn*5, Y=380, t23=m2('vingt-trois'), tE=m2('trente'), tR=m2('quarante-cinq');
      if(T>=tE) bandeAD112P(c,X(195),X(45),Y,BLEU,pr(T,tE,.9)); if(T>=tR) bandeAD112P(c,X(45),X(0),Y,ORANGE,pr(T,tR,.6)); friseAD112P(c,X(0),X(195),Y,[X(0),X(45),X(195)]);
      et(t23,'grande soirée',X(195)-60,Y-140,38,ROSE,{maxW:300}); et(t23,'23 h 00',X(195)-40,Y+64,38,'#343a40');
      if(T>=tE) et(tE,'1re émission : 2 h 30',X(120),Y-64,38,BLEU,{maxW:600}); if(T>=tR) et(tR,['répétition :','45 min'],X(22)+40,Y-90,34,ORANGE,{maxW:300});
      if(T<l3) et(m2('Avant'),`← avant`,530,100,46,'#343a40',{maxW:1100});
      else { et(m3('remonte'),`je remonte le temps ←`,530,100,46,'#343a40',{maxW:1100});
        if(T>=m3('trente',2)){ et(m3('trente',2),'20 h 30',X(45)+10,Y+64,38,'#343a40'); et(m3('trente',2),`23 h 00 − 2 h 30 = 20 h 30`,530,540,46,BLEU,{maxW:1100}); }
        if(T>=m3('quarante-cinq',2)){ et(m3('quarante-cinq',2),'19 h 45',X(0)+30,Y+130,38,'#343a40'); et(m3('quarante-cinq',2),`20 h 30 − 45 min = 19 h 45`,530,640,50,ROSE,{lueur:1,maxW:1100}); } }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* la méthode du défi */
      et(m1('défi'),'défi de durées',530,80,50,'#343a40',{maxW:1100});
      et(m1('note'),`1. je note ce que je sais`,530,230,54,BLEU,{maxW:1100}); et(m1('frise'),`2. je fais une frise`,530,380,54,VERT,{maxW:1100}); et(m1('calcule'),`3. je calcule, je vérifie`,530,530,54,ROSE,{maxW:1100});
    } else { /* l'accroche : le plateau de télévision */
      c.fillStyle='#1b2a4a'; c.fillRect(-120,0,1300,720); for(const x of [100,500,900]){ c.fillStyle='rgba(255,243,191,.18)'; c.beginPath(); c.moveTo(x,0); c.lineTo(x-160,560); c.lineTo(x+160,560); c.fill(); c.fillStyle='#ced4da'; c.beginPath(); c.arc(x,10,22,0,7); c.fill(); }
      c.fillStyle='#364fc7'; c.fillRect(-120,560,1300,160); cameraAD112P(c,640,560,300);
      persoAD112P(c,200,720,.95,{peau:'#8d5524',cheveux:'#212529',coupe:'long',haut:'#c2255c',bas:'#212529',mains:[[110,-270],[150,-260]]});
      c.fillStyle='#fff'; c.fillRect(300,440,70,90); c.fillRect(312,430,70,90);
      et(m0('Sonia'),'Sonia',200,60,52,BLEU); et(m0('présentatrice'),'présentatrice',880,60,46,VERT,{maxW:600}); et(m0('direct'),'EN DIRECT',880,200,44,ROUGE,{fond:'#fff'});
      et(m0("l'envers"),`à l'envers, depuis la fin`,880,640,42,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE(`L'émission commence à 23${NBSP}h${NBSP}15`,[n1("l'émission"),n1('commence'),n1('à'),n1('quinze')]),phraseE(`et dure 3${NBSP}h${NBSP}50.`,[n1('et'),n1('dure'),n1('cinquante')]),phraseE(`À quelle heure finit‑il${NBSP}?`,[n1('à',2),n1('quelle'),n1('heure'),n1('finit-il')])],
      [`3${NBSP}h${NBSP}05 du matin`,`27${NBSP}h${NBSP}05`,`2${NBSP}h${NBSP}05 du matin`],
      [phraseE(`45${NBSP}min jusqu'à minuit,`,[p1('minutes'),p1("jusqu'à"),p1('minuit')]),phraseE(`reste 3${NBSP}h${NBSP}05 :`,[p1('reste'),p1('cinq'),p1('cinq')]),phraseE(`3${NBSP}h${NBSP}05 du matin.`,[p1('cinq',2),p1('du'),p1('matin')])]),
    question('05-question','05b-reponse','C',[phraseE(`Le tournage commence à 16${NBSP}h${NBSP}30.`,[n2('Le'),n2('tournage'),n2('commence'),n2('à'),n2('trente')]),
       phraseE(`Avant : 1${NBSP}h${NBSP}15 de décor, 50${NBSP}min de maquillage.`,[n2('Avant'),n2('Avant'),n2('quinze'),n2('pour'),n2('décor'),n2('minutes'),n2('pour',2),n2('maquillage')]),
       phraseE(`À quelle heure l'équipe doit‑elle commencer${NBSP}?`,[n2('à',2),n2('quelle'),n2('heure',2),n2("l'équipe"),n2('doit-elle'),n2('commencer')])],
      [`15${NBSP}h${NBSP}15`,`18${NBSP}h${NBSP}35`,`14${NBSP}h${NBSP}25`],
      [phraseE(`1${NBSP}h${NBSP}15 + 50${NBSP}min = 2${NBSP}h${NBSP}05,`,[p2('quinze'),p2('plus'),p2('minutes'),p2('cinq'),p2('cinq')]),phraseE(`16${NBSP}h${NBSP}30 − 2${NBSP}h = 14${NBSP}h${NBSP}30,`,[p2('trente'),p2('moins'),p2('heures',3),p2('quatorze'),p2('trente',2)]),
       phraseE(`− 5${NBSP}min = 14${NBSP}h${NBSP}25`,[p2('moins',2),p2('minutes',2),p2('quatorze',2),p2('vingt-cinq')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Défi<br>de durées&nbsp;!');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le direct de la présentatrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
