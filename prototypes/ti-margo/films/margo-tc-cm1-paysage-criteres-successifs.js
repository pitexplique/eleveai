/* ============================================================
   Série Ti Margo, TRI ET CRITÈRES du CM1 — PAYSAGE 201 : « Les tris du pépiniériste » (micro tri_criteres_successifs), 26/12/2026.
   Série « 16 micros sans vidéo », script § 07 validé par Frédéric le 25/12. Voix : manim/voix/margo-tc-cm1-criteres-successifs-paysage.json.
   Gaspard, pépiniériste (tablier vert, chapeau de paille, sécateur), six jeunes arbres en pot avec leur étiquette ; un écureuil
   saute de cime en cime (en arc, au-dessus des arbres). Ceux qui partent glissent posés vers le bas, HORS du cadre, l'un après l'autre.
   Tri 1 : des fruits qu'on mange (le sapin et le chêne s'en vont) ; tri 2 : garde ses feuilles en hiver (le pommier et le cerisier).
   Q1 : plus de 2 m ; citronnier 1,50 m, olivier 3 m → B. Q2 : noisetier, bouleau, sapin, figuier, érable → noisetier + figuier → A.
   Questions et réponses à x < 536. Ceinture blanche. Dessins locaux (suffixe Tc201P), repris des films CE1 « trier » (persoTr18P).
   ============================================================ */

