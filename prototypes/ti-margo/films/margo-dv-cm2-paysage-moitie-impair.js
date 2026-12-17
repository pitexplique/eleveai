/* ============================================================
   Série Ti Margo, division et moitiés CM2 (lot 4 de la fin du CM2) — PAYSAGE 39 : « Les trajets du chauffeur de taxi », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-dv-cm2-moitie-impair-paysage.json.
   37 = 36 + 1 : 18 + 0,5 = 18,5 ; la moitié d'un impair finit par ,5 ; 18,5 + 18,5 = 37.
   Q1 : 15 € à deux : A 7, B 8, C 7,5 → C. Q2 : aller-retour de 53 km : A 26,1, B 26,5, C 26 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe DV39P).
   ============================================================ */

/* Une formule dans un carton, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleDV39P(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  let ws=parts.map(p=>c.measureText(p[1]).width), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W);
  if(k<1){ taille*=k; c.font=`800 ${taille}px "Segoe UI"`; ws=parts.map(p=>c.measureText(p[1]).width); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.textAlign='left'; c.textBaseline='middle'; let xx=x-W/2;
  parts.forEach((p,i)=>{ if(T>=p[0]){ c.fillStyle=p[2]||coul; c.fillText(p[1],xx,y+taille*.04); } xx+=ws[i]; }); c.restore(); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqDV39P(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Une ligne à la craie, alignée à gauche, qui paraît à t ; réduite si elle dépasse maxW */
function ligneDV39P(c,T,t,txt,x,y,taille,coul,maxW=1090){ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const w=c.measureText(txt).width;
  ecrire(c,txt,x,y,taille*Math.min(Math.min(1.08,zoom(T,t,.2)),maxW/w),coul,'left'); c.restore(); }
/* La personne au travail, de face : (x, yBas) = les pieds, ≈ 490 px à s = 1 ; mains = les deux mains [xG, yG], [xD, yD] ; tenue et coiffe en options */
function persoDV39P(c,x,yBas,s,{peau='#e0ac69',haut='#fff',bas='#495057',chauss='#212529',bottes=0,tablier=null,salopette=null,cheveux='#3b2314',coupe='court',coiffe=null,gants=null,ruban=0,cire=0,lunettes=0,harnais=0,gilet=0,rayures=null,teinte="#2b8a3e",mains=[[-74,-250],[74,-250]]}={}){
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
/* Un PNEU vu de face, (x, y) = le centre, r */
function pneuDV39P(c,x,y,r,{jante='#ced4da'}={}){ c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=Math.max(1.5,r*.06); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); if(r>24){ c.strokeStyle='#495057'; c.lineWidth=r*.07; for(let k=0;k<16;k++){ const a=k*.3927; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82); c.lineTo(x+Math.cos(a+.08)*r*.96,y+Math.sin(a+.08)*r*.96); c.stroke(); } }
  c.fillStyle=jante; c.strokeStyle='#868e96'; c.lineWidth=Math.max(1.5,r*.05); c.beginPath(); c.arc(x,y,r*.56,0,7); c.fill(); c.stroke(); if(r>24){ c.fillStyle='#868e96'; for(let k=0;k<5;k++){ const a=k*1.2566-1.57; c.beginPath(); c.arc(x+Math.cos(a)*r*.33,y+Math.sin(a)*r*.33,r*.09,0,7); c.fill(); } } c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r*.13,0,7); c.fill(); }
