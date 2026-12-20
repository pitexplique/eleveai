/* ============================================================
   Série Ti Margo, durées et algorithmique CM2 (lot 12 de la fin du CM2) — PAYSAGE 111 : « Le spectacle de l'acteur », 19/12/2026 (mère n° 20).
   Voix (« go » du 19/12) : manim/voix/margo-ad-cm2-probleme-durees-paysage.json.
   Gabriel, acteur : début 20 h 30 ; 50 + 15 + 40 = 105 min = 1 h 45 (barre à l'échelle) ; fin 22 h 15.
   Q1 arriver 1 h 30 avant 20 h 30 → C 19 h 00 (frise à rebours) ; Q2 22 h 40 + 35 min → B 23 h 15.
   Ceinture blanche. Dessins propres à l'épisode (suffixe AD111P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAD111P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAD111P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAD111P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAD111P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAD111P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAD111P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneAD111P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteAD111P(c,txt,0,0,taille,'','',false); texteAD111P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAD111P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoAD111P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyAD111P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeAD111P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreAD111P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsAD111P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrAD111P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE HORLOGE À AIGUILLES (commun lot 12), centre (x, y), rayon r, heure h:m ; la petite avance avec les minutes.
   o : lp / lg = lueur de la petite / grande ; sansP / sansG = aiguille cachée ; pet = position forcée de la petite (en heures, pour un mauvais choix) ;
   ref = [nombres] : rayons pointillés vers ces nombres ; cadre / fond = couleurs */
function horlogeAD111P(c,x,y,r,h,m,{lp=0,lg=0,sansP=0,sansG=0,pet=null,ref=[],cadre='#343a40',fond='#fffdf5'}={}){ c.save(); c.translate(x,y); c.lineCap='round';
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
function friseAD111P(c,x0,x1,y,ticks){ c.save(); c.strokeStyle='#343a40'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); c.stroke();
  c.lineWidth=4; for(const x of ticks){ c.beginPath(); c.moveTo(x,y-16); c.lineTo(x,y+16); c.stroke(); } c.restore(); }
function bandeAD111P(c,a,b,y,coul,k=1){ if(k<=0) return; c.fillStyle=coul; c.globalAlpha=.85; c.fillRect(a,y-12,(b-a)*Math.min(1,k),24); c.globalAlpha=1; }

/* LE MIROIR DE LOGE entouré d'ampoules, coin haut gauche (x, y), w × h */
function miroirAD111P(c,x,y,w,h){ c.fillStyle='#495057'; c.fillRect(x-24,y-24,w+48,h+48); c.fillStyle='#c5f6fa'; c.fillRect(x,y,w,h); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.moveTo(x+20,y+h-20); c.lineTo(x+w*.4,y+20); c.lineTo(x+w*.5,y+20); c.lineTo(x+40,y+h-20); c.fill();
  const amp=(a,b)=>{ c.fillStyle='rgba(255,236,153,.5)'; c.beginPath(); c.arc(a,b,17,0,7); c.fill(); c.fillStyle='#fff3bf'; c.beginPath(); c.arc(a,b,10,0,7); c.fill(); };
  for(let k=0;k<=5;k++){ amp(x+k*w/5,y-12); } for(let k=1;k<=3;k++){ amp(x-12,y+k*h/4); amp(x+w+12,y+k*h/4); } }

