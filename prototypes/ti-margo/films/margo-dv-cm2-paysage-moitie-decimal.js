/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 40 : « Le puits de la foreuse », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-moitie-decimal-paysage.json.
   8,6 : 4 + 0,3 = 4,3 ; 7,4 = 6 + 1,4 : 3 + 0,7 = 3,7 ; 3,7 + 3,7 = 7,4.
   Q1 : 6,8 m en deux : A 3,4, B 13,6, C 3,8 → A. Q2 : 9,2 m en 2 jours : A 4,1, B 18,4, C 4,6 → C.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV40P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV40P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV40P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV40P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV40P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,gilet=0,rayures=null,teinte="#2b8a3e",mains=[[-74,-250],[74,-250]]}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineJoin='round'; c.lineCap='round';
  if(coupe==='chignon'){ c.fillStyle=cheveux; c.beginPath(); c.arc(0,-506,22,0,7); c.fill(); }
  if(coupe==='long'){ c.fillStyle=cheveux; c.beginPath(); c.roundRect(-50,-470,100,96,30); c.fill(); }
  c.fillStyle=salopette||bas; c.beginPath(); c.roundRect(-42,-200,38,186,10); c.roundRect(4,-200,38,186,10); c.fill();
  c.fillStyle=chauss; const hb=bottes?92:24; c.beginPath(); c.roundRect(-52,-hb,50,hb,9); c.roundRect(2,-hb,50,hb,9); c.fill();
  c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,cire?250:205,28); c.fill(); c.stroke();
  if(cire){ c.beginPath(); c.moveTo(0,-380); c.lineTo(0,-140); c.stroke(); c.fillStyle='#495057'; for(let k=0;k<4;k++){ c.beginPath(); c.arc(12,-345+k*52,5,0,7); c.fill(); } }
  if(salopette){ c.fillStyle=salopette; c.beginPath(); c.roundRect(-44,-310,88,140,12); c.fill(); c.beginPath(); c.roundRect(-56,-210,112,60,14); c.fill();
    c.strokeStyle=salopette; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-305); c.lineTo(-40,-376); c.moveTo(34,-305); c.lineTo(40,-376); c.stroke();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(-34,-298,6,0,7); c.arc(34,-298,6,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.strokeRect(-22,-270,44,40); }
  if(tablier){ c.fillStyle=tablier; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; c.beginPath(); c.roundRect(-48,-310,96,200,14); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-30,-310); c.lineTo(-22,-372); c.moveTo(30,-310); c.lineTo(22,-372); c.stroke(); }
  if(gilet){ c.fillStyle=gilet; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-62,-385,124,190,24); c.fill(); c.stroke(); c.fillStyle='#e9ecef'; c.fillRect(-61,-290,122,18); c.fillRect(-61,-245,122,18); c.fillRect(-42,-384,14,94); c.fillRect(28,-384,14,94); c.beginPath(); c.moveTo(0,-382); c.lineTo(0,-197); c.stroke(); }
  if(rayures){ c.fillStyle=rayures; for(let k=-2;k<3;k++) c.fillRect(k*19-4,-304,8,186); }
  mains.forEach(([mx,my],i)=>{ const sg=i?1:-1, ex=sg*56, cx=sg*Math.max(80,Math.abs(mx)*.9), cy=(-362+my)/2+26;
    c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=31; c.beginPath(); c.moveTo(ex,-358); c.quadraticCurveTo(cx,cy,mx,my); c.stroke(); c.strokeStyle=haut; c.lineWidth=26; c.stroke();
    c.fillStyle=gants||peau; c.beginPath(); c.arc(mx,my,17,0,7); c.fill(); });
  c.fillStyle=peau; c.fillRect(-14,-412,28,34); c.beginPath(); c.arc(-42,-444,9,0,7); c.arc(42,-444,9,0,7); c.fill(); c.beginPath(); c.arc(0,-448,42,0,7); c.fill();
  if(ruban){ c.strokeStyle='#ffd43b'; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-250); c.lineTo(-34,-362); c.quadraticCurveTo(0,-396,34,-362); c.lineTo(30,-236); c.stroke(); c.strokeStyle='#212529'; c.lineWidth=2.5;
    for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(-38+k*.6,-350+k*18); c.lineTo(-30+k*.6,-350+k*18); c.moveTo(29-k*.6,-350+k*19); c.lineTo(37-k*.6,-350+k*19); c.stroke(); } }
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-452,44,Math.PI*1.02,Math.PI*1.98); c.quadraticCurveTo(10,-478,-43,-456); c.fill();
  if(coiffe==='charlotte'){ c.fillStyle='#e7f5ff'; c.strokeStyle='#74c0fc'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-482,54,32,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-50,-470); c.quadraticCurveTo(0,-456,50,-470); c.stroke(); }
  if(coiffe==='paille'){ c.fillStyle='#f3d27a'; c.strokeStyle='#a67c2e'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-476,84,15,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-42,-478); c.quadraticCurveTo(-38,-532,0,-532); c.quadraticCurveTo(38,-532,42,-478); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#c92a2a'; c.fillRect(-42,-492,84,11); }
  if(coiffe==='bonnet'){ c.fillStyle='#1864ab'; c.strokeStyle='#0b3d7a'; c.lineWidth=3; c.beginPath(); c.moveTo(-45,-468); c.quadraticCurveTo(-42,-520,0,-520); c.quadraticCurveTo(42,-520,45,-468); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-49,-480,98,20,9); c.fill(); c.stroke(); }
  if(coiffe==='casquette'){ c.fillStyle=teinte; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.arc(0,-464,45,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-4,-470,66,12,6); c.fill(); c.stroke(); }
  if(coiffe==='toque'){ c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(-28,-528,24,0,7); c.arc(28,-528,24,0,7); c.arc(0,-540,28,0,7); c.fill(); c.beginPath(); c.arc(-28,-528,24,.6*Math.PI,1.7*Math.PI); c.arc(0,-540,28,1.15*Math.PI,1.85*Math.PI); c.arc(28,-528,24,1.3*Math.PI,.4*Math.PI); c.stroke(); c.beginPath(); c.roundRect(-40,-516,80,42,6); c.fill(); c.stroke(); }
  if(coiffe==='casque'){ c.fillStyle='#ffd43b'; c.strokeStyle='#c98a00'; c.lineWidth=3; c.beginPath(); c.arc(0,-468,49,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-58,-474,116,13,6); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-9,-519,18,46,6); c.fill(); c.stroke(); }
  if(harnais){ c.strokeStyle='#e8590c'; c.lineWidth=13; c.beginPath(); c.moveTo(-38,-380); c.lineTo(30,-215); c.moveTo(38,-380); c.lineTo(-30,-215); c.moveTo(-56,-210); c.lineTo(56,-210); c.stroke(); c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.arc(0,-297,12,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-444,5,0,7); c.arc(14,-444,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-430,12,.15*Math.PI,.85*Math.PI); c.stroke(); if(lunettes){ c.fillStyle='rgba(190,235,255,.45)'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(-34,-460,30,28,9); c.roundRect(4,-460,30,28,9); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-4,-448); c.lineTo(4,-448); c.stroke(); } c.restore(); }
