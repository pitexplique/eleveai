/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 104 : « Les étoiles de l'astronome », 19/12/2026 (mère n° 19).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-placer-point-paysage.json.
   Nolan, astronome : placer l'étoile (2 ; 5) (→ 2, ↑ 5) ; sur un croisement, pas au milieu d'une case ; je vérifie.
   Q1 la comète (6 ; 1) : E (1 ; 6), F (6 ; 1), G (6 ; 6) ? → B en F ; Q2 la planète (0 ; 4) → A sur l'axe vertical.
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR104P). Carte du ciel : carreau 80, origine (-20, 650) ; questions : carreau 60, origine (-60, 620).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR104P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR104P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR104P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR104P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR104P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR104P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR104P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR104P(c,txt,0,0,taille,'','',false); texteSR104P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR104P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR104P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR104P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR104P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR104P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR104P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR104P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* LE REPÈRE : origine (ox, oy), carreau s, n carreaux vers la droite, m vers le haut ; axes fléchés, nombres sous l'axe du bas et à gauche */
function repereSR104P(c,ox,oy,s,n,m,{trait='#adb5bd',axe='#343a40',num='#343a40',dj=.36}={}){ c.save(); c.lineCap='round';
  c.strokeStyle=trait; c.lineWidth=2.5; for(let i=1;i<=n;i++){ c.beginPath(); c.moveTo(ox+i*s,oy); c.lineTo(ox+i*s,oy-m*s-s*.2); c.stroke(); }
  for(let j=1;j<=m;j++){ c.beginPath(); c.moveTo(ox,oy-j*s); c.lineTo(ox+n*s+s*.2,oy-j*s); c.stroke(); }
  c.strokeStyle=axe; c.fillStyle=axe; c.lineWidth=5; const X=ox+n*s+s*.5, Y=oy-m*s-s*.5;
  c.beginPath(); c.moveTo(ox,oy); c.lineTo(X,oy); c.moveTo(ox,oy); c.lineTo(ox,Y); c.stroke();
  c.beginPath(); c.moveTo(X+14,oy); c.lineTo(X-6,oy-11); c.lineTo(X-6,oy+11); c.closePath(); c.fill(); c.beginPath(); c.moveTo(ox,Y-14); c.lineTo(ox-11,Y+6); c.lineTo(ox+11,Y+6); c.closePath(); c.fill();
  c.fillStyle=num; c.font=`800 ${s*.38}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle';
  for(let i=0;i<=n;i++) c.fillText(String(i),i?ox+i*s:ox-s*.26,oy+s*.4); for(let j=1;j<=m;j++) c.fillText(String(j),ox-s*dj,oy-j*s); c.restore(); }
/* Une flèche de (x1, y1) vers (x2, y2), tracée jusqu'à la fraction k */
function flecheSR104P(c,x1,y1,x2,y2,coul,k=1,lw=9){ if(k<=0) return; const x=x1+(x2-x1)*k, y=y1+(y2-y1)*k, a=Math.atan2(y2-y1,x2-x1); c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round';
  c.beginPath(); c.moveTo(x1,y1); c.lineTo(x-Math.cos(a)*lw,y-Math.sin(a)*lw); c.stroke(); c.translate(x,y); c.rotate(a); c.beginPath(); c.moveTo(lw*1.2,0); c.lineTo(-lw*1.6,-lw*1.5); c.lineTo(-lw*1.6,lw*1.5); c.closePath(); c.fill(); c.restore(); }
/* Un point sur un croisement, avec sa lettre décalée de (dx, dy) */
function pointSR104P(c,x,y,coul,L='',dx=22,dy=-24,r=10){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r+4,0,7); c.fill(); c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill();
  if(L){ c.font=`800 ${r*3.4}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=7; c.strokeStyle='#fff'; c.strokeText(L,x+dx,y+dy); c.fillStyle=coul; c.fillText(L,x+dx,y+dy); } }