FILMS['probleme-durees']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.2,"01-donnees":12.525,"02-total":8.79,"03-fin":6.43,"04-question":18.555,"04b-reponse":13.105,"05-question":21.02,"05b-reponse":15.82,"06-appris":7.155,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-donnees":1.2,"02-total":1.2,"03-fin":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['probleme-durees'];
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
  const m0=M('00-accroche'), m1=M('01-donnees'), m2=M('02-total'), m3=M('03-fin'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Gabriel')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqAD111P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneAD111P(c,T,mA('note'),`je note les heures et les durées`,-60,200,54,CR,1180);
      ligneAD111P(c,T,mA("j'ajoute"),`j'ajoute les durées`,-60,340,54,CR,1180);
      ligneAD111P(c,T,mA('passe'),`je passe par l'heure ronde`,-60,480,56,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, X=mn=>-80+mn*14, Y=380; /* question 2 : 22 h 40 + 35 min, 14 px par minute */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ et(n2('quarante'),`départ : 22 h 40`,200,130,44,BLEU,{maxW:600}); et(n2('minutes'),`trajet : 35 min`,200,260,44,VERT,{maxW:600}); et(n2('quelle'),`arrivée : ?`,200,560,48,ROSE,{lueur:1,maxW:600}); }
      else { const t1=p2('Vingt'), t2=p2('encore');
        bandeAD111P(c,X(0),X(20),Y,ORANGE,pr(T,t1,.8)); bandeAD111P(c,X(20),X(35),Y,VERT,pr(T,t2,.6)); friseAD111P(c,X(0),X(35),Y,[X(0),X(20),X(35)]);
        et(r2+.1,'22 h 40',X(0)+78,Y+60,32,'#343a40'); /* corr-3 (20/12) : à ~25 px du bord gauche ; corr-3b : ~40 px */ et(p2('vingt-trois'),'23 h 00',X(20),Y+60,32,'#343a40'); if(T>=p2('quinze',2)) et(p2('quinze',2),'23 h 15',X(35)-20,Y+60,32,'#343a40');
        et(p2('minutes'),'+ 20 min',X(10),Y-60,36,ORANGE); if(T>=p2('quinze')) et(p2('quinze'),'+ 15 min',X(28),Y-60,36,VERT);
        if(T>=p2('quinze',2)) et(p2('quinze',2),`arrivée : 23 h 15`,200,90,46,ROSE,{lueur:1,fond:'#fff',maxW:600}); else et(r2+.1,`départ : 22 h 40`,200,90,42,BLEU,{maxW:600});
        if(T>=p2('oublie')) et(p2('oublie'),`A : oublie de changer d'heure`,200,560,30,ROUGE,{maxW:600});
        if(T>=p2("n'existe")) et(p2("n'existe"),`C : 75 min, ça n'existe pas`,200,640,30,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1, X=mn=>-30+mn*5.5, Y=380; /* 19/12 : frise resserrée, loin du cadre ; « 19 h 00 » sous « 19 h 30 » */ /* question 1 : 1 h 30 avant 20 h 30, frise à rebours de 19 h 00 à 20 h 30, 6 px par minute */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      if(!rep){ miroirAD111P(c,40,300,320,180); et(q1+.3,`début : 20 h 30`,200,90,44,BLEU,{maxW:600}); et(n1('trente'),`arriver 1 h 30 avant`,200,190,40,VERT,{maxW:600});
        et(n1('quelle'),`à quelle heure${NBSP}?`,200,620,44,ROSE,{lueur:1,maxW:600}); }
      else { const t1=p1('moins'), t2=p1('moins',2);
        bandeAD111P(c,X(90),X(30),Y,ORANGE,pr(T,t1,p1('heure')-t1+.3)); bandeAD111P(c,X(30),X(0),Y,VERT,pr(T,t2,p1('minutes')-t2+.2)); friseAD111P(c,X(0),X(90),Y,[X(0),X(30),X(90)]);
        et(r1+.1,'20 h 30',X(90)-40,Y+60,32,'#343a40'); if(T>=p1('trente',2)) et(p1('trente',2),'19 h 30',X(30),Y+60,32,'#343a40'); if(T>=p1('heures',3)) et(p1('heures',3),'19 h 00',X(0)+45,Y+128,32,'#343a40'); /* corr-3b : plus bas, à ≥ 15 px de « 19 h 30 » */
        et(p1('heure'),'− 1 h',X(60),Y-60,38,ORANGE); if(T>=p1('minutes')) et(p1('minutes'),'− 30 min',X(15)+20,Y-60,36,VERT);
        if(T>=p1('heures',3)) et(p1('heures',3),`arrivée : 19 h 00`,200,90,46,ROSE,{lueur:1,fond:'#fff',maxW:600}); else et(r1+.1,`début : 20 h 30`,200,90,42,BLEU,{maxW:600});
        if(T>=p1("n'enlève")) et(p1("n'enlève"),`B : n'enlève que l'heure`,200,580,30,ROUGE,{maxW:600});
        if(T>=p1('enlève')) et(p1('enlève'),`A : une heure de trop`,200,650,30,ROUGE,{maxW:600}); }
    } else if(T>=l3){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* la fin : 20 h 30 + 1 h 45, 8 px par minute */
      const X=mn=>100+mn*8, Y=380, tp=m3('plus'), tq=m3('quarante-cinq');
      bandeAD111P(c,X(0),X(105),Y,ROSE,pr(T,tp,tq-tp+.3)); friseAD111P(c,X(0),X(105),Y,[X(0),X(30),X(90),X(105)]);
      et(m3('trente'),'20 h 30',X(0),Y+64,40,'#343a40'); et(tq,'+ 1 h 45',X(52),Y-70,46,ROSE); if(T>=m3('quinze')) et(m3('quinze'),'22 h 15',X(105),Y+64,40,'#343a40');
      if(T>=m3('quinze')) et(m3('quinze'),`20 h 30 + 1 h 45 = 22 h 15`,530,600,52,ROSE,{lueur:1,maxW:1100}); et(m3('finit'),`le spectacle finit à…`,530,110,46,BLEU,{maxW:1100});
    } else if(T>=l2){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* le total : 50 + 15 + 40, barre à l'échelle, 9 px par minute */
      const X=mn=>-40+mn*9, Y=360, a=m2('cinquante'), b=m2('quinze'), d=m2('quarante');
      bandeAD111P(c,X(0),X(50),Y,BLEU,pr(T,a,.8)); bandeAD111P(c,X(50),X(65),Y,ORANGE,pr(T,b,.5)); bandeAD111P(c,X(65),X(105),Y,VERT,pr(T,d,.7)); friseAD111P(c,X(0),X(105),Y+28,[X(0),X(50),X(65),X(105)]);
      et(a,'50',X(25),Y-60,44,BLEU); et(b,'15',X(57.5),Y-60,44,ORANGE); et(d,'40',X(85),Y-60,44,VERT);
      if(T>=m2('cinq')) et(m2('cinq'),`50 + 15 + 40 = 105 min`,530,110,52,'#343a40',{maxW:1100});
      if(T>=m2('heure')){ c.strokeStyle=ROSE; c.lineWidth=5; c.beginPath(); c.moveTo(X(0),Y+60); c.lineTo(X(0),Y+80); c.lineTo(X(60),Y+80); c.lineTo(X(60),Y+60); c.stroke(); et(m2('heure'),'1 h',X(30),Y+120,42,ROSE); }
      if(T>=m2('quarante-cinq')){ c.strokeStyle=ROSE; c.lineWidth=5; c.beginPath(); c.moveTo(X(61),Y+60); c.lineTo(X(61),Y+80); c.lineTo(X(105),Y+80); c.lineTo(X(105),Y+60); c.stroke(); et(m2('quarante-cinq'),'45 min',X(83),Y+120,42,ROSE);
        et(m2('quarante-cinq'),`105 min = 1 h 45 min`,530,620,54,ROSE,{lueur:1,maxW:1100}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); /* les données */
      et(m1('trente'),`début : 20 h 30`,530,110,56,'#343a40',{maxW:1100}); et(m1('cinquante'),`1re partie : 50 min`,530,250,52,BLEU,{maxW:1100});
      et(m1('quinze'),`entracte : 15 min`,530,380,52,ORANGE,{maxW:1100}); et(m1('quarante'),`2e partie : 40 min`,530,510,52,VERT,{maxW:1100});
    } else { /* l'accroche : la loge du théâtre */
      c.fillStyle='#3b1f2b'; c.fillRect(-120,0,1300,720); miroirAD111P(c,640,120,420,300);
      c.fillStyle='#8a5a2b'; c.fillRect(-120,520,1300,40); c.fillStyle='#5c3d1e'; c.fillRect(-120,560,1300,160);
      for(const [x,col] of [[700,'#e64980'],[760,'#fab005'],[820,'#4dabf7']]){ c.fillStyle=col; c.fillRect(x,480,36,40); }
      persoAD111P(c,200,720,.95,{peau:'#c68642',cheveux:'#2b1d0e',coupe:'court',haut:'#7048e8',bas:'#343a40',mains:[[110,-280],[150,-270]]});
      et(m0('Gabriel'),'Gabriel',200,60,52,BLEU); et(m0('acteur'),'acteur',850,60,46,VERT,{maxW:600}); et(m0('minute'),`à la minute près`,850,640,46,ORANGE,{lueur:1,maxW:600});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`Gabriel doit arriver 1${NBSP}h${NBSP}30 avant le début.`,[n1('Gabriel'),n1('doit'),n1('arriver'),n1('trente'),n1('avant'),n1('le'),n1('début')]),phraseE(`À quelle heure arrive\u2011t\u2011il${NBSP}?`,[n1('à'),n1('quelle'),n1('heure',2),n1('arrive-t-il')])],
      [`18${NBSP}h${NBSP}30`,`19${NBSP}h${NBSP}30`,`19${NBSP}h${NBSP}00`],
      [phraseE(`20${NBSP}h${NBSP}30 − 1${NBSP}h = 19${NBSP}h${NBSP}30,`,[p1('trente'),p1('moins'),p1('heure'),p1('dix-neuf'),p1('trente',2)]),phraseE(`19${NBSP}h${NBSP}30 − 30${NBSP}min`,[p1('moins',2),p1('moins',2),p1('minutes')]),phraseE(`= 19${NBSP}h${NBSP}00`,[p1('dix-neuf',2),p1('heures',3)])]), /* corr-3b : « 19 h 00 » n'est plus seul sur sa ligne */
    question('05-question','05b-reponse','B',[phraseE(`Gabriel quitte le théâtre`,[n2('Gabriel'),n2('quitte'),n2('le'),n2('théâtre')]),phraseE(`à 22${NBSP}h${NBSP}40 et met`,[n2('à'),n2('quarante'),n2('et'),n2('met')]),phraseE(`35${NBSP}min pour rentrer.`,[n2('minutes'),n2('pour'),n2('rentrer')]), /* corr-3b : « rentrer. » n'est plus seul sur sa ligne */phraseE(`À quelle heure arrive\u2011t\u2011il${NBSP}?`,[n2('à',2),n2('quelle'),n2('heure'),n2('arrive-t-il')])],
      [`22${NBSP}h${NBSP}15`,`23${NBSP}h${NBSP}15`,`22${NBSP}h${NBSP}75`],
      [phraseE(`22${NBSP}h${NBSP}40`,[p2('Vingt')]),phraseE(`+ 20${NBSP}min → 23${NBSP}h,`,[p2('Vingt'),p2('minutes'),p2("jusqu'à"),p2('heures')]), /* corr-3b : « 23 h, » n'est plus seul sur sa ligne */phraseE(`+ 15${NBSP}min → 23${NBSP}h${NBSP}15`,[p2('encore'),p2('quinze'),p2('vingt-trois',2),p2('quinze',2)])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'À quelle<br>heure&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Le spectacle de l'acteur",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