/* Une VOITURE de côté, l'avant à droite, (x, yBas) = le bas des roues, w ; roues = 0 : sans roues */
function voitureDV39P(c,x,yBas,w,coul='#e03131',{roues=1,taxi=0,coffre=0}={}){ c.save(); c.translate(x,yBas); c.scale(w/400,w/400); c.lineJoin='round'; c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.55)'; c.lineWidth=6; c.beginPath(); c.moveTo(-196,-42); c.lineTo(-194,-92); c.quadraticCurveTo(-186,-108,-140,-112); c.quadraticCurveTo(-100,-172,-40,-174); c.lineTo(30,-174); c.quadraticCurveTo(76,-166,112,-114); c.quadraticCurveTo(182,-108,194,-80); c.lineTo(196,-42); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(-112,-114); c.quadraticCurveTo(-84,-156,-40,-158); c.lineTo(-16,-158); c.lineTo(-16,-114); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(0,-114); c.lineTo(0,-158); c.lineTo(28,-158); c.quadraticCurveTo(60,-150,86,-114); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.roundRect(168,-92,24,18,6); c.fill(); c.fillStyle='rgba(0,0,0,.35)'; c.fillRect(8,-98,24,7);
  if(taxi){ c.fillStyle='#212529'; for(let k=0;k<14;k++) if(k%2) c.fillRect(-150+k*22,-72,22,12); else c.fillRect(-150+k*22,-84,22,12); c.fillStyle='#ffe066'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(-58,-212,104,40,8); c.fill(); c.stroke(); ecrire(c,'TAXI',-6,-191,30,'#212529'); } if(coffre){ c.fillStyle='#343a40'; c.beginPath(); c.moveTo(-192,-94); c.lineTo(-138,-112); c.lineTo(-112,-100); c.lineTo(-186,-80); c.closePath(); c.fill(); c.strokeStyle=coul; c.lineWidth=17; c.lineCap='round'; c.beginPath(); c.moveTo(-136,-116); c.lineTo(-176,-196); c.stroke(); c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.moveTo(-144,-114); c.lineTo(-184,-192); c.stroke(); }
  for(const a of [-112,112]){ c.fillStyle='#212529'; c.beginPath(); c.arc(a,-42,50,Math.PI,0); c.fill(); if(roues) pneuDV39P(c,a,-42,42); } c.restore(); }