/* Une étoile à 5 branches de rayon r, centrée en (x, y) */
function etoileSR104P(c,x,y,r,coul='#ffd43b'){ c.save(); c.fillStyle=coul; c.strokeStyle='#e67700'; c.lineWidth=2.5; c.beginPath(); for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, q=k%2?r*.45:r; c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a)); } c.closePath(); c.fill(); c.stroke(); c.restore(); }
/* La comète (tête en (x, y), queue vers le haut à gauche) ; la planète à anneau */
function cometeSR104P(c,x,y,s){ const g=c.createLinearGradient(x,y,x-s*1.2,y-s*.9); g.addColorStop(0,'rgba(165,216,255,.95)'); g.addColorStop(1,'rgba(165,216,255,0)'); c.fillStyle=g;
  c.beginPath(); c.moveTo(x+s*.12,y-s*.12); c.lineTo(x-s*1.25,y-s*.95); c.lineTo(x-s*.12,y+s*.12); c.closePath(); c.fill(); c.fillStyle='#e7f5ff'; c.beginPath(); c.arc(x,y,s*.18,0,7); c.fill(); }
function planeteSR104P(c,x,y,s){ c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,s*.32,0,7); c.fill(); c.strokeStyle='#ffe066'; c.lineWidth=s*.07; c.beginPath(); c.ellipse(x,y,s*.55,s*.16,-.3,0,7); c.stroke(); c.fillStyle='#f08c00'; c.beginPath(); c.arc(x,y,s*.32,Math.PI-.3,2*Math.PI-.3); c.fill(); }

