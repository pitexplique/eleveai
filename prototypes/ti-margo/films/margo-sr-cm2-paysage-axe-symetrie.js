/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 97 : « Les feuilles de la scientifique », 19/12/2026 (mère n° 17).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-axe-symetrie-paysage.json.
   Sofia, scientifique : la feuille pliée sur sa nervure (axe), pliée en travers (pas un axe) ; rectangle 2 axes, carré 4 axes.
   Q1 scarabée vu de dessus : quel trait est un axe ? → A dans la longueur ; Q2 diagonale du rectangle : axe ? → C non (les coins dépassent).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR97P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR97P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR97P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR97P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR97P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR97P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR97P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR97P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR97P(c,txt,0,0,taille,'','',false); texteSR97P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR97P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR97P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR97P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR97P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR97P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR97P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR97P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
const cl01SR97P=x=>Math.max(0,Math.min(1,x));
/* UN TRAIT en pointillés de p à q */
function pointSR97P(c,p,q,coul,lw=7,dash=[22,14]){ c.save(); c.setLineDash(dash); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.restore(); }
/* LA FEUILLE dans son repère (base en bas, pointe en haut, nervure sur x = 0), longueur L, largeur W ; plus large près de la base */
function feuilleSR97P(c,L,W,{coul='#40c057',bord='#2b8a3e',nerv='#d3f9d8'}={}){ const h=L/2;
  c.beginPath(); c.moveTo(0,h); c.bezierCurveTo(-W*1.1,h*.75,-W*.35,-h*.4,0,-h); c.bezierCurveTo(W*.35,-h*.4,W*1.1,h*.75,0,h); c.closePath();
  c.fillStyle=coul; c.fill(); c.strokeStyle=bord; c.lineWidth=6; c.lineJoin='round'; c.stroke();
  c.strokeStyle=nerv; c.lineWidth=5; c.beginPath(); c.moveTo(0,h+40); c.lineTo(0,-h*.9); c.stroke();
  for(const y of [-.45,-.1,.25]) for(const s of [-1,1]){ c.beginPath(); c.moveTo(0,h*y+30); c.lineTo(s*W*.42,h*y-25); c.stroke(); } }
/* LE SCARABÉE vu de dessus, dans son repère (tête en haut) */
function scarabeeSR97P(c){ c.strokeStyle='#343a40'; c.lineWidth=8; c.lineCap='round';
  for(const [y,dy] of [[-60,-40],[10,0],[80,50]]) for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*60,y); c.lineTo(s*125,y+dy*.4-10); c.lineTo(s*150,y+dy); c.stroke(); }
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*18,-195); c.quadraticCurveTo(s*40,-245,s*70,-250); c.stroke(); }
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(0,10,88,135,0,0,7); c.fill(); c.strokeStyle='#1b5e20'; c.lineWidth=6; c.stroke();
  c.beginPath(); c.moveTo(0,-110); c.lineTo(0,140); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-165,40,0,7); c.fill();
  c.fillStyle='#fff'; for(const s of [-1,1]){ c.beginPath(); c.arc(s*17,-178,8,0,7); c.fill(); }
  c.fillStyle='#ffd43b'; for(const [x,y] of [[-40,-30],[40,-30],[-45,60],[45,60]]){ c.beginPath(); c.arc(x,y,16,0,7); c.fill(); } }
/* dessine f() dans le repère (x, y) ; la moitié côté « + » de l'axe (axe='x' : x > 0 ; axe='y' : y < 0) est repliée de k (1 = à plat, -1 = repliée) */
function plierSR97P(c,x,y,axe,k,f,{alpha=.8}={}){ const B=600;
  c.save(); c.translate(x,y); c.beginPath(); if(axe==='x') c.rect(-B,-B,B,2*B); else c.rect(-B,0,2*B,B); c.clip(); f(false); c.restore();
  c.save(); c.translate(x,y); if(axe==='x') c.scale(k,1); else c.scale(1,k); c.beginPath(); if(axe==='x') c.rect(0,-B,B,2*B); else c.rect(-B,-B,2*B,B); c.clip();
  if(k<0) c.globalAlpha=alpha; f(k<0); c.restore(); }