/* Une PERSONNE debout, de face : (x, yBas) les pieds ; bras = [coude, main] de chaque côté (repère de la personne, la tête en (0, −466)) */
function persoTc201P(c,x,yBas,s=1,{haut='#4dabf7',bas='#343a40',peau='#c68642',cheveux='#212529',tablier=null,chapeau=null,secateur=false,bottes='#212529',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle=bottes; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  c.fillStyle=haut; c.beginPath(); c.roundRect(-62,-405,124,215,34); c.fill();
  if(tablier){ c.fillStyle=tablier; c.beginPath(); c.roundRect(-50,-372,100,260,18); c.fill();
    c.strokeStyle=tablier; c.lineWidth=8; c.beginPath(); c.moveTo(-40,-372); c.lineTo(-22,-404); c.moveTo(40,-372); c.lineTo(22,-404); c.stroke();
    c.fillStyle='rgba(0,0,0,.14)'; c.beginPath(); c.roundRect(-34,-250,68,50,8); c.fill(); }
  const G=brasG||[[-92,-290],[-58,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=28; c.beginPath(); c.moveTo(sx*50,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],16,0,7); c.fill(); }
  /* le sécateur, tenu par la main gauche, pointé vers le sol (loin du visage) */
  if(secateur){ const [mx,my]=G[1]; c.save(); c.translate(mx,my+8); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(-8,0,7,38,4); c.roundRect(2,0,7,38,4); c.fill();
    c.fillStyle='#adb5bd'; c.beginPath(); c.moveTo(-6,38); c.lineTo(-2,66); c.lineTo(2,38); c.closePath(); c.fill(); c.beginPath(); c.moveTo(1,38); c.lineTo(6,62); c.lineTo(8,38); c.closePath(); c.fill(); c.restore(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-477,43,Math.PI*1.02,Math.PI*1.98); c.fill();
  if(chapeau){ c.fillStyle=chapeau; c.beginPath(); c.ellipse(0,-496,74,14,0,0,7); c.fill(); c.beginPath(); c.roundRect(-38,-536,76,42,14); c.fill();
    c.fillStyle='#2b8a3e'; c.fillRect(-38,-508,76,10); }
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-462,5,0,7); c.arc(14,-462,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-448,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* GASPARD, le pépiniériste : chemise beige, tablier vert, chapeau de paille, sécateur */
function gaspardTc201P(c,x,yBas,s,{brasG=null,brasD=null}={}){ persoTc201P(c,x,yBas,s,{haut:'#e9c46a',bas:'#5c4033',peau:'#f1c27d',cheveux:'#7f4f24',tablier:'#2f9e44',chapeau:'#f2d17b',secateur:true,brasG,brasD}); }

/* UN JEUNE ARBRE EN POT : (x, yBas) le fond du pot, H la hauteur totale (pot compris), k l'échelle du pot et de la cime ; fr = taille des fruits (0 : sans) */
function arbreTc201P(c,type,x,yBas,H,{k=1,fr=1,z=1}={}){ if(z<=0) return; const zz=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(zz,zz); c.lineCap='round'; c.lineJoin='round';
  const pw=92*k, ph=70*k, R=56*k, cy=-H+R, haut=-ph-12*k;
  /* le tronc */
  if(type==='noisetier'){ c.strokeStyle='#8a5a2b'; c.lineWidth=7*k; for(const dx of [-16,0,16]){ c.beginPath(); c.moveTo(dx*k*.4,haut); c.lineTo(dx*k,cy+R*.3); c.stroke(); } }
  else if(type!=='sapin'){ c.fillStyle=type==='bouleau'?'#f1f3f5':'#8a5a2b'; c.strokeStyle=type==='bouleau'?'#868e96':'#6b4423'; c.lineWidth=2;
    c.beginPath(); c.roundRect(-7*k,cy,14*k,haut-cy+4,4); c.fill(); c.stroke();
    if(type==='bouleau'){ c.fillStyle='#343a40'; for(let y=cy+R+6*k;y<haut-6*k;y+=22*k) c.fillRect(-7*k,y,8*k,3*k); } }
  else { c.fillStyle='#8a5a2b'; c.fillRect(-6*k,haut-22*k,12*k,26*k); }
  /* la cime */
  const rond=(px,py,r,coul)=>{ c.fillStyle=coul; c.beginPath(); c.arc(px,py,r,0,7); c.fill(); };
  if(type==='sapin'){ const b=haut-18*k, hs=b-(-H); for(let i=0;i<3;i++){ const yb=b-i*hs*.27, w=(1-i*.24)*R*1.15, yh=yb-hs*.46;
      c.fillStyle=i%2?'#2b8a3e':'#237032'; c.beginPath(); c.moveTo(-w,yb); c.lineTo(w,yb); c.lineTo(0,i===2?-H:yh); c.closePath(); c.fill(); } }
  else if(type==='chene'){ for(const [dx,dy,r] of [[-.55,.15,.62],[.55,.15,.62],[0,-.25,.66],[-.3,.45,.55],[.3,.45,.55]]) rond(dx*R,cy+dy*R,r*R,'#37b24d'); rond(0,cy+.1*R,.5*R,'#2f9e44'); }
  else if(type==='olivier'){ for(const [dx,dy,rx,ry] of [[-.5,.2,.62,.48],[.5,.2,.62,.48],[0,-.12,.72,.5]]){ c.fillStyle='#94a85c'; c.beginPath(); c.ellipse(dx*R,cy+dy*R,rx*R,ry*R,0,0,7); c.fill(); }
    if(fr>0){ c.fillStyle='#343a40'; for(const [dx,dy] of [[-.6,.3],[-.2,.05],[.25,.35],[.62,.15],[.05,-.3],[-.45,-.05]]){ c.beginPath(); c.ellipse(dx*R,cy+dy*R,4.5*k*fr,6*k*fr,0,0,7); c.fill(); } } }
  else if(type==='bouleau'){ c.fillStyle='#94d82d'; c.beginPath(); c.ellipse(0,cy+.15*R,.72*R,1.05*R,0,0,7); c.fill(); c.fillStyle='#82c91e'; c.beginPath(); c.ellipse(-.2*R,cy+.3*R,.35*R,.5*R,0,0,7); c.fill(); }
  else if(type==='erable'){ for(const [dx,dy,r] of [[-.5,.25,.55],[.5,.25,.55],[0,-.3,.55],[-.42,-.2,.42],[.42,-.2,.42],[0,.3,.62]]) rond(dx*R,cy+dy*R,r*R,'#5c940d');
    c.fillStyle='#74b816'; for(const a of [-2.2,-1.57,-.94]){ c.beginPath(); c.moveTo(Math.cos(a)*R*.7,cy+Math.sin(a)*R*.7); c.lineTo(Math.cos(a)*R*1.04,cy+Math.sin(a)*R*1.04); c.lineTo(Math.cos(a+.3)*R*.75,cy+Math.sin(a+.3)*R*.75); c.closePath(); c.fill(); } }
  else if(type==='noisetier'){ for(const [dx,dy,r] of [[-.5,.3,.55],[.5,.3,.55],[0,-.1,.7]]) rond(dx*R,cy+dy*R,r*R,'#51cf66');
    if(fr>0) for(const [dx,dy] of [[-.5,.35],[.1,.15],[.55,.4],[-.15,-.35]]){ rond(dx*R,cy+dy*R,6.5*k*fr,'#a0522d'); c.fillStyle='#8ce99a'; c.beginPath(); c.arc(dx*R,cy+dy*R-3*k*fr,6*k*fr,Math.PI,0); c.fill(); } }
  else if(type==='figuier'){ rond(0,cy,R,'#2b8a3e'); for(const [dx,dy] of [[-.55,-.3],[.5,-.35],[-.1,.5],[.55,.4]]) rond(dx*R,cy+dy*R,.36*R,'#37b24d');
    if(fr>0){ c.fillStyle='#862e9c'; for(const [dx,dy] of [[-.4,.2],[.3,.1],[-.05,-.35],[.55,-.05]]){ c.beginPath(); c.ellipse(dx*R,cy+dy*R,7*k*fr,9*k*fr,0,0,7); c.fill(); } } }
  else { const coul={pommier:'#40c057',cerisier:'#69db7c',citronnier:'#2f9e44'}[type]||'#40c057'; rond(0,cy,R,coul); rond(-.35*R,cy-.3*R,.42*R,'rgba(255,255,255,.12)');
    if(fr>0){ if(type==='pommier') for(const [dx,dy] of [[-.5,.1],[.1,-.4],[.45,.25],[-.1,.45],[.6,-.2]]) rond(dx*R,cy+dy*R,8*k*fr,'#e03131');
      if(type==='citronnier'){ c.fillStyle='#fcc419'; for(const [dx,dy] of [[-.5,.1],[.15,-.4],[.45,.3],[-.1,.45],[.6,-.15]]){ c.beginPath(); c.ellipse(dx*R,cy+dy*R,9*k*fr,6.5*k*fr,.3,0,7); c.fill(); } }
      if(type==='cerisier') for(const [dx,dy] of [[-.45,.05],[.2,-.35],[.4,.35],[-.15,.45]]){ c.strokeStyle='#2b8a3e'; c.lineWidth=2; c.beginPath(); c.moveTo(dx*R,cy+dy*R-14*k); c.lineTo(dx*R-5*k,cy+dy*R); c.moveTo(dx*R,cy+dy*R-14*k); c.lineTo(dx*R+6*k,cy+dy*R); c.stroke();
        rond(dx*R-5*k,cy+dy*R,5.5*k*fr,'#c92a2a'); rond(dx*R+6*k,cy+dy*R,5.5*k*fr,'#c92a2a'); } } }
  /* le pot de terre cuite */
  c.fillStyle='rgba(0,0,0,.16)'; c.beginPath(); c.ellipse(0,4,pw*.5,10*k,0,0,7); c.fill();
  c.fillStyle='#c2703d'; c.strokeStyle='#7c3a12'; c.lineWidth=4; c.beginPath(); c.moveTo(-pw/2,-ph); c.lineTo(pw/2,-ph); c.lineTo(pw*.36,0); c.lineTo(-pw*.36,0); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#d9844d'; c.beginPath(); c.roundRect(-pw/2-6*k,-ph-14*k,pw+12*k,18*k,5); c.fill(); c.stroke();
  c.restore(); }
/* L'ÉTIQUETTE d'un arbre : le nom sur une plaque blanche, sous le pot */
function plaqueTc201P(c,nom,x,y,t=24,z=1){ if(z<=0) return; c.save(); c.font=`800 ${t}px "Segoe UI"`; const w=c.measureText(nom).width+t*.9; c.translate(x,y); const k=Math.min(1.12,z); c.scale(k,k);
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-t*.72,w,t*1.44,8); c.fill(); c.stroke(); ecrire(c,nom,0,1,t,'#212529'); c.restore(); }
/* L'ÉCUREUIL assis, tourné vers la droite : (x, yBas) ses pattes */
function ecureuilTc201P(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round';
  c.fillStyle='#c0632b'; c.beginPath(); c.moveTo(-10,-6); c.bezierCurveTo(-48,-6,-52,-58,-30,-72); c.bezierCurveTo(-14,-80,-6,-62,-18,-52); c.bezierCurveTo(-30,-40,-22,-22,-6,-18); c.closePath(); c.fill();
  c.beginPath(); c.ellipse(4,-22,17,22,0,0,7); c.fill(); c.fillStyle='#f4c08a'; c.beginPath(); c.ellipse(10,-20,8,14,0,0,7); c.fill();
  c.fillStyle='#c0632b'; c.beginPath(); c.arc(12,-48,13,0,7); c.fill(); c.beginPath(); c.moveTo(4,-58); c.lineTo(6,-72); c.lineTo(12,-60); c.closePath(); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(17,-50,2.6,0,7); c.arc(25,-46,2.2,0,7); c.fill();
  c.fillStyle='#a34f1f'; c.beginPath(); c.ellipse(-2,-1,8,4,0,0,7); c.ellipse(14,-1,8,4,0,0,7); c.fill();
  c.restore(); }
/* La pépinière : le ciel, la serre au loin, la haie, le sol de terre */
function pepiniereTc201P(c){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='rgba(255,255,255,.75)'; c.strokeStyle='#adb5bd'; c.lineWidth=4; c.beginPath(); c.moveTo(560,330); c.lineTo(560,230); c.quadraticCurveTo(760,110,960,230); c.lineTo(960,330); c.closePath(); c.fill(); c.stroke();
  for(const x of [660,760,860]){ c.beginPath(); c.moveTo(x,330); c.lineTo(x,158+Math.abs(x-760)*.45); c.stroke(); }
  c.fillStyle='#d8f5a2'; c.fillRect(-170,320,1396,120); c.fillStyle='#c0eb75'; for(let x=-160;x<1230;x+=56){ c.beginPath(); c.arc(x,322,30,Math.PI,0); c.fill(); }
  c.fillStyle='#d8b07a'; c.fillRect(-170,440,1396,400); c.fillStyle='#c99a5b'; for(let x=-150;x<1220;x+=130) c.fillRect(x,560+((x/130)%2)*60,60,8); }
const fondTc201P=c=>{ c.fillStyle='#f1f8ec'; c.fillRect(-170,-40,1396,800); c.fillStyle='#e3d2b0'; c.fillRect(-170,600,1396,200); };
const haloTc201P=(c,x,y,r,coul='140,233,154')=>{ c.fillStyle=`rgba(${coul},.5)`; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); };
/* « Ce que tu as appris » : le numéro dans un rond, puis les lignes */
function apprisTc201P(c,T,n,x,y,lignes,t,{taille=50,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,36*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,46,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+60,y+i*taille*1.22,taille,coul,'left')); }

