/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 101 : « Les sculptures de la sculptrice », 19/12/2026 (mère n° 18).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-symetrie-defi-paysage.json.
   Lise, sculptrice : la méthode (plier, coins, compter) ; triangle équilatéral 3 axes ; isocèle 1 axe.
   Q1 losange sans angle droit : combien d'axes ? → A 2 (ses diagonales) ; Q2 carré, hexagone régulier, cercle : le plus d'axes ? → C le cercle (une infinité).
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR101P). Sculptures en bois : fond #deb887, trait #8a5a2b.
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR101P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR101P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR101P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR101P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR101P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR101P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR101P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR101P(c,txt,0,0,taille,'','',false); texteSR101P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR101P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR101P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR101P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR101P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR101P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR101P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR101P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE SCULPTURE en bois : le polygone P */
function boisSR101P(c,P){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fillStyle='#deb887'; c.fill(); c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.lineJoin='round'; c.stroke(); }
/* UN AXE en pointillés de p à q, prolongé de e de chaque côté, qui pousse à t */
function axeSR101P(c,T,t,p,q,coul='#2b8a3e',e=34){ if(T<t) return; const d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d, k=Math.min(1,(T-t)/.4);
  const a=[p[0]-ux*e,p[1]-uy*e], L=(d+2*e)*k, b=[a[0]+ux*L,a[1]+uy*L];
  c.save(); c.setLineDash([20,12]); c.lineCap='round'; c.strokeStyle='#f8f9fa'; c.lineWidth=13; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.stroke(); c.strokeStyle=coul; c.lineWidth=7; c.stroke(); c.restore(); }