const repliSR97P=(T,t0,t1,d=1.2)=>{ if(T<t0) return 1; if(t1!=null&&T>=t1) return T>=t1+d?1:-Math.cos(Math.PI*(T-t1)/d); return Math.cos(Math.PI*cl01SR97P((T-t0)/d)); };

FILMS['axe-symetrie']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.615,"01-plier":8.645,"02-pas-axe":6.46,"03-figures":9.955,"04-question":19.14,"04b-reponse":11.745,"05-question":19.72,"05b-reponse":14.895,"06-appris":10.025,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-plier":1.2,"02-pas-axe":1.2,"03-figures":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['axe-symetrie'];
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
  const m0=M('00-accroche'), m1=M('01-plier'), m2=M('02-pas-axe'), m3=M('03-figures'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Sofia')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const FX=320, FY=370, FL=440, FW=200, BX=200, BY=390;
  const RECT=[[-20,170],[420,170],[420,430],[-20,430]];
  const refl=(p,o,q)=>{ const ux=q[0]-o[0], uy=q[1]-o[1], n=Math.hypot(ux,uy), u=[ux/n,uy/n], v=[p[0]-o[0],p[1]-o[1]], d=v[0]*u[0]+v[1]*u[1]; return [o[0]+2*d*u[0]-v[0],o[1]+2*d*u[1]-v[1]]; };
  const poly=(c,P,fond,trait,lw=7)=>{ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } };
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR97P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR97P(c,T,mA('axe'),'1. axe : les 2 moitiés se superposent par pliage',-60,200,48,CRAIE.jaune,1180);
      ligneSR97P(c,T,mA('rectangle'),'2. rectangle : 2 axes',-60,350,54,CR,1180);
      ligneSR97P(c,T,mA('carré'),'3. carré : 4 axes',-60,500,54,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : la diagonale du rectangle */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      poly(c,RECT,'#a5d8ff','#1c7ed6',8);
      if(!rep){ pointSR97P(c,RECT[0],RECT[2],'#e64980',7); et(n2('diagonale'),'une diagonale',200,520,40,ROSE,{maxW:560}); et(n2('Est-ce'),`est-ce un axe${NBSP}?`,200,70,46,ROSE,{lueur:1,maxW:560}); }
      else { const t0=p2('plie'), u=cl01SR97P((T-t0)/1.4), R=refl(RECT[1],RECT[0],RECT[2]), M=[RECT[1][0]+(R[0]-RECT[1][0])*u,RECT[1][1]+(R[1]-RECT[1][1])*u];
        if(T>=t0){ poly(c,[RECT[0],RECT[1],RECT[2]],'#fff9db',null); poly(c,[RECT[0],M,RECT[2]],'rgba(250,162,193,.85)','#c2255c',6);
          if(T>=p2('dépassent')&&Math.sin(T*9)>0){ c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.arc(M[0],M[1],34,0,7); c.stroke(); } }
        pointSR97P(c,RECT[0],RECT[2],'#e64980',7);
        et(p2('dépassent'),'les coins dépassent !',200,640,36,ROUGE,{lueur:1,maxW:600});
        if(T>=p2('Seul')) et(p2('Seul'),'seul le carré : diagonales = axes',200,692,30,VERT,{maxW:600});
        et(p2('superposent'),'les moitiés doivent se superposer',200,70,36,VERT,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : le scarabée */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720);
      const LA=[[BX,BY-290],[BX,BY+175]], LB=[[BX-200,BY],[BX+200,BY]], d=Math.PI/180, a=35*d, LC=[[BX-Math.cos(a)*215,BY+Math.sin(a)*215],[BX+Math.cos(a)*215,BY-Math.sin(a)*215]];
      let kA=1,kB=1;
      if(rep){ kA=repliSR97P(T,p1('Plié'),p1('Plié',2)-1.3); kB=repliSR97P(T,p1('Plié',2)); }
      if(kB<1) plierSR97P(c,BX,BY,'y',kB,()=>scarabeeSR97P(c)); else plierSR97P(c,BX,BY,'x',kA,()=>scarabeeSR97P(c));
      const cA=rep&&T>=p1('patte')?'#2b8a3e':'#495057', cB=rep&&T>=p1('tête')?'#e03131':'#495057';
      pointSR97P(c,...LA,cA,7); pointSR97P(c,...LB,cB,7); pointSR97P(c,...LC,'#495057',7);
      et(n1('A'),'A',BX+38,LA[0][1]+10,40,ROSE,{fond:'#fff3bf'}); et(n1('B'),'B',LB[1][0]+30,BY-36,40,ROSE,{fond:'#fff3bf'}); et(n1('C'),'C',LC[1][0]+26,LC[1][1]-28,40,ROSE,{fond:'#fff3bf'});
      if(!rep) et(n1('Lequel'),`lequel est un axe${NBSP}?`,200,36,40,ROSE,{lueur:1,maxW:560});
      else { et(p1('patte'),'chaque patte sur sa jumelle',200,612,34,VERT,{maxW:600}); et(p1('tête'),`✗ B : la tête sur l'arrière`,200,666,32,ROUGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720);
      if(T>=l3){ /* rectangle et carré */
        const R=[[0,220],[440,220],[440,480],[0,480]], RO=[220,350], S=[[660,210],[940,210],[940,490],[660,490]], SO=[800,350];
        poly(c,R,'#a5d8ff','#1c7ed6',8); poly(c,S,'#ffd8a8','#e67700',8);
        if(T>=m3('deux')){ pointSR97P(c,[RO[0],180],[RO[0],520],VERT); pointSR97P(c,[-40,RO[1]],[480,RO[1]],VERT); }
        if(T>=m3('milieux')){ pointSR97P(c,[SO[0],170],[SO[0],530],VERT); pointSR97P(c,[620,SO[1]],[980,SO[1]],VERT); }
        if(T>=m3('coins')){ pointSR97P(c,[630,180],[970,520],VERT); pointSR97P(c,[630,520],[970,180],VERT); }
        et(m3('figures'),'les figures ont des axes',530,90,52,VERT,{maxW:1200});
        et(m3('deux'),'rectangle : 2 axes',220,600,48,BLEU,{lueur:T<m3('carré')?1:0,maxW:560}); et(m3('quatre'),'carré : 4 axes',800,600,48,ORANGE,{lueur:1,maxW:480}); }
      else if(T>=l2){ /* pliée en travers : pas un axe */
        const k=repliSR97P(T,m2('plie'));
        plierSR97P(c,FX,FY,'y',k,rp=>feuilleSR97P(c,FL,FW,rp?{coul:'#faa2c1',bord:'#c2255c',nerv:'#fff0f6'}:{}),{alpha:.75});
        if(T>=m2('ailleurs')) pointSR97P(c,[FX-170,FY],[FX+170,FY],'#e03131',7);
        et(m2('ailleurs'),'je plie en travers',880,180,46,BLEU,{maxW:480}); et(m2('superposent'),['les moitiés ne se','superposent pas'],880,340,42,ROUGE,{maxW:480});
        et(m2('pas',2),'✗ pas un axe',880,520,56,ROUGE,{lueur:1,maxW:480}); }
      else { /* pliée sur la nervure : un axe */
        const k=repliSR97P(T,m1('nervure'),m1('Ce')-.2);
        plierSR97P(c,FX,FY,'x',k,rp=>feuilleSR97P(c,FL,FW,rp?{coul:'#faa2c1',bord:'#c2255c',nerv:'#fff0f6'}:{}),{alpha:.75});
        if(T>=m1('Ce')+1) pointSR97P(c,[FX,FY-FL/2-30],[FX,FY+FL/2+50],'#2b8a3e',8);
        et(m1('plie'),['je plie le long','de la nervure'],880,170,44,BLEU,{maxW:480}); et(m1('superposent'),['les 2 moitiés','se superposent'],880,340,44,VERT,{maxW:480});
        et(m1('axe'),'axe de symétrie',880,520,56,VERT,{lueur:1,maxW:480}); }
    } else { /* l'accroche : Sofia dans la forêt */
      c.fillStyle='#d3f9d8'; c.fillRect(-120,0,1300,720); c.fillStyle='#8ce99a'; c.fillRect(-120,520,1300,200);
      for(const x of [480,760,1060]){ c.fillStyle='#8a5a2b'; c.fillRect(x-22,170,44,360); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(x,170,110,0,7); c.fill(); }
      [[600,600,-.4],[700,640,.5],[880,610,1.2]].forEach(([x,y,r])=>{ c.save(); c.translate(x,y); c.rotate(r); c.scale(.22,.22); feuilleSR97P(c,FL,FW,{coul:'#69db7c'}); c.restore(); });
      c.save(); c.translate(1010,630); c.rotate(-1.2); c.scale(.32,.32); scarabeeSR97P(c); c.restore();
      persoSR97P(c,200,720,.95,{peau:'#c68642',cheveux:'#212529',coupe:'queue',haut:'#f8f9fa',bas:'#1c7ed6',mains:[[-70,-250],[100,-300]]});
      c.strokeStyle='#495057'; c.lineWidth=10; c.beginPath(); c.moveTo(300,425); c.lineTo(340,385); c.stroke(); c.fillStyle='rgba(208,235,255,.7)'; c.beginPath(); c.arc(362,362,34,0,7); c.fill(); c.strokeStyle='#343a40'; c.lineWidth=8; c.stroke();
      et(m0('Sofia'),'Sofia',200,50,52,BLEU); et(m0('scientifique'),'scientifique : plantes et insectes',680,50,44,VERT,{maxW:800}); et(m0('symétriques'),'beaucoup sont symétriques !',640,662,46,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('Le scarabée :',[n1('scarabée'),n1('scarabée'),n1('scarabée')]),phraseE('lequel de ces traits',[n1('Lequel'),n1('de',2),n1('ces'),n1('traits')]),phraseE(`est un axe${NBSP}?`,[n1('est'),n1('un',2),n1('axe')])],
      ['<span class="deux">le trait du milieu, dans la longueur</span>','<span class="deux">le trait en travers</span>','<span class="deux">le trait en biais</span>'],
      [phraseE('plié dans la longueur :',[p1('Plié'),p1('dans'),p1('la'),p1('longueur'),p1('longueur')]),phraseE('chaque patte sur sa jumelle',[p1('chaque'),p1('patte'),p1('sur'),p1('sa'),p1('jumelle')])]),
    question('05-question','05b-reponse','C',[phraseE('Une diagonale du rectangle :',[n2('une'),n2('diagonale'),n2('diagonale'),n2('rectangle'),n2('rectangle')]),phraseE(`est-ce un axe${NBSP}?`,[n2('Est-ce'),n2('un'),n2('axe')])],
      ['<span class="deux">oui, elle coupe le rectangle en deux</span>','<span class="deux">oui, comme dans le carré</span>','<span class="deux">non, les moitiés ne se superposent pas</span>'],
      [phraseE('les coins dépassent :',[p2('les'),p2('coins'),p2('dépassent'),p2('dépassent')]),phraseE('ce n\'est pas un axe',[p2('Couper'),p2('ne'),p2('pas'),p2('pas'),p2('pas')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Lequel est<br>un axe&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les feuilles de la scientifique",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
