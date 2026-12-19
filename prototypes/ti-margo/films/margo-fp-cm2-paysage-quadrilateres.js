/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — PAYSAGE 89 : « Les pièces du couturier », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-quadrilateres-paysage.json.
   Elio, couturier : quadrilatère (4 côtés) ; rectangle (4 angles droits) ; carré (4 angles droits et 4 côtés égaux) ; losange (4 côtés égaux).
   Q1 poche 4 × 12 cm, 4 angles droits → C carré ; Q2 col 4 × 8 cm, aucun angle droit → A losange.
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP89P).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleFP89P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteFP89P(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteFP89P(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP89P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP89P(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP89P(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneFP89P(c,T,t,txt,x,y,taille,coul,maxW=1170){ if(T<t) return; const w=texteFP89P(c,txt,0,0,taille,'','',false); texteFP89P(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'#ff6b6b'); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP89P(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoFP89P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,taches=null,gilet=0,bandes='#e9ff70',cheveux='#3b2314',coupe='court',coiffe=null,gants=null,mains=[[-74,-250],[74,-250]]}={}){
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
function polyFP89P(n,x,y,R,rot=-Math.PI/2){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
/* PETITS TRAITS de codage (n) au milieu de p → q */
function codeFP89P(c,p,q,n,coul='#e64980',L=40){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=8; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*16, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* LE PETIT CARRÉ de l'angle droit en o, côtés vers a et b */
function carreFP89P(c,o,a,b,{coul='#1c7ed6',s=38}={}){ const u=[(a[0]-o[0]),(a[1]-o[1])], v=[(b[0]-o[0]),(b[1]-o[1])], nu=Math.hypot(...u), nv=Math.hypot(...v);
  const p1=[o[0]+u[0]/nu*s,o[1]+u[1]/nu*s], p3=[o[0]+v[0]/nv*s,o[1]+v[1]/nv*s], p2=[p1[0]+v[0]/nv*s,p1[1]+v[1]/nv*s];
  c.strokeStyle=coul; c.lineWidth=7; c.lineJoin='miter'; c.beginPath(); c.moveTo(...p1); c.lineTo(...p2); c.lineTo(...p3); c.stroke(); }
/* le point à côté du segment p → q, côté opposé au centre g, à e px */
function horsFP89P(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
const ctrFP89P=P=>[P.reduce((a,p)=>a+p[0],0)/P.length,P.reduce((a,p)=>a+p[1],0)/P.length];
/* UNE PIÈCE DE TISSU P (sommets) : fond, bord, couture en pointillés à l'intérieur ; cotes = couleur des côtés éclairés (fonction de i) */
function pieceFP89P(c,P,fond,cotes=()=>null){ const C=ctrFP89P(P); c.fillStyle=fond; c.strokeStyle='#495057'; c.lineWidth=6; c.lineJoin='round'; c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=3; c.setLineDash([12,9]); c.beginPath(); P.map(p=>[C[0]+(p[0]-C[0])*.88,C[1]+(p[1]-C[1])*.88]).forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.stroke(); c.setLineDash([]);
  P.forEach((p,i)=>{ const k=cotes(i); if(!k) return; c.strokeStyle=k; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...P[(i+1)%P.length]); c.stroke(); }); }
const coinsFP89P=(c,P,o)=>P.forEach((p,i)=>carreFP89P(c,p,P[(i+1)%4],P[(i+3)%4],o));
const traitsFP89P=(c,P,o)=>P.forEach((p,i)=>codeFP89P(c,p,P[(i+1)%4],1,o||'#5f3dc4',44));

FILMS['quadrilateres']=function(outils){
  const NBSP='\u00a0';
  const DUR={"00-accroche":9.695,"01-quadrilatere":6.44,"02-rectangle-carre":8.07,"03-losange":6.35,"04-question":17.64,"04b-reponse":11.3,"05-question":17.785,"05b-reponse":9.98,"06-appris":8.23,"07-abonne":6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{"00-accroche":1.1,"01-quadrilatere":1.2,"02-rectangle-carre":1.2,"03-losange":1.2,"04-question":8.4,"04b-reponse":1.6,"05-question":8.4,"05b-reponse":1.6,"06-appris":1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['quadrilateres'];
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
  const m0=M('00-accroche'), m1=M('01-quadrilatere'), m2=M('02-rectangle-carre'), m3=M('03-losange'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Elio')-.08;
  const clig=(T,t,d=1.4)=>T>=t&&T<t+d?`rgba(240,101,149,${.55+.45*Math.sin(T*9)})`:null;
  const QUAD=[[170,540],[250,210],[620,260],[560,600]], RECT=[[100,250],[640,250],[640,560],[100,560]], CARRE=[[190,200],[550,200],[550,560],[190,560]];
  const LOS=[[380,140],[540,390],[380,640],[220,390]], POCHE=[[60,190],[340,190],[340,470],[60,470]], COL=[[200,150],[330,360],[200,570],[70,360]];
  const ROSEC='#f783ac';
  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqFP89P(c,T,t,txt,x,y,taille,coul,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneFP89P(c,T,mA('rectangle'),'rectangle : 4 angles droits',-60,220,60,CRAIE.jaune,1180);
      ligneFP89P(c,T,mA('losange'),'losange : 4 côtés égaux',-60,370,60,CRAIE.jaune,1180);
      ligneFP89P(c,T,mA('carré'),'carré : les deux à la fois !',-60,520,60,CR,1180);
    } else if(T>=q2){ const rep=T>=r2, C=ctrFP89P(COL); /* question 2 : le col */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,640,720); pieceFP89P(c,COL,'#748ffc',i=>!rep?clig(T,n2('quatre')):null);
      if(T>=n2('centimètres')) COL.forEach((p,i)=>{ const [x,y]=horsFP89P(p,COL[(i+1)%4],C,56); et(n2('centimètres'),'8 cm',x,y,36,ROSE); });
      if(!rep) et(n2('col'),T<n2('aucun')?'le col':'aucun angle droit',200,70,44,BLEU,{maxW:560});
      else { if(T>=p2('Quatre')) traitsFP89P(c,COL);
        if(T>=p2('angle')) COL.forEach(p=>{ const x=p[0]+(C[0]-p[0])*.22, y=p[1]+(C[1]-p[1])*.22; c.strokeStyle=ROUGE; c.lineWidth=6; c.beginPath(); c.moveTo(x-12,y-12); c.lineTo(x+12,y+12); c.moveTo(x+12,y-12); c.lineTo(x-12,y+12); c.stroke(); });
        et(p2('losange'),'4 côtés égaux : losange',200,70,40,VERT,{lueur:T<p2('Un',2)?1:0,maxW:560});
        et(p2('besoin'),'✗ B et C : il faut 4 angles droits',200,660,32,ROUGE,{maxW:600}); }
    } else if(T>=q1){ const rep=T>=r1, C=ctrFP89P(POCHE); /* question 1 : la poche */
      c.fillStyle='#fff4e6'; c.fillRect(-120,0,640,720); pieceFP89P(c,POCHE,'#ffa8a8',i=>!rep?clig(T,n1('quatre')):null);
      if(T>=n1('angles')) coinsFP89P(c,POCHE,{coul:BLEU,s:34});
      if(T>=n1('centimètres')) POCHE.forEach((p,i)=>{ const [x,y]=horsFP89P(p,POCHE[(i+1)%4],C,48); et(n1('centimètres'),'12 cm',x,y,34,ROSE); });
      if(!rep) et(n1('poche'),'la poche',200,70,46,BLEU,{maxW:560});
      else { if(T>=p1('côtés')) traitsFP89P(c,POCHE);
        et(p1('carré'),'le nom le plus précis : carré',200,70,38,VERT,{lueur:T<p1("C'est",2)?1:0,maxW:580});
        et(p1('aussi'),'aussi un rectangle et un losange',200,600,32,BLEU,{maxW:600}); et(p1('mot'),'mais « carré » dit tout !',200,662,36,ORANGE,{maxW:600}); }
    } else if(T>=l1){ c.fillStyle='#fff4e6'; c.fillRect(-120,0,1300,720);
      if(T>=l3){ pieceFP89P(c,LOS,'#b197fc',i=>T>=m3('quatre')&&T<m3('mais')?ROSEC:null); if(T>=m3('même')) traitsFP89P(c,LOS);
        et(m3('losange'),['losange :','4 côtés égaux'],860,300,54,VERT,{lueur:1,maxW:380}); et(m3('pas'),['✗ pas','d\'angle droit'],860,500,46,ROUGE,{maxW:380}); }
      else if(T>=m2('Le',2)){ pieceFP89P(c,CARRE,'#ffd43b'); if(T>=m2('angles',2)) coinsFP89P(c,CARRE,{coul:BLEU}); if(T>=m2('côtés')) traitsFP89P(c,CARRE);
        et(m2('carré'),['carré :','4 angles droits','et 4 côtés égaux'],860,360,50,VERT,{lueur:1,maxW:380}); }
      else if(T>=l2){ pieceFP89P(c,RECT,'#8ce99a'); if(T>=m2('angles')) coinsFP89P(c,RECT,{coul:BLEU});
        et(m2('rectangle'),['rectangle :','4 angles droits'],860,360,54,VERT,{lueur:1,maxW:380}); }
      else { pieceFP89P(c,QUAD,'#74c0fc',i=>T>=m1('côtés')&&T<m1('Mais')?ROSEC:null);
        et(m1('quadrilatère'),['quadrilatère :','4 côtés'],860,300,54,VERT,{lueur:1,maxW:380}); et(m1('nom'),['certains ont','un nom à eux'],860,500,44,ORANGE,{maxW:380}); }
    } else { /* l'accroche : l'atelier du couturier */
      c.fillStyle='#f3d9fa'; c.fillRect(-120,0,1300,720); c.fillStyle='#a0642c'; c.fillRect(250,470,930,40); c.fillStyle='#8a5a2b'; c.fillRect(290,510,24,210); c.fillRect(1110,510,24,210);
      c.fillStyle='#868e96'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(420+k*110,120,10,0,7); c.fill(); }
      if(T>=m0('pièces')){ const P1=[[320,460],[360,380],[500,390],[480,460]], P2=[[540,460],[540,370],[680,370],[680,460]], P3=[[730,460],[790,380],[880,380],[820,460]], P4=[[920,460],[940,360],[1070,400],[1060,460]];
        [[P1,'#ffa8a8'],[P2,'#8ce99a'],[P3,'#b197fc'],[P4,'#74c0fc']].forEach(([P,k])=>pieceFP89P(c,P,k,i=>clig(T,m0('quatre'),2))); }
      persoFP89P(c,90,720,.95,{peau:'#f1c27d',cheveux:'#5c3a1e',haut:'#1c7ed6',bas:'#343a40',mains:[[-70,-250],[120,-270]]});
      c.strokeStyle='#ffd43b'; c.lineWidth=12; c.beginPath(); c.moveTo(70,720-.95*400); c.lineTo(60,720-.95*230); c.moveTo(112,720-.95*400); c.lineTo(122,720-.95*230); c.stroke();
      et(m0('Elio'),'Elio',90,48,54,BLEU); et(m0('couturier'),'couturier',420,48,48,VERT); et(m0('côtés'),'4 côtés !',700,620,52,ORANGE,{lueur:1});
    }
    tab.maj();
  }
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('4 côtés de 12 cm,',[n1('quatre'),n1('côtés'),n1('de'),n1('douze'),n1('centimètres')]),phraseE('4 angles droits.',[n1('quatre',2),n1('angles'),n1('droits')]),phraseE(`Son nom le plus précis${NBSP}?`,[n1('son'),n1('nom'),n1('le'),n1('plus'),n1('précis')])],
      ['<span class="deux">un<br>losange</span>','<span class="deux">un<br>rectangle</span>','<span class="deux">un<br>carré</span>'],
      [phraseE('4 angles droits,',[p1('quatre'),p1('angles'),p1('droits')]),phraseE('4 côtés égaux :',[p1('quatre',2),p1('côtés'),p1('égaux')]),phraseE('un carré',[p1('un'),p1('carré')])]),
    question('05-question','05b-reponse','A',[phraseE('4 côtés de 8 cm,',[n2('quatre'),n2('côtés'),n2('de',2),n2('huit'),n2('centimètres')]),phraseE('aucun angle droit.',[n2('aucun'),n2('angle'),n2('droit')]),phraseE(`Comment s'appelle-t-il${NBSP}?`,[n2('Comment'),n2("s'appelle-t-il")])],
      ['<span class="deux">un<br>losange</span>','<span class="deux">un<br>carré</span>','<span class="deux">un<br>rectangle</span>'],
      [phraseE('4 côtés égaux,',[p2('quatre'),p2('côtés'),p2('égaux')]),phraseE('sans angle droit :',[p2('sans'),p2('angle'),p2('droit')]),phraseE('un losange',[p2('un'),p2('losange')])])
  ];
  miniPaysageE(outils,fin('01-quadrilatere')-.3,'Quel est<br>son nom&nbsp;?');
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];
  return { clips,FIN,titre:"Les pièces du couturier",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
