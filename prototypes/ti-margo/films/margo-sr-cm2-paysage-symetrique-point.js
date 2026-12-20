/* ============================================================
   Série Ti Margo, symétrie et repérage CM2 (lot 11 de la fin du CM2) — PAYSAGE 99 : « La moustache du barbier », 19/12/2026 (mère n° 17).
   Voix (« go » du 19/12) : manim/voix/margo-sr-cm2-symetrique-point-paysage.json.
   Ilyes, barbier : le bout E de la moustache, tout droit vers l'axe à angle droit (4 carreaux), encore 4 de l'autre côté → E′.
   Q1 F à 3 carreaux à droite : son symétrique ? → C à 3 carreaux à gauche de l'axe ; Q2 G sur l'axe : son symétrique ? → B G lui-même.
   Ceinture blanche. Dessins propres à l'épisode (suffixe SR99P). Quadrillage : carreau 40 px, axe x = 200.
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleSR99P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteSR99P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteSR99P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqSR99P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteSR99P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteSR99P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneSR99P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteSR99P(c,txt,0,0,taille,'','',false); texteSR99P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteSR99P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoSR99P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polySR99P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeSR99P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreSR99P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsSR99P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrSR99P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function pointSR99P(c,p,q,coul,lw=7,dash=[22,14]){ c.save(); c.setLineDash(dash); c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); c.restore(); }
function grilleSR99P(c,ax,y0,s,cmin,cmax,rmax){ c.fillStyle='#fff'; c.fillRect(ax+cmin*s,y0,(cmax-cmin)*s,rmax*s);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let k=cmin;k<=cmax;k++){ c.beginPath(); c.moveTo(ax+k*s,y0); c.lineTo(ax+k*s,y0+rmax*s); c.stroke(); }
  for(let r=0;r<=rmax;r++){ c.beginPath(); c.moveTo(ax+cmin*s,y0+r*s); c.lineTo(ax+cmax*s,y0+r*s); c.stroke(); } }
function croixSR99P(c,x,y,coul,r=18){ c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(x-r,y-r); c.lineTo(x+r,y+r); c.moveTo(x+r,y-r); c.lineTo(x-r,y+r); c.stroke(); }

FILMS['symetrique-point']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.785,"01-axe":9.41,"02-perpendiculaire":5.49,"03-reporter":8.74,"04-question":18.775,"04b-reponse":15.16,"05-question":17.95,"05b-reponse":11.385,"06-appris":11.425,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-axe":1.2,"02-perpendiculaire":1.2,"03-reporter":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['symetrique-point'];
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
  const m0=M('00-accroche'), m1=M('01-axe'), m2=M('02-perpendiculaire'), m3=M('03-reporter'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Ilyes')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const AX=200, Y0=120, S=40, P=(k,r)=>[AX+k*S,Y0+r*S];
  const E=P(-4,6), E2=P(4,6), F=P(3,8), F2=P(-3,8), FB=P(-6,8), Gp=P(0,4);
  const rond=(c,p,r,coul)=>{ c.fillStyle=coul; c.beginPath(); c.arc(p[0],p[1],r,0,7); c.fill(); };
  const nez=c=>{ c.fillStyle='#ffd8a8'; c.strokeStyle='#d9480f'; c.lineWidth=5; c.beginPath(); c.moveTo(...P(0,1.6)); c.lineTo(...P(-1,4)); c.lineTo(...P(1,4)); c.closePath(); c.fill(); c.stroke(); };
  const moust=(c,s)=>{ c.strokeStyle='#5c3b1e'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(...P(0,4.8)); c.quadraticCurveTo(...P(s*2.2,4.2),...P(s*4,6)); c.stroke(); };
  const grille=c=>{ grilleSR99P(c,AX,Y0,S,-7,7,11); pointSR99P(c,[AX,Y0-20],[AX,Y0+11*S+20],'#2b8a3e',7); };
  /* n carreaux sur la ligne r, du côté sens, à partir du k0-ième ; versAxe : numérotés depuis le point vers l'axe */
  const compte=(c,T,t,r,sens,n,coul,{k0=0,versAxe=true,dy=-26}={})=>{ const y=Y0+r*S; for(let i=0;i<n;i++) if(T>=t+i*.3){ const k=versAxe?k0+n-1-i:k0+i, x0=AX+sens*k*S, x1=AX+sens*(k+1)*S;
    c.save(); c.globalAlpha=.6; c.strokeStyle=coul; c.lineWidth=12; c.beginPath(); c.moveTo(x0+sens*3,y); c.lineTo(x1-sens*3,y); c.stroke(); c.restore(); etiqSR99P(c,T,t+i*.3,String(i+1),(x0+x1)/2,y+dy,24,coul,{fond:'#fff'}); } };
  const nom=(c,T,t,txt,p,dx,dy,coul)=>etiqSR99P(c,T,t,txt,p[0]+dx,p[1]+dy,30,coul,{fond:'#fff3bf'});
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqSR99P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneSR99P(c,T,mA('vais'),`1. je vais vers l'axe, à angle droit`,-60,200,52,CRAIE.jaune,1180);
      ligneSR99P(c,T,mA('reporte'),`2. même distance, de l'autre côté`,-60,350,52,CR,1180);
      ligneSR99P(c,T,mA('bouge'),`3. un point de l'axe ne bouge pas`,-60,500,52,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : G sur l'axe */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); grille(c); nez(c); moust(c,-1); moust(c,1);
      const vu=!rep||T>=p2('lui-même')||Math.sin(T*9)>0; if(vu) rond(c,Gp,12,'#c2255c'); nom(c,T,n2('G'),'G',Gp,72,-36,ROSE); /* 19/12 : à droite du nez, plus sur sa pointe */
      if(!rep) et(n2('Quel'),`son symétrique${NBSP}?`,200,630,40,ROSE,{lueur:1,maxW:600});
      else { et(p2('zéro'),`G : 0 carreau de l'axe`,200,622,36,BLEU,{maxW:600}); et(p2('bouge'),`un point de l'axe ne bouge pas`,200,48,32,VERT,{lueur:1,maxW:600}); } /* corr-3 (20/12) : la phrase verte en haut, loin de « G : 0 » et de l'axe */
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : le point F */
      c.fillStyle='#fff9db'; c.fillRect(-120,0,640,720); grille(c); nez(c); moust(c,-1); moust(c,1);
      rond(c,F,12,'#1c7ed6'); nom(c,T,n1('F'),'F',F,0,-36,BLEU); compte(c,T,n1('trois')-.6,8,1,3,BLEU,{dy:30});
      if(!rep) et(n1('Où'),`où est son symétrique${NBSP}?`,200,630,40,ROSE,{lueur:1,maxW:600});
      else { compte(c,T,p1('trois')-.6,8,-1,3,ROSE,{versAxe:false,dy:30}); if(T>=p1('trois')){ rond(c,F2,12,'#c2255c'); nom(c,T,p1('trois'),'F′',F2,0,-36,ROSE); }
        if(T>=p1('six')){ croixSR99P(c,...FB,'#e03131'); et(p1('six'),'B : 6, compté depuis F',200,668,30,ROUGE,{maxW:600}); }
        et(p1('distance'),`même distance, de l'autre côté`,200,48,32,VERT,{lueur:1,maxW:600}); } /* corr-3 : en haut, loin du quadrillage */ /* 19/12 : le halo ne touche plus « B : 6 » */
    } else if(T>=l1){ c.fillStyle='#fff9db'; c.fillRect(-120,0,1300,720); grille(c); nez(c); moust(c,-1);
      rond(c,E,12,'#1c7ed6'); nom(c,T,m1('E'),'E',E,-36,0,BLEU);
      if(T>=l2){ const t0=m2('quatre')-.9; compte(c,T,t0,6,-1,4,BLEU,{dy:30}); /* 19/12 : numéros sous la ligne, pas sur la moustache */
        if(T>=m2('pars')) pointSR99P(c,E,P(0,6),'rgba(28,126,214,.5)',4,[8,8]);
        if(T>=m2('angle')){ c.strokeStyle='#e03131'; c.lineWidth=4; c.strokeRect(AX-22,Y0+6*S-22,22,22); } }
      if(T>=l3){ compte(c,T,m3('quatre')-.9,6,1,4,ROSE,{versAxe:false,dy:30}); if(T>=m3('Voici')){ rond(c,E2,12,'#c2255c'); nom(c,T,m3('Voici'),'E′',E2,36,0,ROSE); } if(T>=m3('symétrique')) moust(c,1); }
      if(T>=l3){ et(m3('continue'),['je continue tout droit :','encore 4 carreaux'],880,190,42,ROSE,{maxW:480}); et(m3('Voici'),['E′ (E prime) :','le symétrique de E'],880,430,46,VERT,{lueur:1,maxW:480}); }
      else if(T>=l2){ et(m2('pars'),[`de E, tout droit`,`vers l'axe`],880,170,44,BLEU,{maxW:480}); et(m2('angle'),'à angle droit',880,340,46,ROUGE,{maxW:480}); et(m2('quatre'),'4 carreaux',880,500,52,BLEU,{lueur:1,maxW:480}); }
      else { et(m1("L'axe"),[`l'axe passe`,`au milieu du nez`],880,170,44,VERT,{maxW:480}); et(m1('E'),'le bout : le point E',880,340,44,BLEU,{maxW:480}); et(m1('cherche'),[`son symétrique,`,`de l'autre côté ?`],880,510,44,ROSE,{lueur:1,maxW:480}); }
    } else { /* l'accroche : le salon du barbier */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,720); c.fillStyle='#e9d8c4'; c.fillRect(-120,560,1300,160);
      c.fillStyle='#862e2e'; c.fillRect(420,330,160,170); c.fillRect(440,250,120,90); c.fillStyle='#495057'; c.fillRect(490,500,20,70); c.fillRect(450,560,100,14);
      grilleSR99P(c,860,150,26,-7,7,11); c.save(); c.translate(860-AX*.65,150-Y0*.65); c.scale(.65,.65); nez(c); moust(c,-1); if(T>=m0('symétrique')) moust(c,1); c.restore();
      persoSR99P(c,200,720,.95,{peau:'#c68642',cheveux:'#212529',haut:'#f8f9fa',bas:'#212529',tablier:'#343a40',mains:[[-60,-250],[100,-300]]});
      c.strokeStyle='#868e96'; c.lineWidth=7; c.beginPath(); c.moveTo(280,400); c.lineTo(330,440); c.moveTo(330,400); c.lineTo(280,440); c.stroke();
      et(m0('Ilyes'),'Ilyes',200,50,52,BLEU); et(m0('barbier'),'barbier : barbes et moustaches',700,50,44,VERT,{maxW:800}); et(m0('symétrique'),'une moustache symétrique',700,662,46,ORANGE,{lueur:1,maxW:800});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE(`F est à 3 carreaux à droite de l'axe.`,[n1('F'),n1('est'),n1('à'),n1('trois'),n1('carreaux'),n1('à',2),n1('droite'),n1('de'),n1("l'axe")]),phraseE(`Où est son symétrique${NBSP}?`,[n1('Où'),n1('est',2),n1('son'),n1('symétrique')])],
      [`<span class="deux">à 3 carreaux à droite de F</span>`,`<span class="deux">à 6 carreaux à gauche de l'axe</span>`,`<span class="deux">à 3 carreaux à gauche de l'axe</span>`],
      [phraseE(`même distance, de l'autre côté :`,[p1('même'),p1('distance'),p1('de'),p1("l'autre"),p1('côté'),p1('côté')]),phraseE(`3 carreaux à gauche`,[p1('trois'),p1('carreaux'),p1('à',2),p1('gauche')])]),
    question('05-question','05b-reponse','B',[phraseE(`G est pile sur l'axe.`,[n2('G'),n2('est'),n2('pile'),n2('sur'),n2("l'axe")]),phraseE(`Quel est son symétrique${NBSP}?`,[n2('Quel'),n2('est',2),n2('son'),n2('symétrique')])],
      [`<span class="deux">un point de l'autre côté, à 1 carreau</span>`,`<span class="deux">le point G lui-même</span>`,`<span class="deux">il n'en a pas</span>`],
      [phraseE(`0 carreau de l'axe :`,[p2('zéro'),p2('carreau'),p2('de'),p2("l'axe"),p2("l'axe")]),phraseE('G lui-même',[p2('G',2),p2('lui-même')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Où est le<br>symétrique&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La moustache du barbier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