FILMS['placer-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":10.88,"01-placer":10.92,"02-croisement":6.02,"03-verifier":7.585,"04-question":14.46,"04b-reponse":11.355,"05-question":16.985,"05b-reponse":12.095,"06-appris":9.345,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-placer":1.2,"02-croisement":1.2,"03-verifier":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['placer-point'];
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
  const m0=M('00-accroche'), m1=M('01-placer'), m2=M('02-croisement'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Nolan')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const X0=-20, Y0=650, S=80, pt=(i,j)=>[X0+i*S,Y0-j*S], QX=-60, QY=620, QS=60, cq=(i,j)=>[QX+i*QS,QY-j*QS], pr=(T,t,d=.7)=>Math.max(0,Math.min(1,(T-t)/d));
  const CIEL={trait:'rgba(116,143,252,.75)',axe:'#e7f5ff',num:'#e7f5ff'}, NUIT='#1b2545', VIOLET='#7048e8';
  const fondCiel=(c,w)=>{ c.fillStyle=NUIT; c.fillRect(-120,0,w,720); c.fillStyle='rgba(255,255,255,.55)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc(-110+(k*173)%(w-20),12+(k*89)%700,1.5+k%2,0,7); c.fill(); } };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR104P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR104P(c,T,mA('premier'),'1er nombre : vers la droite →',-60,200,54,CR,1180);
      ligneSR104P(c,T,mA('second'),'2e nombre : vers le haut ↑',-60,350,54,CR,1180);
      ligneSR104P(c,T,mA('croisement'),'je marque le point sur un croisement',-60,500,50,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2, t0=rep?p2('Zéro'):1e9, t4=rep?p2('quatre'):1e9, tv=rep?p2('vertical'):1e9; /* question 2 : la planète (0 ; 4) */
      fondCiel(c,640); repereSR104P(c,QX,QY,QS,6,6,{...CIEL,dj:.62}); /* corr-3 (20/12) : nombres de l'axe vertical plus à gauche, la planète en (0 ; 4) ne touche plus le « 4 » */
      if(T>=tv){ c.strokeStyle=`rgba(240,101,149,${.5+.4*Math.sin(T*8)})`; c.lineWidth=16; c.beginPath(); c.moveTo(QX,QY); c.lineTo(QX,QY-6.4*QS); c.stroke(); }
      flecheSR104P(c,QX,QY,...cq(0,4),'#69db7c',pr(T,t4),8); if(T>=t4+.7) planeteSR104P(c,...cq(0,4),QS*.55); /* 19/12 : plus petite, la graduation 4 reste lisible */
      et(n2('planète'),`planète : (0${NBSP};${NBSP}4)`,200,50,40,ROSE,{lueur:1,maxW:600});
      if(rep){ et(t0,['→ 0 : je ne','bouge pas'],410,200,30,ORANGE,{maxW:172}); if(T>=t4) et(t4,'↑ 4',QX+QS,QY-2*QS,30,VERT); /* corr-3b : « ↑ 4 » sur le croisement (1 ; 2), loin du trait vert */
        if(T>=tv) et(tv,['axe','vertical'],410,340,32,ROSE,{lueur:1,maxW:172});
        if(T>=p2("L'origine")) et(p2("L'origine"),[`origine :`,`(0${NBSP};${NBSP}0)`],410,480,30,BLEU,{maxW:172}); }
    } else if(T>=q1){ const rep=T>=r1, t6=rep?p1('Six'):1e9, t1=rep?p1('un'):1e9, tf=rep?p1("c'est"):1e9; /* question 1 : la comète (6 ; 1) */
      fondCiel(c,640); repereSR104P(c,QX,QY,QS,6,6,CIEL);
      flecheSR104P(c,QX,QY,...cq(6,0),ORANGE,pr(T,t6),8); flecheSR104P(c,...cq(6,0),...cq(6,1),'#69db7c',pr(T,t1),8);
      const coulF=T>=tf?ROSE:VIOLET; pointSR104P(c,...cq(1,6),VIOLET,'E',34,-34); pointSR104P(c,...cq(6,1),coulF,'F',38,-34); pointSR104P(c,...cq(6,6),VIOLET,'G',-34,-34); /* corr-3b (20/12) : lettres écartées de leur point */
      if(T>=tf) cometeSR104P(c,...cq(6,1),QS*1.3);
      et(n1('comète'),`comète : (6${NBSP};${NBSP}1)`,200,50,40,ROSE,{lueur:1,maxW:600});
      if(rep){ if(T>=t6) et(t6,'→ 6',QX+3*QS,QY+1.12*QS,27,ORANGE); if(T>=t1) et(t1,'↑ 1',QX+7.0*QS,QY-.75*QS,28,VERT,{maxW:190}); /* corr-3b : « → 6 » sous les nombres, loin de la flèche ; « ↑ 1 » loin du trait vert, de la pointe de l'axe et de la comète */
        if(T>=p1("l'ordre")) et(p1("l'ordre"),[`E (1${NBSP};${NBSP}6) :`,'ordre','inversé'],410,330,28,ROUGE,{maxW:172}); /* corr-3b : loin du bord du tableau */
        if(T>=p1('trop')) et(p1('trop'),['G : trop','haut'],410,460,30,ROUGE,{maxW:172}); }
    } else if(T>=l1){ fondCiel(c,1300); repereSR104P(c,X0,Y0,S,7,6,CIEL); const E=pt(2,5);
      if(T>=l3){ etoileSR104P(c,...E,30); c.save(); c.setLineDash([10,9]); c.strokeStyle='#ffd43b'; c.lineWidth=4; c.beginPath(); c.moveTo(E[0],E[1]+30); c.lineTo(E[0],Y0); c.moveTo(E[0]-30,E[1]); c.lineTo(X0,E[1]); c.stroke(); c.restore();
        const t2=m3('deux'), t5=m3('cinq'); c.lineWidth=5; c.strokeStyle=ROSE; if(T>=t2){ c.beginPath(); c.arc(E[0],Y0+S*.4,24,0,7); c.stroke(); } if(T>=t5){ c.beginPath(); c.arc(X0-S*.36,E[1],24,0,7); c.stroke(); }
        et(t2,`sous l'étoile : 2`,880,170,46,ORANGE,{maxW:480}); et(t5,'à sa hauteur : 5',880,340,46,VERT,{maxW:480}); et(m3("C'est"),`c'est juste${NBSP}!`,880,510,52,ROSE,{lueur:1,maxW:480}); }
      else if(T>=l2){ const tm=m2('milieu'), M2=[X0+4.5*S,Y0-2.5*S], sc=1+.15*Math.sin(T*5);
        etoileSR104P(c,...E,30*sc); pointSR104P(c,...E,ROSE,'',0,0,7); etoileSR104P(c,...M2,30,'#ffe8a1');
        if(T>=tm){ c.strokeStyle=ROUGE; c.lineWidth=9; c.lineCap='round'; const k=pr(T,tm,.5)*38; c.beginPath(); c.moveTo(M2[0]-k,M2[1]-k); c.lineTo(M2[0]+k,M2[1]+k); c.moveTo(M2[0]+k,M2[1]-k); c.lineTo(M2[0]-k,M2[1]+k); c.stroke(); }
        et(m2('croisement'),['sur un croisement','de lignes'],880,220,48,VERT,{lueur:1,maxW:480}); et(tm,[`pas au milieu`,`d'une case`],880,440,48,ROUGE,{maxW:480}); }
      else { const t2=m1('deux',2), t5=m1('cinq',2), tm=m1('marque');
        flecheSR104P(c,X0,Y0,...pt(2,0),ORANGE,pr(T,t2)); flecheSR104P(c,...pt(2,0),...E,'#69db7c',pr(T,t5)); if(T>=tm) etoileSR104P(c,...E,30*Math.min(1,zoom(T,tm,.4)));
        et(m1("l'étoile"),`l'étoile (2${NBSP};${NBSP}5)`,880,130,48,ROSE,{lueur:1,maxW:480}); et(t2,'→ 2 vers la droite',880,280,44,ORANGE,{maxW:480}); et(t5,'↑ 5 vers le haut',880,420,44,VERT,{maxW:480});
        et(tm,'je marque le point',880,560,44,BLEU,{maxW:480}); }
    } else { /* l'accroche : l'observatoire, la nuit */
      fondCiel(c,1300); c.fillStyle='#343a40'; c.fillRect(-120,560,1300,160);
      c.fillStyle='#ced4da'; c.beginPath(); c.arc(975,560,160,Math.PI,0); c.fill(); c.fillStyle='#212529'; c.fillRect(960,400,30,160); /* corr-3 : coupole dans le cadre */
      c.save(); c.translate(330,330); c.rotate(-.55); c.fillStyle='#868e96'; c.fillRect(-20,-22,200,44); c.fillStyle='#495057'; c.fillRect(160,-30,30,60); c.restore(); /* corr-3 : télescope raccourci, loin de la carte du ciel */ c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(390,330); c.lineTo(350,560); c.moveTo(390,330); c.lineTo(450,560); c.stroke();
      persoSR104P(c,200,720,.95,{peau:'#e0ac69',cheveux:'#3b2314',haut:'#5f3dc4',bas:'#4dabf7',chauss:'#f1f3f5',mains:[[110,-300],[170,-330]]}); /* relecture 4 (20/12) : jean bleu clair et baskets blanches, les jambes se voient sur le sol sombre */
      c.save(); c.translate(560,140); c.fillStyle='#fff9db'; c.fillRect(-30,-20,300,250); repereSR104P(c,0,200,36,6,4,{}); etoileSR104P(c,72,92,14); etoileSR104P(c,180,128,14); etoileSR104P(c,144,56,14); c.restore();
      et(m0('Nolan'),'Nolan',200,50,52,BLEU); et(m0('astronome'),'astronome',940,50,46,VIOLET,{maxW:400}); et(m0('coordonnées'),'avec ses coordonnées',710,640,46,ORANGE,{lueur:1,maxW:700});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE(`Nolan doit placer une comète en (6${NBSP};${NBSP}1).`,[n1('Nolan'),n1('doit'),n1('placer'),n1('une'),n1('comète'),n1('en'),n1('six')]),phraseE(`Où la met-il${NBSP}?`,[n1('Où'),n1('la'),n1('met-il')])],
      ['en E','en F','en G'],
      [phraseE('6 vers la droite, puis 1 vers le haut :',[p1('Six'),p1('vers'),p1('la'),p1('droite'),p1('puis'),p1('un'),p1('vers',2),p1('le'),p1('haut'),p1('haut')]),phraseE(`c'est F`,[p1("c'est"),p1('F')])]),
    question('05-question','05b-reponse','A',[phraseE(`Nolan place une planète en (0${NBSP};${NBSP}4).`,[n2('Nolan'),n2('place'),n2('une'),n2('planète'),n2('en'),n2('zéro')]),phraseE(`Où sera-t-elle${NBSP}?`,[n2('Où'),n2('sera-t-elle')])],
      ["sur l'axe vertical","sur l'axe horizontal","à l'origine"],
      [phraseE('0 vers la droite, puis je monte de 4',[p2('Zéro'),p2('vers'),p2('la'),p2('droite'),p2('Puis'),p2('je',2),p2('monte'),p2('quatre'),p2('quatre')]),phraseE(`le long de l'axe vertical`,[p2('long'),p2('long'),p2('de',2),p2("l'axe"),p2('vertical')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,"Où placer<br>l'étoile&nbsp;?");
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les étoiles de l'astronome",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