FILMS['symetrie-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.935,"01-methode":9.68,"02-equilateral":7.145,"03-isocele":5.84,"04-question":12.25,"04b-reponse":12.525,"05-question":20.24,"05b-reponse":10.52,"06-appris":12.36,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-methode":1.2,"02-equilateral":1.2,"03-isocele":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['symetrie-defi'];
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
  const m0=M('00-accroche'), m1=M('01-methode'), m2=M('02-equilateral'), m3=M('03-isocele'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Lise')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const VIOLET='#5f3dc4', mil=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
  const clair=(c,x1=1300)=>{ c.fillStyle='#fff4e6'; c.fillRect(-120,0,x1+120,720); };
  const TE=polySR101P(3,250,410,230), TI=[[250,110],[110,620],[390,620]];
  const LO=[[200,110],[350,370],[200,630],[50,370]];
  const CA=polySR101P(4,-20,320,80,-Math.PI/4), HX=polySR101P(6,180,320,80,-Math.PI/2), CE=[400,320]; /* 19/12 : formes plus petites et espacées, axes séparés, loin du bord */
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR101P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR101P(c,T,mA('triangle'),'triangle équilatéral : 3 axes',-60,150,50,CRAIE.jaune,1180);
      ligneSR101P(c,T,mA('losange'),'losange : 2 axes',-60,280,50,CR,1180);
      ligneSR101P(c,T,mA('carré'),'carré : 4 axes',-60,410,50,CR,1180);
      ligneSR101P(c,T,mA('cercle'),'cercle : une infinité',-60,540,50,CRAIE.jaune,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : carré, hexagone, cercle */
      clair(c,520); boisSR101P(c,CA); boisSR101P(c,HX); c.fillStyle='#deb887'; c.strokeStyle='#8a5a2b'; c.lineWidth=10; c.beginPath(); c.arc(...CE,76,0,7); c.fill(); c.stroke();
      et(n2('carré'),'carré',-20,470,34,BLEU,{fond:'#fff'}); et(n2('hexagone'),['hexagone','régulier'],180,485,34,BLEU,{fond:'#fff'}); et(n2('cercle'),'cercle',400,470,34,BLEU,{fond:'#fff'});
      if(!rep) et(n2('Laquelle'),`le plus d'axes${NBSP}?`,200,630,40,ROSE,{lueur:1,maxW:600});
      else { const t1=p2('quatre'), t2=p2('six'), t3=p2('infinité');
        [[0,2],[1,3],[0,1],[1,2]].forEach(([i,j],k)=>{ const a=k<2?CA[i]:mil(CA[i],CA[j]), b=k<2?CA[i+2]:mil(CA[i+2],CA[(j+2)%4]); axeSR101P(c,T,t1+k*.2,a,b,'#2b8a3e',14); });
        for(let k=0;k<3;k++){ axeSR101P(c,T,t2+k*.15,HX[k],HX[k+3],'#2b8a3e',14); axeSR101P(c,T,t2+.45+k*.15,mil(HX[k],HX[k+1]),mil(HX[k+3],HX[(k+4)%6]),'#e67700',14); }
        if(T>=t3) for(let k=0;k<8;k++){ const a=T*.6+k*Math.PI/8, dx=Math.cos(a)*90, dy=Math.sin(a)*90; axeSR101P(c,T,t3,[CE[0]-dx,CE[1]-dy],[CE[0]+dx,CE[1]+dy],k%2?'#e67700':'#2b8a3e',0); }
        et(t1,'4',-20,575,56,VERT,{fond:'#fff'}); et(t2,'6',180,585,56,VERT,{fond:'#fff'}); et(t3,'une infinité',400,575,36,ROSE,{lueur:1,fond:'#fff',maxW:200});
        et(p2('diamètre'),`chaque diamètre est un axe`,200,660,36,VERT,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : le losange */
      clair(c,520); boisSR101P(c,LO);
      if(!rep) et(n1('Combien'),`combien d'axes${NBSP}?`,200,680,40,ROSE,{lueur:1,maxW:600});
      else { axeSR101P(c,T,p1('diagonales'),LO[0],LO[2],'#2b8a3e',18); axeSR101P(c,T,p1('diagonales')+.3,LO[1],LO[3],'#2b8a3e',18); /* 19/12 : l'axe ne touche plus « ses 2 diagonales » */
        et(p1('diagonales'),'ses 2 diagonales',200,40,36,VERT,{lueur:1,maxW:600});
        if(T>=p1('milieux')){ axeSR101P(c,T,p1('milieux'),mil(LO[0],LO[1]),mil(LO[2],LO[3]),'#e03131',16); et(p1('marchent'),['par les','milieux :','ça dépasse'],408,160,32,ROUGE,{maxW:200}); }
        if(T>=p1('confond')) et(p1('confond'),[`B : c'est`,'pour le carré'],408,580,32,ROUGE,{maxW:200}); }
    } else if(T>=l1){
      clair(c);
      if(T>=l3){ boisSR101P(c,TI); if(T>=m3('égaux')){ codeSR101P(c,TI[0],TI[1],2,VIOLET); codeSR101P(c,TI[0],TI[2],2,VIOLET); }
        axeSR101P(c,T,m3('seul'),TI[0],mil(TI[1],TI[2]));
        et(m3('isocèle'),'triangle isocèle',880,170,48,BLEU,{maxW:480}); et(m3('seul'),'1 seul axe',880,340,52,VERT,{lueur:1,maxW:480}); et(m3('égaux'),['entre ses 2','côtés égaux'],880,510,44,VIOLET,{maxW:480});
      } else if(T>=l2){ boisSR101P(c,TE); for(let k=0;k<3;k++) axeSR101P(c,T,m2('trois')+k*.4,TE[k],mil(TE[(k+1)%3],TE[(k+2)%3]));
        et(m2('équilatéral'),['triangle','équilatéral'],880,160,48,BLEU,{maxW:480}); et(m2('trois'),'3 axes',880,330,56,VERT,{lueur:1,maxW:480}); et(m2('sommet'),[`d'un sommet au milieu`,`du côté d'en face`],880,510,40,ROSE,{maxW:480});
      } else { ardoise(c);
        ligneSR101P(c,T,l1,'Défi :',-60,110,54,CRAIE.jaune,1180);
        ligneSR101P(c,T,m1('plie'),'1. je plie dans ma tête',-60,250,52,CR,1180);
        ligneSR101P(c,T,m1('coin'),'2. chaque coin retombe sur un coin',-60,390,52,CR,1180);
        ligneSR101P(c,T,m1('compte'),'3. je compte tous les axes',-60,530,52,CR,1180); }
    } else { /* l'accroche : l'atelier */
      c.fillStyle='#f3e5d0'; c.fillRect(-120,0,1300,720); c.fillStyle='#c99a6b'; c.fillRect(-120,580,1300,140);
      c.fillStyle='#e8c39e'; for(let i=0;i<40;i++){ const x=-100+((i*137)%1250), y=600+((i*53)%100); c.beginPath(); c.ellipse(x,y,14,5,i,0,7); c.fill(); }
      boisSR101P(c,polySR101P(3,720,380,240));
      persoSR101P(c,200,720,.95,{peau:'#f1c27d',cheveux:'#a9713a',coupe:'long',haut:'#1c7ed6',bas:'#495057',tablier:'#868e96',mains:[[120,-260+Math.sin(T*6)*20],[150,-220]]});
      et(m0('Lise'),'Lise',200,50,52,BLEU); et(m0('sculptrice'),'sculptrice',720,50,48,VERT,{maxW:700}); et(m0('axes'),'tous les axes de symétrie',720,662,46,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','A',[phraseE(`Combien d'axes de symétrie`,[n1('Combien'),n1("d'axes"),n1('de'),n1('symétrie')]),phraseE(`a ce losange${NBSP}?`,[n1('a'),n1('ce'),n1('losange')])],
      ['2','4','1'],
      [phraseE('ses 2 diagonales',[p1('Ses'),p1('deux'),p1('diagonales')]),phraseE(`4, c'est pour le carré`,[p1("c'est"),p1("c'est"),p1('pour'),p1('le'),p1('carré')])]),
    question('05-question','05b-reponse','C',[phraseE('Un carré, un hexagone régulier, un cercle :',[n2('un'),n2('carré'),n2('un',2),n2('hexagone'),n2('régulier'),n2('un',3),n2('cercle'),n2('cercle')]),phraseE(`lequel a le plus d'axes${NBSP}?`,[n2('Laquelle'),n2('a'),n2('le'),n2('plus'),n2("d'axes")])],
      ['le carré',`<span class="deux">l'hexagone régulier</span>`,'le cercle'],
      [phraseE('carré 4, hexagone 6,',[p2('carré'),p2('quatre'),p2("l'hexagone"),p2('six')]),phraseE('cercle : une infinité',[p2('cercle'),p2('cercle'),p2('une'),p2('infinité')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,`Combien<br>d'axes&nbsp;?`);
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les sculptures de la sculptrice",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