FILMS['criteres-successifs']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':15.315,'01-depart':8.85,'02-tri-1':12.195,'03-tri-2':14.34,'04-question':22.13,'04b-reponse':12.14,
    '05-question':26.875,'05b-reponse':18.285,'06-appris':11.48,'07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{'00-accroche':1.1,'01-depart':1.2,'02-tri-1':1.4,'03-tri-2':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const [acc,dp,t1,t2,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:48px!important;min-height:86px;line-height:1.05;} #carte .q{font-size:46px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} body.repTc201P #carte .q{font-size:42px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1149]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); };
  const lettreT=(clip,l)=>{ const W=window.CUES['criteres-successifs'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };

  const finTitre=m0('Gaspard')-.08, tPe0=m0('pépiniériste'), tPo0=m0('pousser'), tCl0=m0('cliente'), tTr0=m0('tris');
  const aSi=m1('six'), aNoms=['pommier','sapin','cerisier','citronnier','chêne',"l'olivier"].map(w=>m1(w));
  const bGa=m2('garde'), bSa=m2('sapin'), bCh=m2('chêne'), bRe=m2('reste'), bNoms=['pommier','cerisier','citronnier',"l'olivier"].map(w=>m2(w));
  const cRe=m3('restent'), cGa=m3('garde'), cPo=m3('pommier'), cCe=m3('cerisier'), cRe2=m3('reste'), cCi=m3('citronnier'), cOl=m3("l'olivier"), cUn=m3('Un');
  const dTr=mq1('Troisième'), dDe=mq1('deux'), dCi=mq1('citronnier'), dCq=mq1('cinquante'), dOl=mq1("l'olivier"), dTo=mq1('trois'), dQu=mq1('Quel');
  const eOl=mr1("L'olivier"), eTo=mr1('trois'), ePa=mr1('passe'), eCi=mr1('citronnier'), ePo=mr1('pommier'), eDe=mr1('deuxième');
  const gJo=mq2('jour'), gCi=mq2('cinq'), gNoms=['noisetier','bouleau','sapin','figuier',"l'érable"].map(w=>mq2(w)), gAp=mq2('Après'), gRe=mq2('reste'), gQu=mq2('Quel');
  const hEs=mr2("J'essaie"), hDe=mr2('départ'), hNo=mr2('noisetier'), hFi=mr2('figuier'), hFr=mr2('fruits'), hNs=mr2('noisettes'), hFg=mr2('figues'), hGa=mr2('Garder'), hSa=mr2('sapin'), hBo=mr2('bouleau'), hEr=mr2("l'érable"), hPe=mr2('perdent');
  const iFa=mA('fais'), iRe=mA('retrouver');

  /* les six arbres de la pépinière : type, nom, x, hauteur */
  const ARBRES=[['pommier','pommier',290,262],['sapin','sapin',450,300],['cerisier','cerisier',610,270],['citronnier','citronnier',770,232],['chene','chêne',930,300],['olivier','olivier',1090,284]];
  const YB=600, BAS=1060;
  /* le départ d'un arbre : il glisse, posé, tout droit vers le bas, hors du cadre */
  const part=(T,t)=>YB+(BAS-YB)*douxE(entreE(T,t+.25,t+1.45));
  /* l'écureuil saute de cime en cime, au nom de chaque arbre (01) ; avant, il est sur le pommier */
  const cime=i=>[ARBRES[i][2]+(i===1?0:4),YB-ARBRES[i][3]+(i===1?10:6)];
  function ecureuil(c,T){ let i=0; for(let j=1;j<6;j++) if(T>=aNoms[j]-.15) i=j;
    const t0=aNoms[i]-.15, u=i?Math.min(1,(T-t0)/.55):1;
    if(u>=1){ const [x,y]=cime(i); ecureuilTc201P(c,x,y,.95); return; }
    const [xa,ya]=cime(i-1), [xb,yb]=cime(i), v=douxE(u), h=Math.min(ya,yb)-70; const y=(1-v)*(1-v)*ya+2*v*(1-v)*(2*h-(ya+yb)/2)+v*v*yb;
    ecureuilTc201P(c,xa+(xb-xa)*v,y,.95); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisTc201P(c,T,1,-40,170,['je fais les tris un par un,',"dans l'ordre,",'sur ceux qui restent'],iFa,{coul:'#74c0fc'});
      apprisTc201P(c,T,2,-40,480,['pour retrouver un critère,',"je l'essaie sur la liste de départ"],iRe,{coul:'#ffd43b'});
      if(T>=iFa+.3){ const z=Math.min(1,zoom(T,iFa+.3,.35)); arbreTc201P(c,'olivier',1040,640,300,{z}); if(z>=1) ecureuilTc201P(c,1044,346,.95); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : cinq arbres ; il reste le noisetier et le figuier ; quel critère ? */
      fondTc201P(c); const enR=T>=r2;
      /* en haut, ceux qui restent ; en bas, ceux qui partiront (rien devant eux) */
      const P=[['noisetier','noisetier',150,330,gNoms[0],0],['bouleau','bouleau',145,640,gNoms[1],1],['sapin','sapin',290,640,gNoms[2],1],['figuier','figuier',390,330,gNoms[3],0],['erable','érable',440,640,gNoms[4],1]];
      const sort=T>=gRe?douxE(entreE(T,gRe+.3,gRe+1.5)):0, retour=enR&&T>=hDe?douxE(entreE(T,hDe,hDe+1.2)):0;
      /* l'étagère de bois qui porte la rangée du haut */
      c.fillStyle='#8a5a2b'; c.fillRect(66,346,14,300); c.fillRect(506,346,14,300); c.fillStyle='#a5673f'; c.fillRect(56,330,474,18);
      P.forEach(([type,nom,x,yb,t,bas])=>{ if(T<t) return; const y=bas&&retour<=0?yb+(900-yb)*sort:yb, z=zoom(T,t,.4), H=176, cy=y-H+35; /* au retour (« la liste de départ »), la rangée du bas réapparaît en fondu, sur place */
        c.save(); if(bas&&retour>0) c.globalAlpha=retour;
        if(enR){ if((type==='noisetier'&&T>=hNo)||(type==='figuier'&&T>=hFi)) haloTc201P(c,x,cy,52);
          if(type==='sapin'&&T>=hSa) haloTc201P(c,x,cy+10,52,'116,192,252');
          if((type==='bouleau'&&T>=hBo)||(type==='erable'&&T>=hEr)) haloTc201P(c,x,cy,52,'255,192,120'); }
        const fr=type==='noisetier'?(enR&&T>=hNs?Math.min(1,zoom(T,hNs,.4)):0):type==='figuier'?(enR&&T>=hFg?Math.min(1,zoom(T,hFg,.4)):0):1;
        arbreTc201P(c,type,x,y,H,{k:.62,fr,z}); plaqueTc201P(c,nom,x,bas?y+24:y+46,21,z); c.restore(); }); /* rangée du haut : l'étiquette sous la planche de l'étagère */
      gaspardTc201P(c,-48,700,.5,{brasD:[[92,-300],[140,-268]]});
      if(!enR){ if(T>=gQu) et(c,T,gQu,`quel critère${NBSP}?`,215,60,54,ORANGE); else if(T>=gAp) et(c,T,gAp,'après son tri',215,60,50,VERT); else if(T>=gCi) et(c,T,gCi,'un autre jour : 5 arbres',215,60,40,BLEU); else if(T>=gJo) et(c,T,gJo,'un autre jour',215,60,50,BLEU); }
      else { if(T>=hPe) et(c,T,hPe,'perdent leurs feuilles',215,60,36,ORANGE); else if(T>=hGa) et(c,T,hGa,'garde ses feuilles : le sapin',215,60,34,BLEU);
        else if(T>=hFr) et(c,T,hFr,`des fruits qu'on mange${NBSP}!`,215,60,40,VERT,1); else if(T>=hEs) et(c,T,hEs,'la liste de départ',215,60,50,BLEU); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : plus de 2 m ? le citronnier 1,50 m, l'olivier 3 m */
      fondTc201P(c); const enR=T>=r1, Y=660, PX=140;
      if(enR&&T>=eOl) haloTc201P(c,360,Y-420+50,74);
      if(enR&&T>=eCi) haloTc201P(c,140,Y-210+50,64,'255,135,135');
      arbreTc201P(c,'citronnier',140,Y,210,{k:.9}); arbreTc201P(c,'olivier',360,Y,420,{k:.9});
      plaqueTc201P(c,'citronnier',140,Y+28,22); plaqueTc201P(c,'olivier',360,Y+28,22);
      if(enR&&T>=dDe){ const u=Math.min(1,(T-Math.max(dDe,r1))/.6); /* le pointillé des 2 m n'apparaît qu'à la réponse : pendant la question, il montrait la réponse */ c.save(); c.setLineDash([16,12]); c.strokeStyle=ROUGE; c.lineWidth=5; c.beginPath(); c.moveTo(50,Y-2*PX); c.lineTo(50+370*u,Y-2*PX); c.stroke(); c.restore();
        et(c,T,dDe,'2 m',490,Y-2*PX,34,ROUGE); }
      if(T>=dCq) et(c,T,dCq,'1,50 m',140,Y-210-34,34,BLEU);
      if(T>=dTo) et(c,T,dTo,'3 m',360,Y-420-36,36,BLEU,enR&&T>=eTo&&T<ePa+1?1:0);
      gaspardTc201P(c,-48,700,.5,{brasD:[[92,-300],[140,-268]]});
      if(enR){ if(T>=eDe) et(c,T,eDe,'pommier : parti au 2e tri',215,60,36,ORANGE); else if(T>=ePo) et(c,T,ePo,'le pommier : déjà parti',215,60,40,ORANGE);
        else if(T>=eCi) et(c,T,eCi,'le citronnier : trop petit',215,60,38,ROUGE); else if(T>=ePa) et(c,T,ePa,`l'olivier passe${NBSP}!`,215,60,50,VERT,1); }
      else if(T>=dQu) et(c,T,dQu,`quel arbre reste${NBSP}?`,215,60,52,ORANGE);
      else if(T>=dDe) et(c,T,dDe,'3e tri : plus de 2 m',215,60,48,ORANGE);
      else if(T>=dTr) et(c,T,dTr,'3e tri',215,60,54,ORANGE);
      tab.maj(); return; }

    /* l'accroche et les deux tris : la pépinière, Gaspard, les six arbres en pot */
    pepiniereTc201P(c);
    const partis={1:T>=t1?bSa:1e9,4:T>=t1?bCh:1e9,0:T>=t2?cPo:1e9,2:T>=t2?cCe:1e9};
    ARBRES.forEach(([type,nom,x,H],i)=>{ const tp=partis[i]??1e9, y=T>=tp?part(T,tp):YB;
      if(y>=BAS) return;
      const reste=(T>=t1&&T<t2&&T>=bNoms[[0,2,3,5].indexOf(i)]&&[0,2,3,5].includes(i))||(T>=t2&&((i===3&&T>=cCi)||(i===5&&T>=cOl)));
      const parti=T>=tp-.25&&T<tp+1.5, nomme=T>=dp&&T<t1&&T>=aNoms[i]&&T<aNoms[i]+1.1;
      if(parti) haloTc201P(c,x,y-H+56,66,'255,135,135'); else if(reste||nomme) haloTc201P(c,x,y-H+56,66);
      arbreTc201P(c,type,x,y,H); plaqueTc201P(c,nom,x,y+30,24,T>=dp?zoom(T,aNoms[i],.4):0); });
    if(T<t1) ecureuil(c,T); else ecureuilTc201P(c,...cime(5),.95);
    gaspardTc201P(c,80,700,.9,{brasD:T>=dp?[[100,-300],[140,-258]]:null});
    if(T>=t2){ if(T>=cUn) et(c,T,cUn,`un tri à la fois, dans l'ordre${NBSP}!`,650,64,48,VERT,1); else if(T>=cGa) et(c,T,cGa,'2e tri : garde ses feuilles en hiver',650,64,46,BLEU); else et(c,T,t2,'2e tri, sur ceux qui restent',650,64,48,BLEU); }
    else if(T>=t1){ if(T>=bGa) et(c,T,bGa,"1er tri : des fruits qu'on mange",650,64,48,ORANGE); else et(c,T,t1,'1er tri',650,64,54,ORANGE); }
    else if(T>=dp){ if(T>=aSi) et(c,T,aSi,'6 arbres',650,64,56,VERT); else et(c,T,dp,'dans la pépinière',650,64,54,VERT); }
    else { et(c,T,finTitre+.08,'Gaspard',80,90,58,BLEU);
      if(T>=tTr0) et(c,T,tTr0,`des tris, un par un${NBSP}!`,700,64,52,ROSE); else if(T>=tCl0) et(c,T,tCl0,'une cliente veut un arbre précis',700,64,48,ORANGE); else if(T>=tPo0) et(c,T,tPo0,'il fait pousser de jeunes arbres',700,64,48,VERT); else if(T>=tPe0) et(c,T,tPe0,'pépiniériste',700,64,56,VERT); }
    tab.maj(); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Quel'); const phrase1=[qa(`Quel arbre reste à la fin${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Quel'); const phrase2=[qb(`Quel critère a-t-il choisi${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:lettreT('04b-reponse','B')-r1,
      phrase:phrase1,pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['le citronnier','citronnier',2],["l'olivier","l'olivier",2],['le pommier','pommier']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','B'),'B !']],reponse:[ph("L'olivier mesure 3 m.",eOl,mr1('mesure'),eTo,mr1('mètres'))],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:lettreT('05b-reponse','A')-r2,
      phrase:phrase2,pause:pause2,
      choix:choixT(q2,mq2,'05-question',[["donne des fruits qu'on mange",'donne'],['garde ses feuilles en hiver','garde'],['perd ses feuilles en hiver','perd']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','A'),'A !']],reponse:[ph(`Des fruits qu'on mange${NBSP}!`,hFr)],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bGa+1.2,'Trier en<br>plusieurs fois');
  return { clips,FIN,titre:'Les tris du pépiniériste',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dp,t1,t2,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repTc201P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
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