/* Un nombre coupé en deux morceaux (36 et 1), puis chaque morceau coupé en deux : n = ['36','18','1','0,5'], ts = [le 36, le 1, les 18, les 0,5] */
function coupeDV39P(c,T,x,y,w,h,n,ts,lueur=0){ const g=w*.05, wa=w*.67, wb=w-wa-g, x0=x-w/2, x1=x0+wa+g; const morceau=(a,l,t,tm,s,sm,coul,clair)=>{ if(T<t) return; c.lineWidth=5; c.strokeStyle='#f8f9fa'; const m=T>=tm, u=entreE(T,tm,tm+.5)*w*.011; for(const k of m?[0,1]:[0]){ const ll=m?l/2:l, xx=a+k*l/2+(m?(k?u:-u):0); c.fillStyle=m&&k?clair:coul; c.beginPath(); c.roundRect(xx,y-h/2,ll,h,10); c.fill(); c.stroke(); ecrire(c,m?sm:s,xx+ll/2,y+2,Math.min(h*.62,ll*.44),'#17303f'); } };
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.4)'; c.beginPath(); c.roundRect(x0-w*.02-8,y-h/2-10,wa/2+12,h+20,14); c.roundRect(x1-w*.02-4,y-h/2-10,wb/2+12,h+20,14); c.fill(); } morceau(x0,wa,ts[0],ts[2],n[0],n[1],'#74c0fc','#d0ebff'); morceau(x1,wb,ts[1],ts[3],n[2],n[3],'#ffa94d','#ffe8cc'); }
/* Une PIÈCE de 1 €, (x, y), r ; moitie = -1 (gauche), 1 (droite) ou 0 (entière) */
function pieceDV39P(c,x,y,r,moitie=0){ c.save(); if(moitie){ c.beginPath(); c.rect(moitie<0?x-r*1.2:x,y-r*1.2,r*1.2,r*2.4); c.clip(); } c.fillStyle='#e8b923'; c.strokeStyle='#8a6d0b'; c.lineWidth=r*.1; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='#dee2e6'; c.beginPath(); c.arc(x,y,r*.68,0,7); c.fill(); c.stroke(); if(r>15) ecrire(c,'1 €',x,y+1,r*.62,'#495057'); c.restore(); if(moitie){ c.strokeStyle='#ff6b6b'; c.lineWidth=r*.12; c.beginPath(); c.moveTo(x,y-r*1.1); c.lineTo(x,y+r*1.1); c.stroke(); } }
/* Une VALISE, (x, yBas), w */
function valiseDV39P(c,x,yBas,w,coul='#e03131'){ const h=w*.78; c.strokeStyle='#343a40'; c.lineWidth=w*.07; c.beginPath(); c.roundRect(x-w*.17,yBas-h-w*.15,w*.34,w*.2,w*.06); c.stroke(); c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,w*.1); c.fill(); c.stroke(); c.fillStyle='#ffe8cc'; c.fillRect(x-w*.34,yBas-h,w*.09,h); c.fillRect(x+w*.25,yBas-h,w*.09,h); }
/* Un BÂTIMENT : g = gare (horloge), h = hôpital (croix), m = maison ; (x, yBas), w */
function batiDV39P(c,x,yBas,w,k){ c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=4; c.lineJoin='round'; const h=w*.62; c.fillStyle={g:'#e8c9a0',h:'#f8f9fa',m:'#ffd8a8'}[k]; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); if(k==='h'){ c.fillStyle='#e03131'; c.fillRect(x-w*.05,yBas-h*.95,w*.1,w*.26); c.fillRect(x-w*.13,yBas-h*.95+w*.08,w*.26,w*.1); } else { c.fillStyle=k==='g'?'#5f6b76':'#c0392b'; c.beginPath(); c.moveTo(x-w*.56,yBas-h); c.lineTo(x,yBas-h-w*.34); c.lineTo(x+w*.56,yBas-h); c.closePath(); c.fill(); c.stroke(); if(k==='g'){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,yBas-h-w*.1,w*.1,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x,yBas-h-w*.17); c.lineTo(x,yBas-h-w*.1); c.lineTo(x+w*.05,yBas-h-w*.1); c.stroke(); } } c.fillStyle='#8ecae6'; for(const a of [-.33,.33]){ c.beginPath(); c.rect(x+a*w-w*.08,yBas-h*.55,w*.16,w*.16); c.fill(); c.stroke(); } c.fillStyle='#7a5230'; c.beginPath(); c.rect(x-w*.08,yBas-w*.28,w*.16,w*.28); c.fill(); c.stroke(); }
/* La ROUTE à deux voies, l'aller en haut, le retour en bas : (x0 → x1), y = le milieu ; u = l'avancée du taxi (0 → 2) ; a, r = les mots écrits sur les voies */
function routeDV39P(c,x0,x1,y,h,u,{a='aller',r='retour'}={}){ c.fillStyle='#5f6b76'; c.beginPath(); c.roundRect(x0,y-h/2,x1-x0,h,12); c.fill(); c.strokeStyle='#fff'; c.lineWidth=4; c.setLineDash([22,16]); c.beginPath(); c.moveTo(x0+8,y); c.lineTo(x1-8,y); c.stroke(); c.setLineDash([]); const m=(x0+x1)/2, w=h*.95, L=x1-x0-w*1.1, p=u<1?x0+w*.55+L*u:x1-w*.55-L*(u-1); /* le mot s'écrit derrière le taxi */ const voie=(g,d,t,yy,k)=>{ c.save(); c.beginPath(); c.rect(g,yy-h*.25,Math.max(0,d-g),h*.5); c.clip(); ecrire(c,t,m,yy,h*.3,k); c.restore(); }; voie(x0,u<1?p-w*.5:x1,a+' →',y-h*.25,'#8ce99a'); if(u>=1) voie(p+w*.5,x1,'← '+r,y+h*.25,'#ffc078'); c.save(); c.translate(p,y+(u<1?-h*.03:h*.47)); if(u>=1) c.scale(-1,1); voitureDV39P(c,0,0,w,'#f8f9fa',{taxi:0}); c.fillStyle='#ffe066'; c.strokeStyle='#212529'; c.lineWidth=2.5; c.beginPath(); c.roundRect(-w*.13,-w*.53,w*.24,w*.1,3); c.fill(); c.stroke(); c.restore(); }