/* Un nombre coupé en deux morceaux (36 et 1), puis chaque morceau coupé en deux : n = ['36','18','1','0,5'], ts = [le 36, le 1, les 18, les 0,5] */
function coupeDV40P(c,T,x,y,w,h,n,ts,lueur=0){ const g=w*.05, wa=w*.67, wb=w-wa-g, x0=x-w/2, x1=x0+wa+g; const morceau=(a,l,t,tm,s,sm,coul,clair)=>{ if(T<t) return; c.lineWidth=5; c.strokeStyle='#f8f9fa'; const m=T>=tm, u=entreE(T,tm,tm+.5)*w*.011; for(const k of m?[0,1]:[0]){ const ll=m?l/2:l, xx=a+k*l/2+(m?(k?u:-u):0); c.fillStyle=m&&k?clair:coul; c.beginPath(); c.roundRect(xx,y-h/2,ll,h,10); c.fill(); c.stroke(); ecrire(c,m?sm:s,xx+ll/2,y+2,Math.min(h*.62,ll*.44),'#17303f'); } };
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.4)'; c.beginPath(); c.roundRect(x0-w*.02-8,y-h/2-10,wa/2+12,h+20,14); c.roundRect(x1-w*.02-4,y-h/2-10,wb/2+12,h+20,14); c.fill(); } morceau(x0,wa,ts[0],ts[2],n[0],n[1],'#74c0fc','#d0ebff'); morceau(x1,wb,ts[1],ts[3],n[2],n[3],'#ffa94d','#ffe8cc'); }
/* Le SOL en coupe : herbe sèche, terre, roche, eau au fond ; ciel au-dessus de ySol */
function solDV40P(c,T,ySol,yEau=650){ c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,ySol+5); c.fillStyle='#ffe066'; c.beginPath(); c.arc(1060,75,42,0,7); c.fill(); c.fillStyle='#e3c08a'; c.beginPath(); c.moveTo(-120,ySol); c.quadraticCurveTo(200,ySol-70,520,ySol-12); c.quadraticCurveTo(850,ySol-75,1180,ySol-20); c.lineTo(1180,ySol+5); c.lineTo(-120,ySol+5); c.fill(); c.fillStyle='#b98249'; c.fillRect(-120,ySol,1300,720); c.fillStyle='#96683a'; c.fillRect(-120,ySol+(yEau-ySol)*.45,1300,720); c.fillStyle='#d2a15f'; c.fillRect(-120,ySol,1300,16); c.fillStyle='#7c7f86'; c.strokeStyle='#55585e'; c.lineWidth=3; for(let k=0;k<26;k++){ const x=-100+(k*227)%1260, y=ySol+50+(k*79)%Math.max(40,yEau-ySol-70); c.beginPath(); c.ellipse(x,y,17+k%4*5,11+k%3*4,k,0,7); c.fill(); c.stroke(); } c.fillStyle='#4dabf7'; c.fillRect(-120,yEau,1300,90); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<13;k++){ const x=-110+k*100+Math.sin(T+k)*8; c.beginPath(); c.moveTo(x,yEau+20); c.quadraticCurveTo(x+25,yEau+10,x+50,yEau+20); c.stroke(); } }
/* La FOREUSE, posée en y : x = l'axe du puits, h = la hauteur du mât, prof = la profondeur du trou, u = la rotation */
function foreuseDV40P(c,x,y,h,prof,u){ c.lineJoin='round'; c.strokeStyle='#343a40'; c.lineWidth=5; c.fillStyle='#3f2a17'; c.fillRect(x-26,y,52,prof); c.lineWidth=13; c.strokeStyle='#495057'; c.beginPath(); c.moveTo(x,y-h*.62); c.lineTo(x,y+prof-34); c.stroke(); c.strokeStyle='#ced4da'; c.lineWidth=4; for(let a=y-h*.6+((u*46)%23);a<y+prof-36;a+=23){ c.beginPath(); c.moveTo(x-6,a); c.lineTo(x+6,a-10); c.stroke(); } c.fillStyle='#ffd43b'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x-23,y+prof-40); c.lineTo(x+23,y+prof-40); c.lineTo(x+15,y+prof-14); c.lineTo(x,y+prof); c.lineTo(x-15,y+prof-14); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#e8590c'; c.lineWidth=12; c.beginPath(); c.moveTo(x+34,y); c.lineTo(x+34,y-h); c.moveTo(x+66,y); c.lineTo(x+66,y-h); c.stroke(); c.lineWidth=6; for(let a=0;a<6;a++){ c.beginPath(); c.moveTo(x+34,y-a*h/6); c.lineTo(x+66,y-(a+1)*h/6); c.stroke(); } c.fillStyle='#e8590c'; c.strokeStyle='#343a40'; c.lineWidth=5; c.beginPath(); c.roundRect(x-18,y-h-14,96,24,6); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(x-32,y-h*.7,74,h*.13,8); c.fill(); c.stroke();
  const w=h*.72; c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x+78,y-38,w,38,19); c.fill(); c.fillStyle='#adb5bd'; for(let k=0;k<5;k++){ c.beginPath(); c.arc(x+98+k*(w-40)/4,y-19,10,0,7); c.fill(); } c.fillStyle='#f59f00'; c.beginPath(); c.roundRect(x+78,y-38-h*.24,w,h*.24,10); c.fill(); c.stroke(); c.beginPath(); c.roundRect(x+78+w*.5,y-38-h*.46,w*.46,h*.24,10); c.fill(); c.stroke(); c.fillStyle='#8ecae6'; c.beginPath(); c.roundRect(x+78+w*.56,y-38-h*.42,w*.34,h*.16,5); c.fill(); c.stroke(); c.fillStyle='#343a40'; for(let k=0;k<4;k++) c.fillRect(x+96+k*18,y-38-h*.17,9,h*.1); }
