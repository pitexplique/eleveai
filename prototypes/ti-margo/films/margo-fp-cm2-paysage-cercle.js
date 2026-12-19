/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 90 : « La piste du directeur de cirque », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-cercle-paysage.json.
   Arthur trace sa piste : centre O, rayon (6,5 m), diamètre = 2 rayons (13 m).
   Q1 [OE], [EF] (passe par O), [GH] → B [EF] ; Q2 cerceau de diamètre 80 cm → rayon A 40 cm.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP90P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP90P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP90P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP90P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP90P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP90P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP90P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP90P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP90P(c,txt,0,0,taille,'','',false); texteFP90P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP90P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP90P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP90P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP90P(c,p,q,n,coul='#5f3dc4',L=44){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP90P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP90P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP90P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
function segFP90P(c,p,q,coul,lw=10){ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q); c.stroke(); }
function pointFP90P(c,x,y,coul='#212529',r=9){ c.fillStyle=coul; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
function nomFP90P(c,s,x,y,coul='#212529',t=44){ c.font=`italic 800 ${t}px Cambria, Georgia, serif`; c.textAlign='center'; c.textBaseline='middle'; c.lineWidth=6; c.strokeStyle='#fff'; c.strokeText(s,x,y); c.fillStyle=coul; c.fillText(s,x,y); }
/* LA PISTE vue d'en haut : sable et bord rouge ; a = angle déjà tracé (2π = tout) */
function pisteFP90P(c,x,y,R,a=7){ c.fillStyle='#ffe8cc'; c.beginPath(); c.arc(x,y,R,0,7); c.fill(); c.strokeStyle='#e03131'; c.lineWidth=12; c.beginPath(); c.arc(x,y,R,0,Math.min(a,7)); c.stroke(); }

FILMS['cercle']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":8.435,"01-centre":8.81,"02-rayon":8.03,"03-diametre":8.57,"04-question":14.505,"04b-reponse":12.975,"05-question":19.67,"05b-reponse":13.2,"06-appris":9.955,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-centre":1.2,"02-rayon":1.2,"03-diametre":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['cercle'];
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
  const m0=M('00-accroche'), m1=M('01-centre'), m2=M('02-rayon'), m3=M('03-diametre'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Arthur')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const O=[380,380], RP=240, O1=[200,350], R1=190, E1=[O1[0]-R1,350], F1=[O1[0]+R1,350], hG=Math.sqrt(R1*R1-120*120), G1=[O1[0]-hG,230], H1=[O1[0]+hG,230];
  const O2=[200,360], R2=190, AD=-.35, DIA=[[O[0]-RP*Math.cos(AD),O[1]-RP*Math.sin(AD)],[O[0]+RP*Math.cos(AD),O[1]+RP*Math.sin(AD)]];
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP90P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP90P(c,T,mA('rayon'),'rayon : du centre au cercle',-60,220,58,CRAIE.jaune,1180);
      ligneFP90P(c,T,mA('diamètre'),'diamètre : passe par le centre',-60,370,58,CRAIE.jaune,1180);
      ligneFP90P(c,T,mA('vaut'),'diamètre = 2 rayons',-60,520,60,CR,1180);
    } else if(T>=q2){ const rep=T>=r2; /* question 2 : le cerceau */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,640,720); c.strokeStyle='#f76707'; c.lineWidth=22; c.beginPath(); c.arc(...O2,R2,0,7); c.stroke(); c.strokeStyle='#ffd43b'; c.lineWidth=6; c.setLineDash([20,30]); c.beginPath(); c.arc(...O2,R2,0,7); c.stroke(); c.setLineDash([]);
      if(T>=n2('diamètre')){ c.setLineDash([14,10]); segFP90P(c,[O2[0]-R2,O2[1]],[O2[0]+R2,O2[1]],'#c2255c',7); c.setLineDash([]); pointFP90P(c,...O2); et(n2('quatre-vingts'),'80 cm',O2[0],O2[1]-50,40,ROSE); }
      if(!rep){ et(n2('cerceau'),'le cerceau',200,70,46,BLEU,{maxW:560}); }
      else { if(T>=p2('rayon')) segFP90P(c,O2,[O2[0]+R2,O2[1]],'#1c7ed6',12); if(T>=p2('quarante')) et(p2('quarante'),'40 cm',O2[0]+R2/2,O2[1]+50,40,BLEU);
        formuleFP90P(c,T,[[p2('quatre-vingts'),'80'],[p2('divisé'),' ÷ 2'],[p2('quarante')-.1,' = '],[p2('quarante'),'40 cm',VERT]],200,70,44,{maxW:560});
        et(p2('multiplié'),'✗ B : 80 × 2',200,612,34,ROUGE,{maxW:580}); et(p2('confond'),'✗ C : c\'est le diamètre',200,668,34,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 : trois segments */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,640,720); pisteFP90P(c,...O1,R1);
      const vu=(L)=>!rep&&T>=n1(L)&&T<n1(L)+1.4;
      segFP90P(c,E1,F1,rep&&T>=p1('E')?'#e64980':vu('B')?'#f783ac':'#fd7e14',16); segFP90P(c,G1,H1,vu('C')?'#f783ac':'#7048e8',10); segFP90P(c,O1,E1,vu('A')?'#f783ac':'#1c7ed6',8);
      const bat=rep&&T>=p1('O')&&T<p1('O')+1.6&&Math.sin(T*12)>0; pointFP90P(c,...O1,bat?'#e03131':'#212529',bat?14:9); for(const p of [E1,F1,G1,H1]) pointFP90P(c,...p,'#212529',7);
      nomFP90P(c,'O',O1[0],O1[1]+40); nomFP90P(c,'E',E1[0]-34,E1[1]); nomFP90P(c,'F',F1[0]+34,F1[1]); nomFP90P(c,'G',G1[0]-26,G1[1]-30); nomFP90P(c,'H',H1[0]+26,H1[1]-30);
      if(!rep) et(n1('diamètre'),`lequel est un diamètre${NBSP}?`,200,70,40,ROSE,{lueur:1,maxW:580});
      else { et(p1('diamètre'),'E F : un diamètre',200,70,44,VERT,{lueur:T<p1('O',2)?1:0,maxW:560});
        et(p1('rayon'),'✗ A : O E est un rayon',200,612,34,ROUGE,{maxW:580}); et(p1('passe'),'✗ C : G H ne passe pas par O',200,668,34,ROUGE,{maxW:580}); }
    } else if(T>=l1){ c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,720);
      if(T>=l3){ pisteFP90P(c,...O,RP); segFP90P(c,...DIA,'#e64980',12); pointFP90P(c,...O); nomFP90P(c,'O',O[0]+10,O[1]+46);
        if(T>=m3('treize')){ const [x,y]=[O[0]+90*Math.cos(AD)+86*Math.sin(AD),O[1]+90*Math.sin(AD)-86*Math.cos(AD)]; et(m3('treize'),'13 m',x,y,44,ROSE); }
        et(m3('diamètre'),['diamètre :','passe par le centre'],870,260,48,VERT,{lueur:1,maxW:380}); et(m3('vaut'),'= 2 rayons',870,460,54,ORANGE,{maxW:380}); }
      else if(T>=l2){ pisteFP90P(c,...O,RP); segFP90P(c,O,[O[0]+RP,O[1]],T>=m2('corde')?'#1c7ed6':'#868e96',10); pointFP90P(c,...O); nomFP90P(c,'O',O[0],O[1]+44);
        if(T>=m2('six')) et(m2('six'),'6,5 m',O[0]+RP/2,O[1]-48,44,BLEU);
        et(m2('rayon'),['rayon :','du centre au cercle'],870,300,50,VERT,{lueur:1,maxW:380}); }
      else { const tc=m1('corde'), a=T<tc?0:2*Math.PI*lisse(entreE(T,m1('tour')-1.2,m1('tour')+1.4));
        c.fillStyle='rgba(255,232,204,.45)'; c.beginPath(); c.arc(...O,RP,0,7); c.fill(); pisteFP90P(c,...O,RP,a<.01?0:a);
        if(T>=tc){ const ang=a, px=O[0]+RP*Math.cos(ang), py=O[1]+RP*Math.sin(ang); segFP90P(c,O,[px,py],'#a0642c',5); pointFP90P(c,px,py,'#e03131',12); }
        if(T>=m1('piquet')){ c.fillStyle='#8a5a2b'; c.fillRect(O[0]-7,O[1]-34,14,34); pointFP90P(c,...O); }
        if(T>=m1('O')) nomFP90P(c,'O',O[0]-30,O[1]+40);
        et(m1('centre'),['O :','le centre'],870,300,54,VERT,{lueur:1,maxW:380}); }
    } else { /* l'accroche : sous le chapiteau */
      for(let k=0;k<14;k++){ c.fillStyle=k%2?'#fff5f5':'#e03131'; c.beginPath(); c.moveTo(530,-40); c.lineTo(-120+k*100,470); c.lineTo(-20+k*100,470); c.closePath(); c.fill(); }
      c.fillStyle='#5c3a1e'; c.fillRect(-120,470,1300,250); c.fillStyle='#ffe8cc'; c.strokeStyle='#e03131'; c.lineWidth=16; c.beginPath(); c.ellipse(640,590,400,95,0,0,7); c.fill(); c.stroke();
      persoFP90P(c,60,720,.92,{peau:'#e0ac69',cheveux:'#212529',haut:'#c92a2a',bas:'#212529',mains:[[-66,-250],[110,-320]]});
      const ht=720-.92*452; c.fillStyle='#212529'; c.fillRect(60-46,ht-10,92,12); c.fillRect(60-30,ht-80,60,72); c.fillStyle='#c92a2a'; c.fillRect(60-30,ht-26,60,12);
      et(m0('Arthur'),'Arthur',60,40,50,BLEU); et(m0('directeur'),'directeur de cirque',470,48,46,VERT,{maxW:560}); et(m0('cercle'),'un grand cercle',700,410,50,ORANGE,{lueur:1});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','B',[phraseE('Lequel est',[n1('Lequel'),n1('est')]),phraseE(`un diamètre${NBSP}?`,[n1('un'),n1('diamètre')])],
      ['<span class="deux">[OE]</span>','<span class="deux">[EF]</span>','<span class="deux">[GH]</span>'],
      [phraseE('E F passe par O,',[p1('E'),p1('F'),p1('passant'),p1('par'),p1('O')]),phraseE('un diamètre',[p1('un'),p1('diamètre')])]),
    question('05-question','05b-reponse','A',[phraseE('Diamètre 80 cm.',[n2('diamètre'),n2('quatre-vingts'),n2('centimètres')]),phraseE(`Son rayon${NBSP}?`,[n2('son'),n2('rayon')])],
      ['<span class="deux">40 cm</span>','<span class="deux">160 cm</span>','<span class="deux">80 cm</span>'],
      [phraseE('80 ÷ 2 = 40 cm',[p2('quatre-vingts'),p2('divisé'),p2('deux'),p2('quarante')-.1,p2('quarante'),p2('centimètres')])])
  ];
  miniPaysageE(outils,fin('00-accroche')-.3,'Rayon ou<br>diamètre&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"La piste du directeur de cirque",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