FILMS['moitie-impair']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.62,'01-moitie':17.815,'02-impair':10.315,'03-verifier':6.05,'04-question':18.645,'04b-reponse':13.24,'05-question':18.05,'05b-reponse':15.22,'06-appris':11.57,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-moitie':1.2,'02-impair':1.2,'03-verifier':1.2,'04-question':8.4,'04b-reponse':1.6,'05-question':8.4,'05b-reponse':1.6,'06-appris':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['moitie-impair'];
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
  const finTitre=m0('Paul')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); ardoise(c); const et=(t,txt,x,y,taille,coul,o)=>etiqDV39P(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleDV39P(c,T,parts,x,y,taille,o);
    if(T>=ap){ /* ce que tu as appris */
      ligneDV39P(c,T,mA('moitié'),"la moitié d'un nombre impair",-40,110,64,CRAIE.jaune); fo([[mA('finit'),'finit par '],[mA('virgule'),',5',ROUGE]],880,215,70);
      fo([[mA('Trente-sept'),'37'],[mA("c'est"),' = '],[mA('trente-six'),'36',BLEU],[mA('plus'),' + '],[mA('un'),'1',ORANGE]],230,315,70); coupeDV39P(c,T,528,440,1080,110,['36','18','1','0,5'],[mA('trente-six'),mA('un'),mA('dix-huit'),mA('zéro')],T>=mA('dix-huit',2)?1:0);
      fo([[mA('dix-huit'),'18',BLEU],[mA('plus',2),' + '],[mA('zéro'),'0,5',ORANGE],[mA('dix-huit',2),' = 18,5',VERT]],528,610,96,{lueur:T>=mA('dix-huit',2)?1:0});
    } else if(T>=q2){ const rep=T>=r2; /* question 2 et sa réponse */
      if(!rep){ const t=n2('cinquante-trois'), t0=n2('aller-retour'); if(T>=t0) batiDV39P(c,-20,245,125,'m'), batiDV39P(c,425,245,145,'g'), routeDV39P(c,-85,495,345,170,Math.min(1.999,(T-t0)*.28)); et(t0,T>=t?'aller-retour : 53 km':'aller-retour',205,62,52,BLEU,{maxW:580}); if(T>=n2('Combien')) et(n2('Combien'),`l'aller : ? km`,205,560,70,ROSE,{lueur:1}); }
      else { const t=p2('Cinquante-trois'), a=p2('cinquante-deux'), u=p2('un'), m=p2('vingt-six'), z=p2('zéro'), F=p2('vingt-six',2); fo([[t,'53'],[p2("c'est"),' = '],[a,'52',BLEU],[p2('plus'),' + '],[u,'1',ORANGE]],205,65,68); coupeDV39P(c,T,205,185,560,96,['52','26','1','0,5'],[a,u,m,z],T>=F&&T<p2('écrit')?1:0);
        fo([[m,'26',BLEU],[p2('plus',2),' + '],[z,'0,5',ORANGE],[F,' = 26,5 km',VERT]],205,325,66,{maxW:580,lueur:T>=F&&T<p2('écrit')?1:0}); et(p2('écrit')-.2,['✗ A : le reste 1 écrit','après la virgule'],205,480,48,ROUGE,{maxW:580}); et(p2('oublie')-.2,'✗ C : il manque 0,5',205,630,48,ROUGE,{maxW:580}); }
    } else if(T>=q1){ const rep=T>=r1; /* question 1 et sa réponse */
      const client=(x,k)=>persoDV39P(c,x,k.y,k.s,k.o), C1={peau:'#8d5524',haut:'#e64980',bas:'#343a40',coupe:'long',cheveux:'#1a1008'}, C2={peau:'#f1c27d',haut:'#2b8a3e',bas:'#1c3f7a'};
      if(!rep){ const t=n1('quinze'); if(T>=t) for(let k=0;k<15;k++) pieceDV39P(c,(k<8?-40:-5)+(k%8)*70,155+Math.floor(k/8)*72,31); et(n1('course'),T>=t?`course : 15${NBSP}€`:'course',205,62,52,BLEU); if(T>=n1('Deux')){ client(-5,{y:585,s:.58,o:C1}); client(415,{y:585,s:.58,o:C2}); } if(T>=n1('même')) et(n1('même'),['la même','part'],205,420,44,ORANGE); et(n1('Combien'),`chacun : ?${NBSP}€`,205,655,56,ROSE,{lueur:1}); }
      else { const t=p1('Quinze'), a=p1('quatorze'), u=p1('un'), m=p1('sept'), z=p1('zéro'), F=p1('sept',2), tX=p1('oublie')-.2; fo([[t,'15'],[p1("c'est"),' = '],[a,'14',BLEU],[p1('plus'),' + '],[u,'1',ORANGE]],205,65,68); coupeDV39P(c,T,205,185,560,96,['14','7','1','0,5'],[a,u,m,z],T>=F&&T<tX?1:0);
        fo([[m,'7',BLEU],[p1('plus',2),' + '],[z,'0,5',ORANGE],[F,` = 7,5${NBSP}€`,VERT]],205,325,70,{maxW:580,lueur:T>=F&&T<tX?1:0}); if(T<tX){ client(60,{y:690,s:.5,o:C1}); client(350,{y:690,s:.5,o:C2}); if(T>=p1('euros')) et(p1('euros'),['7,5 €','chacun'],205,560,44,VERT); } et(tX,'✗ A : il manque 0,5',205,490,48,ROUGE); et(p1('ferait')-.2,[`✗ B : 8 + 8 = 16${NBSP}€`,'trop !'],205,625,48,ROUGE); }
    } else if(T>=l3){
      const F=m3('trente-sept'); if(T<m3('dix-huit')) et(m3('vérifie'),'je vérifie',528,110,76,BLEU); fo([[m3('dix-huit'),'18,5',VERT],[m3('plus'),' + '],[m3('dix-huit',2),'18,5',ORANGE],[F,' = 37 ✔']],528,110,96,{lueur:T>=F?1:0});
      batiDV39P(c,-10,395,170,'m'); batiDV39P(c,1055,395,190,'g'); routeDV39P(c,-90,1145,540,240,T<m3('dix-huit')?0:entreE(T,m3('dix-huit'),m3('plus'))+entreE(T,m3('dix-huit',2),F),{a:T>=m3('dix-huit')?`aller : 18,5${NBSP}km`:'aller',r:T>=m3('dix-huit',2)?`retour : 18,5${NBSP}km`:'retour'});
    } else if(T>=l2){
      const t7=m2('sept'), t3=m2('trois'), td=m2('virgule',2); et(m2('impair'),T>=m2('pas')?'impair : pas 2 nombres entiers':'un nombre impair',528,75,66,BLEU); fo([[m2('moitié'),'sa moitié finit toujours par '],[m2('virgule'),',5',ROUGE]],528,205,66);
      if(T>=t7-.9){ const u=entreE(T,t3-.1,t3+.8), e=u*u*(3-2*u); for(let k=0;k<7;k++){ if(k===3){ pieceDV39P(c,528-e*62,400,64,e>0?-1:0); if(e>0) pieceDV39P(c,528+e*62,400,64,1); } else pieceDV39P(c,528+(k-3)*150+(k<3?-e*52:e*52),400,64); } if(e>0){ c.strokeStyle='#8ce99a'; c.lineWidth=6; c.globalAlpha=e; c.beginPath(); c.roundRect(-35,322,525,156,24); c.stroke(); c.globalAlpha=1; } }
      fo([[m2('La'),'la moitié de '],[t7,'7'],[t3,' = 3',VERT],[td,',5',ROUGE]],528,600,84,{lueur:T>=td?1:0});
    } else if(T>=l1){
      const t37=m1('trente-sept'), tA=m1("L'aller"), a=m1('trente-six'), u=m1('un',2), m=m1('dix-huit'), z=m1('zéro'), F=m1('Dix-huit',2); batiDV39P(c,-25,185,130,'m'); batiDV39P(c,1075,185,145,'g'); routeDV39P(c,65,985,125,170,T<tA?Math.min(1.999,entreE(T,l1+.2,tA-.1)*2):entreE(T,tA,tA+2.2)*.999);
      if(T<m1('Trente-sept',2)){ et(m1('aller-retour'),T>=t37?`aller-retour : 37${NBSP}km`:'aller-retour',528,330,76,BLEU); et(tA,T>=m1('moitié')?"l'aller = la moitié":"l'aller",528,500,80,VERT,{lueur:1}); }
      else { fo([[m1('Trente-sept',2),'37'],[m1("c'est",2),' = '],[a,'36',BLEU],[m1('plus'),' + '],[u,'1',ORANGE]],528,295,84); coupeDV39P(c,T,528,440,1080,120,['36','18','1','0,5'],[a,u,m,z],T>=F?1:0); fo([[m,'18',BLEU],[z,' + '],[z,'0,5',ORANGE],[F,` = 18,5${NBSP}km`,VERT]],528,620,94,{lueur:T>=F?1:0}); }
    } else { /* l'accroche */
      c.fillStyle='#bfe3ff'; c.fillRect(-120,0,1300,720); c.fillStyle='#fff'; for(const [x,y] of [[330,130],[620,95]]){ c.beginPath(); c.ellipse(x,y,70,20,0,0,7); c.ellipse(x+20,y-16,38,20,0,0,7); c.fill(); } c.fillStyle='#a8d5a2'; c.fillRect(-120,400,1300,120); c.fillStyle='#ced4da'; c.fillRect(-120,505,1300,70); c.fillStyle='#5f6b76'; c.fillRect(-120,575,1300,145); c.fillStyle='#ffe066'; for(let k=0;k<7;k++) c.fillRect(-90+k*195,690,110,9);
      const L=[['gare',640,'g'],["l'hôpital",850,'h'],['maison',1060,'m']]; for(const [w,x,k] of L){ batiDV39P(c,x,470,165,k); if(T>=m0(w)) et(m0(w),{g:'gare',h:'hôpital',m:'maison'}[k],x,250,40,ORANGE); }
      c.fillStyle='#343a40'; c.fillRect(395,200,14,330); c.fillStyle='#ffe066'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.roundRect(322,180,160,70,12); c.fill(); c.stroke(); ecrire(c,'TAXI',402,217,48,'#212529');
      voitureDV39P(c,640,672,560,'#f8f9fa',{taxi:1,coffre:1}); const b=.5+.5*Math.sin(T*1.6); persoDV39P(c,160,706,1.02,{peau:'#8d5524',cheveux:'#1a1008',haut:'#4263eb',bas:'#343a40',coiffe:'casquette',teinte:'#212529',mains:[[66,-262-b*34],[128,-262-b*34]]}); valiseDV39P(c,160+100,706-(225+b*34)*1.02+14,96,'#e03131'); c.fillStyle='#8d5524'; for(const a of [78,124]){ c.beginPath(); c.arc(160+a*1.02,706-(300+b*34)*1.02,15,0,7); c.fill(); } valiseDV39P(c,20,700,110,'#2b8a3e');
      et(m0('Paul'),'Paul',20,72,60,BLEU); et(m0('taxi'),'chauffeur de taxi',860,80,58,VERT,{maxW:560}); et(m0('valises'),'valises',-2,570,46,ROSE);
    }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Combien'); qb.jusque('Combien');
  const questions=[
    question('04-question','04b-reponse','C',[phraseE('15 € pour 2 clients.',[n1('quinze'),n1('euros'),n1('Deux'),n1('Deux'),n1('clients')]),qa('Combien paie'),qa(`chaque client${NBSP}?`)],['7','8','7,5'],[phraseE('7 + 0,5 = 7,5 €',[p1('sept'),p1('plus',2),p1('zéro'),p1('sept',2),p1('sept',2),p1('euros')])]),
    question('05-question','05b-reponse','B',[phraseE('Aller-retour : 53 km.',[n2('aller-retour'),n2('aller-retour'),n2('cinquante-trois'),n2('kilomètres')]),phraseE('Combien de km',[n2('Combien'),n2('de'),n2('kilomètres',2)]),qb.jusque('fait')&&qb(`fait l'aller${NBSP}?`)],['26,1','26,5','26'],[phraseE('26 + 0,5 = 26,5 km',[p2('vingt-six'),p2('plus',2),p2('zéro'),p2('vingt-six',2),p2('vingt-six',2),p2('kilomètres')])])
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-moitie')-.3,'La moitié<br>de 37&nbsp;?');
  return { clips,FIN,titre:"Les trajets du chauffeur de taxi",ceinture:0,finTitre,groupes,finClip:'07-abonne',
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