/* Le TAS de terre et les cailloux qui remontent du puits */
function deblaisDV40P(c,x,y,w,T,vif=1){ if(vif) for(let k=0;k<16;k++){ const u=(T*.75+k/16)%1, sx=x+w*.62-u*w*(.5+k%5*.12), sy=y-u*w*1.1+u*u*w*1.1; c.fillStyle=k%3?'#8a5a2e':'#7c7f86'; c.beginPath(); c.arc(sx,sy,5+k%3*2.5,0,7); c.fill(); } c.fillStyle='#8a5a2e'; c.strokeStyle='#5c3a1a'; c.lineWidth=4; c.beginPath(); c.moveTo(x-w/2,y+3); c.quadraticCurveTo(x-w*.2,y-w*.32,x,y-w*.34); c.quadraticCurveTo(x+w*.25,y-w*.3,x+w/2,y+3); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#7c7f86'; for(const [a,b,r] of [[-.2,.1,.06],[.05,.22,.05],[.22,.08,.07],[-.02,.07,.045]]){ c.beginPath(); c.arc(x+a*w,y-b*w,r*w,0,7); c.fill(); c.stroke(); } }
/* Le PUITS couché : n jours de même longueur ; (x, y) = le milieu, w × h ; t1, t2 = les mots écrits dans chaque moitié */
function tuyauDV40P(c,x,y,w,h,{e=0,t1='',t2='',c1='#74c0fc',c2='#ffa94d'}={}){ const g=e*14; for(const [k,s,f] of [[0,t1,c1],[1,t2,c2]]){ const xx=x-w/2+k*w/2+(k?g:-g); c.fillStyle=f; c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.rect(xx,y-h/2,w/2,h); c.fill(); if(e>0||k===2) c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(xx,y-h*.36,w/2,h*.14); if(s) ecrire(c,s,xx+w/4,y+3,Math.min(h*.52,w*.11),'#17303f'); } if(e<=0){ c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.beginPath(); c.rect(x-w/2,y-h/2,w,h); c.stroke(); } }
/* Une COTE double flèche */
function coteDV40P(c,x0,x1,y,coul='#f8f9fa'){ c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0,y); c.lineTo(x1,y); for(const [a,s] of [[x0,1],[x1,-1]]){ c.moveTo(a+s*18,y-13); c.lineTo(a,y); c.lineTo(a+s*18,y+13); } c.stroke(); }

FILMS['moitie-decimal']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':7.72,'01-moitie':14.715,'02-impair':12.935,'03-verifier':5.995,'04-question':18.545,'04b-reponse':14.94,'05-question':18.715,'05b-reponse':15.535,'06-appris':17.61,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moitie':1.2,'02-impair':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['moitie-decimal'];
  const [acc,l1,l2,l3,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;} #carte .q{font-size:46px!important;line-height:1.1;}#carte .q{font-size:42px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(-120,0,1300,720); };
  /* une question du film : clips, bonne lettre, phrases de la carte, choix, phrases de la réponse */
  const question=(qc,rc,L,phrase,txts,reponse)=>{ const tr=A[rc], d=dit(qc); d.jusque('Mets');
    return { qc,rc,finR:fin(rc)+.8,cpt:fin(qc)+.1,rebours:8,bonne:'ABC'.indexOf(L),tBon:lettre(rc,L)-tr,
      phrase,pause:[d('Mets pause,'),d(`et choisis${NBSP}!`)],choix:choixDe(qc,txts),tete:[[tr+.1,'Réponse '],[lettre(rc,L),L+' !']],reponse,suite:[] }; };
  const m0=M('00-accroche'), m1=M('01-moitie'), m2=M('02-impair'), m3=M('03-verifier'), n1=M('04-question'), p1=M('04b-reponse'), n2=M('05-question'), p2=M('05b-reponse'), mA=M('06-appris');
  const finTitre=m0('Margaux')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV40P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV40P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      fo([[mA('moitié'),"la moitié d'un décimal : "],[mA('coupe'),'je coupe en deux',VERT]],528,65,56); et(mA('partie'),'la partie entière',150,168,46,BLEU); et(mA('puis'),'puis',437,168,42,GRIS); et(mA('partie',2),T>=mA('virgule')?'la partie après la virgule':'la partie',835,168,46,ORANGE,{maxW:600});
      const a=mA('six'), u=mA('un'), m=mA('trois'); et(mA('impaire'),'partie entière impaire : je découpe',528,272,54,ROSE); fo([[mA('sept'),'7,4'],[mA("c'est"),' = '],[a,'6',BLEU],[mA('plus'),' + '],[u,'1,4',ORANGE]],528,378,72);
      coupeDV40P(c,T,528,502,1080,92,['6','3','1,4','0,7'],[a,u,m,m+.15],T>=m?1:0); fo([[mA('moitié',2),'moitié de 7,4'],[m,' = '],[m,'3',BLEU],[m+.1,' + '],[m+.15,'0,7',ORANGE],[m+.3,' = 3,7',VERT]],528,637,74,{lueur:T>=m?1:0});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t=n2('neuf'), tj=n2('jours'); solDV40P(c,T,330,655); const u=entreE(T,t,tj+.4); foreuseDV40P(c,95,330,235,40+285*u,T*(u<1&&T>t?1:0)); if(T>=t){ c.save(),c.translate(150,0),c.rotate(Math.PI/2),coteDV40P(c,345,325+330*u,0,'#fff'),c.restore(); et(n2('mètres'),'9,2 m',330,480,64,ORANGE); } et(n2('deux',2),'2 jours',335,58,56,BLEU); if(T>=n2('Combien')) et(n2('Combien'),'par jour : ? m',331,590,56,ROSE,{lueur:1,maxW:305}); }
      else { const t=p2('Neuf'), a=p2('huit'), u=p2('un'), m=p2('quatre'), z=p2('zéro'), F=p2('quatre',2); fo([[t,'9,2'],[p2("c'est"),' = '],[a,'8',BLEU],[p2('plus'),' + '],[u,'1,2',ORANGE]],205,65,68); coupeDV40P(c,T,205,185,560,96,['8','4','1,2','0,6'],[a,u,m,z],T>=F&&T<p2('oublie')-.2?1:0);
        fo([[m,'4',BLEU],[p2('plus',2),' + '],[z,'0,6',ORANGE],[F,' = 4,6 m',VERT]],205,325,68,{maxW:540,lueur:T>=F&&T<p2('oublie')-.2?1:0}); et(p2('oublie')-.2,["✗ A : l'unité qui reste",'est oubliée'],205,480,48,ROUGE,{maxW:580}); et(p2('calcule')-.2,"✗ B : c'est le double",205,630,48,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      if(!rep){ const t=n1('six'), tc=n1('coupé'), e=entreE(T,tc,tc+.6); et(n1('tuyau'),T>=t?'tuyau : 6,8 m':'tuyau',205,75,60,BLEU); if(T>=n1('tuyau')){ tuyauDV40P(c,205,290,530,120,{e,c1:'#74c0fc',c2:'#74c0fc',t1:T>=n1('Combien')?'?':'',t2:T>=n1('Combien')?'?':''}); coteDV40P(c,-60,470,185); if(e>0){ c.save(); c.translate(205,290-90+e*30); c.fillStyle='#ced4da'; c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.arc(0,150,46,0,7); c.fill(); c.stroke(); for(let k=0;k<12;k++){ const b=k*Math.PI/6+T*(e<1?9:0); c.beginPath(); c.moveTo(Math.cos(b)*46,150+Math.sin(b)*46); c.lineTo(Math.cos(b+.2)*58,150+Math.sin(b+.2)*58); c.lineTo(Math.cos(b+.4)*46,150+Math.sin(b+.4)*46); c.fill(); c.stroke(); } c.beginPath(); c.arc(0,150,9,0,7); c.stroke(); c.restore(); } } et(n1('deux'),'coupé en 2 moitiés',205,500,54,ORANGE); if(T>=n1('Combien')) et(n1('Combien'),'chaque moitié : ? m',205,620,54,ROSE,{lueur:1,maxW:545}); }
      else { const s=p1('six'), t=p1('trois'), h=p1('zéro'), q4=p1('zéro',2), F=p1('trois',2), tX=p1('calcule')-.3; et(p1('La')-.1,'6,8 m',205,50,50,BLEU); coupeDV40P(c,T,205,150,560,84,['6','3','0,8','0,4'],[p1('La'),p1('La'),t,q4],T>=F&&T<tX?1:0);
        fo([[p1('moitié'),'moitié de '],[s,'6',BLEU],[t,' : 3',BLEU]],205,255,50); fo([[p1('moitié',2),'moitié de '],[h,'0,8',ORANGE],[q4,' : 0,4',ORANGE]],205,345,50); fo([[F,'3 + 0,4 = '],[F+.2,'3,4 m',VERT]],205,458,60,{lueur:T<tX?1:0}); et(tX,"✗ B : c'est le double",205,563,46,ROUGE); et(p1('coupe')-.3,'✗ C : 0,8 pas coupé',205,658,46,ROUGE); }
    } else if(T>=l3){
      const F=m3('sept',3), t2=m3('trois',2); fo([[m3('trois'),'3,7',BLEU],[m3('plus'),' + '],[t2,'3,7',ORANGE],[F,' = 7,4 ✔']],528,160,110,{lueur:T>=F?1:0}); if(T<m3('trois')) et(m3('vérifie'),'je vérifie',528,160,80,BLEU); [[m3('trois'),28,'#74c0fc'],[t2,528,'#ffa94d']].forEach(([t,x,f])=>{ if(T<t) return; c.fillStyle=f; c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.beginPath(); c.rect(x,330,500,150); c.fill(); c.stroke(); ecrire(c,'3,7 m',x+250,408,80,'#17303f'); }); if(T>=F){ coteDV40P(c,28,1028,545); et(F,'7,4 m',528,620,76,VERT); }
    } else if(T>=l2){
      const t7=m2('sept'), a=m2('six'), u=m2('un'), m=m2('trois'), z=m2('zéro'), F=m2('trois',2); et(m2('partie'),T>=m2('impaire')?(T>=m2('découpe')?'partie entière impaire : je découpe':'partie entière impaire'):'partie entière',528,70,62,ROSE); fo([[t7,'7,4'],[m2("c'est"),' = '],[a,'6',BLEU],[m2('plus'),' + '],[u,'1,4',ORANGE]],528,200,94); coupeDV40P(c,T,528,365,1080,140,['6','3','1,4','0,7'],[a,u,m,z],T>=F?1:0);
      if(T>=m2('moitié')&&T<m) et(m2('moitié'),'la moitié',528,500,60,VERT); if(T>=m) fo([[m,'3',BLEU],[m2('plus',2),' + '],[z,'0,7',ORANGE],[F,' = 3,7',VERT]],528,575,108,{lueur:T>=F?1:0});
    } else if(T>=l1){
      const tj=m1('jours'), t8=m1('huit'), tm=m1('moitié'), h=m1('huit',2), q4=m1('quatre'), s=m1('zéro'), d=m1('zéro',2), F=m1('quatre',2); fo([[tj,'2 jours : '],[t8,'8,6 m',ORANGE]],528,70,76); if(T>=tj){ const j=T>=m1('chaque'); tuyauDV40P(c,528,200,1000,96,{e:j?.4:0,t1:T>=F?'4,3 m':j?'jour 1':'',t2:T>=F?'4,3 m':j?'jour 2':'',c1:j?'#74c0fc':'#ced4da',c2:j?'#a5d8ff':'#ced4da'}); }
      if(T>=tm){ coupeDV40P(c,T,528,345,1000,100,['8','4','0,6','0,3'],[h,s,q4,d],T>=F?1:0); fo([[tm,'moitié de '],[h,'8',BLEU],[q4,' : 4',BLEU]],225,478,58); fo([[m1('moitié',2),'moitié de '],[s,'0,6',ORANGE],[d,' : 0,3',ORANGE]],790,478,58); } fo([[F,'4 + 0,3 = '],[F+.2,'4,3 m',VERT],[m1('par'),' par jour',VERT]],528,620,82,{lueur:1});
    } else { /* l'accroche */
      solDV40P(c,T,430,655); const u=entreE(T,m0('creuse'),m0('terre')+.4); foreuseDV40P(c,560,430,360,30+200*u,T); deblaisDV40P(c,410,432,170,T,T>=m0('machine')); const b=Math.sin(T*2.2)*5; /* Margaux, debout sur le sol */ c.save(); c.translate(130,434); c.scale(.53,.53); c.translate(-160,-690); persoDV40P(c,160,690,1.12,{peau:'#f1c27d',cheveux:'#7a4a21',haut:'#e8590c',bas:'#1c3f7a',coupe:'long',coiffe:'casque',gants:'#ffd43b',gilet:'#c0eb75',mains:[[-72,-250],[128,-300+b]]}); c.strokeStyle='#343a40'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(304,470); c.lineTo(304,355+b*1.1); c.stroke(); c.fillStyle='#495057'; c.beginPath(); c.roundRect(268,470,72,220,10); c.fill(); c.fillStyle='#2fb344'; c.beginPath(); c.arc(290,510,9,0,7); c.fill(); c.fillStyle='#e03131'; c.beginPath(); c.arc(318,510,9,0,7); c.fill(); c.fillStyle='#ffd43b'; c.strokeStyle='#8a6d0b'; c.lineWidth=3; c.beginPath(); c.arc(304,354+b*1.1,18,0,7); c.fill(); c.stroke(); c.restore();
      et(m0('Margaux'),'Margaux',68,62,58,BLEU); et(m0('foreuse'),'foreuse',385,62,58,VERT); et(m0('puits'),'un puits',850,525,56,ORANGE); et(m0("l'eau"),"l'eau",1010,625,52,BLEU);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','A',[phraseE('6,8 m coupés en deux.',[n1('six'),n1('mètres'),n1('coupé'),n1('en'),n1('deux')]),qa('Combien mesure'),qa(`chaque moitié${NBSP}?`)],['3,4','13,6','3,8'],[phraseE('3 + 0,4 = 3,4 m',[p1('trois',2),p1('trois',2),p1('trois',2),p1('trois',2),p1('quatre',2),p1('mètres')])]),
    question('05-question','05b-reponse','C',[phraseE('9,2 m en 2 jours.',[n2('neuf'),n2('mètres'),n2('en'),n2('deux',2),n2('jours')]),phraseE('Combien de mètres',[n2('Combien'),n2('Combien'),n2('Combien')]),phraseE(`par jour${NBSP}?`,[n2('par'),n2('jour',2)])],['4,1','18,4','4,6'],[phraseE('4 + 0,6 = 4,6 m',[p2('quatre'),p2('plus',2),p2('zéro'),p2('quatre',2),p2('quatre',2),p2('mètres')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-impair')-.3,'La moitié<br>de 7,4&nbsp;?');
  return { clips,FIN,titre:"Le puits de la foreuse",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
