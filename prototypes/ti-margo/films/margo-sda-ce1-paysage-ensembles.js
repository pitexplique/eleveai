/* ============================================================
   Série Ti Margo, solides + données + algorithmique CE1 — PAYSAGE 19 : « Les fiches de la vétérinaire » (micro ce1_tri_ensembles), 25/12/2026.
   Série « 16 micros sans vidéo », script § 05 validé par Frédéric le 25/12. Voix : manim/voix/margo-sda-ce1-ensembles-paysage.json.
   Inès, vétérinaire (blouse blanche, stéthoscope), dans un parc animalier. Deux grands cercles qui se croisent : le bleu (nage), le jaune (a des plumes).
   Fiches = dessins avec leur nom : poisson (bleu seul), poule (jaune seul), canard (milieu), lapin (dehors).
   Q1 : le manchot → A (au milieu). Q2 : poule, perroquet (jaune seul), canard, manchot (milieu) ; combien ont des plumes ? → C (quatre).
   Pendant les questions, les cercles sont l'un au-dessus de l'autre, à gauche (x < 536), Inès en bas à gauche. Ceinture blanche. Dessins locaux (suffixe En19P).
   ============================================================ */

/* Une PERSONNE debout, de face : (x, yBas) les pieds ; bras = [coude, main] (repère de la personne, tête en (0, −466)) */
function persoEn19P(c,x,yBas,s=1,{haut='#f8f9fa',bas='#495057',peau='#8d5524',cheveux='#1a1008',brasG=null,brasD=null}={}){
  c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  c.fillStyle=bas; c.beginPath(); c.roundRect(-48,-210,44,195,8); c.roundRect(4,-210,44,195,8); c.fill();
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-58,-32,56,32,10); c.roundRect(4,-32,56,32,10); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.roundRect(-52,-500,104,128,40); c.fill();
  /* la blouse blanche, longue, et la tenue verte dessous */
  c.fillStyle='#38d9a9'; c.beginPath(); c.roundRect(-58,-405,116,200,30); c.fill();
  c.fillStyle=haut; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.moveTo(-64,-380); c.quadraticCurveTo(-64,-408,-30,-408); c.lineTo(-14,-408); c.lineTo(-10,-150); c.lineTo(-72,-150); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(64,-380); c.quadraticCurveTo(64,-408,30,-408); c.lineTo(14,-408); c.lineTo(10,-150); c.lineTo(72,-150); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#74c0fc'; c.fillRect(30,-300,26,8);
  const G=brasG||[[-92,-290],[-62,-236]], D=brasD||[[92,-290],[62,-240]];
  for(const [sx,[co,ma]] of [[-1,G],[1,D]]){ c.strokeStyle='#9aa3ad'; c.lineWidth=33; c.beginPath(); c.moveTo(sx*52,-376); c.lineTo(co[0],co[1]); c.stroke(); /* contour de la manche : visible aussi sur le tableau blanc */
    c.strokeStyle='#eef0f2'; c.lineWidth=28; c.beginPath(); c.moveTo(sx*52,-376); c.lineTo(co[0],co[1]); c.stroke();
    c.strokeStyle=peau; c.lineWidth=20; c.beginPath(); c.moveTo(co[0],co[1]); c.lineTo(ma[0],ma[1]); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(ma[0],ma[1],15,0,7); c.fill(); }
  c.fillStyle=peau; c.fillRect(-13,-432,26,36);
  /* le stéthoscope autour du cou */
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(-24,-412); c.quadraticCurveTo(-34,-340,-6,-318); c.moveTo(24,-412); c.quadraticCurveTo(30,-350,12,-330); c.stroke();
  c.fillStyle='#adb5bd'; c.beginPath(); c.arc(-4,-314,11,0,7); c.fill();
  c.fillStyle=peau; c.beginPath(); c.arc(0,-466,41,0,7); c.fill();
  c.fillStyle=cheveux; c.beginPath(); c.arc(0,-480,43,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-462,5,0,7); c.arc(14,-462,5,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-448,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
const inesEn19P=(c,x,yBas,s,o={})=>persoEn19P(c,x,yBas,s,o);
/* LES ANIMAUX des fiches, de profil vers la droite, centrés dans une boîte d'environ 110 × 90 autour de (x, y) */
function animalEn19P(c,type,x,y,s=1,nage=false){ c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  const oeil=(ox,oy,r=4.5)=>{ c.fillStyle='#212529'; c.beginPath(); c.arc(ox,oy,r,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ox+1.3,oy-1.3,r*.35,0,7); c.fill(); };
  if(type==='poisson'){ c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(-36,0); c.lineTo(-58,-24); c.lineTo(-58,24); c.closePath(); c.fill();
    c.beginPath(); c.ellipse(4,0,44,26,0,0,7); c.fill(); c.fillStyle='#ffa94d'; c.beginPath(); c.moveTo(-4,-22); c.lineTo(14,-38); c.lineTo(22,-20); c.closePath(); c.fill();
    c.strokeStyle='#e8590c'; c.lineWidth=3; c.beginPath(); c.arc(18,0,14,-1.2,1.2); c.stroke(); oeil(30,-6);
    c.strokeStyle='#74c0fc'; c.lineWidth=3; for(const [a,b] of [[58,-24],[66,-38]]){ c.beginPath(); c.arc(a,b,5,0,7); c.stroke(); } }
  else if(type==='poule'){ c.strokeStyle='#f59f00'; c.lineWidth=5; for(const px of [-8,12]){ c.beginPath(); c.moveTo(px,22); c.lineTo(px,44); c.lineTo(px+10,46); c.stroke(); }
    c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(-34,-4); c.quadraticCurveTo(-66,-40,-48,-50); c.quadraticCurveTo(-40,-24,-26,-12); c.fill();
    c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.ellipse(0,4,40,26,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.arc(32,-22,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(28,-40,7,0,7); c.arc(37,-40,6,0,7); c.fill(); c.beginPath(); c.ellipse(42,-12,4,7,0,0,7); c.fill();
    c.fillStyle='#fab005'; c.beginPath(); c.moveTo(47,-24); c.lineTo(60,-20); c.lineTo(47,-16); c.closePath(); c.fill(); oeil(36,-26,3.5); }
  else if(type==='canard'){ c.strokeStyle='#f76707'; c.lineWidth=5; if(!nage) for(const px of [-6,12]){ c.beginPath(); c.moveTo(px,22); c.lineTo(px,42); c.stroke(); c.fillStyle='#f76707'; c.beginPath(); c.moveTo(px-3,42); c.lineTo(px+14,44); c.lineTo(px-3,47); c.closePath(); c.fill(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=2; c.beginPath(); c.ellipse(0,4,42,24,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-38,0); c.lineTo(-56,-14); c.lineTo(-36,-12); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(34,-26,16,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(26,-14,16,8);
    c.fillStyle='#fab005'; c.beginPath(); c.ellipse(54,-22,13,6,0,0,7); c.fill(); c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(-4,0,22,11,-.2,0,7); c.fill(); oeil(38,-30,3.5); }
  else if(type==='lapin'){ c.fillStyle='#a1a8b0'; for(const px of [-20,30]) { c.beginPath(); c.roundRect(px-6,18,12,24,5); c.fill(); } /* 4 pattes qui se comptent : celles de derrière décalées */
    c.fillStyle='#ced4da'; for(const px of [-38,8]) { c.beginPath(); c.roundRect(px-6,18,12,26,5); c.fill(); }
    c.beginPath(); c.ellipse(-4,4,42,26,0,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-46,-2,11,0,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=2.5; c.beginPath(); c.arc(-46,-2,11,Math.PI*.45,Math.PI*1.55); c.stroke(); /* le pompon se voit aussi sur la fiche blanche */
    c.fillStyle='#ced4da'; c.beginPath(); c.arc(36,-16,19,0,7); c.fill();
    for(const [ex,a] of [[28,-.15],[40,.12]]){ c.fillStyle='#ced4da'; c.beginPath(); c.ellipse(ex,-56,7,24,a,0,7); c.fill(); c.fillStyle='#faa2c1'; c.beginPath(); c.ellipse(ex,-54,3,16,a,0,7); c.fill(); }
    c.fillStyle='#f06595'; c.beginPath(); c.arc(54,-14,4,0,7); c.fill(); oeil(42,-20,3.5); }
  else if(type==='manchot'){ c.fillStyle='#fab005'; c.beginPath(); c.ellipse(-8,44,12,5,0,0,7); c.ellipse(12,44,12,5,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(0,0,30,44,0,0,7); c.fill();
    c.fillStyle='#f8f9fa'; c.beginPath(); c.ellipse(6,8,19,34,0,0,7); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.ellipse(-24,4,9,24,.25,0,7); c.fill();
    c.beginPath(); c.arc(6,-40,20,0,7); c.fill(); c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(4,-26,14,5,0,0,7); c.fill();
    c.fillStyle='#fd7e14'; c.beginPath(); c.moveTo(22,-42); c.lineTo(40,-38); c.lineTo(22,-34); c.closePath(); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(14,-46,5,0,7); c.fill(); oeil(15,-46,3); }
  else if(type==='perroquet'){ c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-14,22); c.lineTo(-34,60); c.lineTo(-18,60); c.lineTo(0,26); c.closePath(); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.ellipse(0,0,24,34,-.3,0,7); c.fill();
    c.fillStyle='#fcc419'; c.beginPath(); c.ellipse(-10,4,12,24,-.3,0,7); c.fill(); c.fillStyle='#1c7ed6'; c.beginPath(); c.ellipse(-14,12,8,16,-.3,0,7); c.fill();
    c.fillStyle='#e03131'; c.beginPath(); c.arc(12,-30,17,0,7); c.fill(); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(16,-30,8,0,7); c.fill();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(26,-34); c.quadraticCurveTo(44,-34,34,-14); c.lineTo(26,-22); c.closePath(); c.fill();
    c.strokeStyle='#868e96'; c.lineWidth=4; for(const px of [-4,8]){ c.beginPath(); c.moveTo(px,30); c.lineTo(px,40); c.stroke(); } oeil(16,-31,3); }
  c.restore(); }
const BOITES_EN19P={poisson:[-58,71,-43,26],poule:[-60,60,-47,47],canard:[-56,67,-42,47],lapin:[-57,58,-80,44],manchot:[-33,40,-60,49],perroquet:[-34,44,-47,60]};
/* UNE FICHE : (x, y) le centre, côté w ; le dessin, puis le nom ; lueur (vert), rouge */
function ficheEn19P(c,x,y,w,type,nom,{z=1,lueur=0,rouge=0,nk=.17,hk=1.08,px=0}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*hk; c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0||rouge>0){ c.fillStyle=rouge>0?`rgba(255,135,135,${.8*Math.min(1,rouge)})`:`rgba(255,212,59,${.85*Math.min(1,lueur)})`; c.beginPath(); c.roundRect(-w/2-12,-h/2-12,w+24,h+24,20); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,14); c.fill(); c.stroke();
  /* le dessin tient ENTIER dans la fiche, au-dessus du nom (boîte de chaque animal) */
  /* nk = taille du nom (× w) ; un grand nom laisse moins de place au dessin */
  if(px){ /* nom de taille imposée (la même pour toutes les fiches d'un écran) ; le dessin occupe la place au-dessus */
    const [x0,x1,y0,y1]=BOITES_EN19P[type], yh=-h/2+6, yb=h/2-px*1.45-4, s=Math.min(.8*w/(x1-x0),(yb-yh)/(y1-y0));
    animalEn19P(c,type,-s*(x0+x1)/2,(yh+yb)/2-s*(y0+y1)/2,s);
    c.fillStyle='#343a40'; c.font=`800 ${px}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,0,h/2-px*.8);
    c.restore(); return; }
  const gros=nk>.2, [x0,x1,y0,y1]=BOITES_EN19P[type], s=Math.min((gros?.8:.86)*w/(x1-x0),(gros?.68:.77)*w/(y1-y0));
  animalEn19P(c,type,-s*(x0+x1)/2,(gros?-.13:-.095)*w-s*(y0+y1)/2,s);
  c.font=`800 ${Math.round(w*nk)}px "Segoe UI"`; if(gros){ const lw=c.measureText(nom).width; if(lw>w*.8) c.font=`800 ${Math.round(w*nk*w*.8/lw)}px "Segoe UI"`; }
  c.fillStyle='#343a40'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(nom,0,h/2-w*.14);
  c.restore(); }
/* LES DEUX CERCLES : le bleu (B) et le jaune (J), r le rayon ; fond translucide ; lb, lj, lm = halos du bleu, du jaune, du milieu */
function cerclesEn19P(c,B,J,r,{zb=1,zj=1,lb=0,lj=0,lm=0,rm=0}={}){ c.save();
  const rond=(P,rr)=>{ c.beginPath(); c.arc(P[0],P[1],rr,0,7); };
  if(zb>0){ c.fillStyle='rgba(116,192,252,.22)'; rond(B,r*Math.min(1,zb)); c.fill(); }
  if(zj>0){ c.fillStyle='rgba(255,212,59,.22)'; rond(J,r*Math.min(1,zj)); c.fill(); }
  if(lb>0){ c.fillStyle=`rgba(116,192,252,${.35*lb})`; rond(B,r); c.fill(); }
  if(lj>0){ c.fillStyle=`rgba(255,212,59,${.45*lj})`; rond(J,r); c.fill(); }
  if(lm>0||rm>0){ c.save(); rond(B,r); c.clip(); c.fillStyle=rm>0?`rgba(255,135,135,${.55*rm})`:`rgba(140,233,154,${.6*lm})`; rond(J,r); c.fill(); c.restore(); }
  c.lineWidth=9; if(zb>0){ c.strokeStyle='#1c7ed6'; rond(B,r*Math.min(1,zb)); c.stroke(); } if(zj>0){ c.strokeStyle='#f59f00'; rond(J,r*Math.min(1,zj)); c.stroke(); }
  c.restore(); }
/* Le parc animalier : le ciel, les arbres, la clôture, l'herbe */
function parcEn19P(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-170,-40,1396,800);
  c.fillStyle='#8ce99a'; c.fillRect(-170,430,1396,400);
  for(const [x,r] of [[-60,90],[160,70],[980,100],[1130,80]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-14,330,28,110); c.fillStyle='#40c057'; c.beginPath(); c.arc(x,300,r,0,7); c.fill(); }
  c.fillStyle='#c08a4a'; for(let x=-160;x<1220;x+=70) c.fillRect(x,380,16,90); c.fillRect(-170,400,1396,14); c.fillRect(-170,440,1396,14);
  c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(820,600,190,50,0,0,7); c.fill(); }
function apprisEn19P(c,T,n,x,y,lignes,t,{taille=52,coul='#8ce99a'}={}){ if(T<t) return; c.fillStyle='#f5a50a'; c.beginPath(); c.arc(x,y,34*Math.min(1.06,zoom(T,t,.3)),0,7); c.fill(); ecrire(c,String(n),x,y+2,44,'#212529');
  lignes.forEach((s,i)=>ecrire(c,s,x+58,y+i*taille*1.22,taille,coul,'left')); }

FILMS['ensembles']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':11.305,'01-deux-cercles':13.665,'02-milieu':9.875,'03-dehors':6.89,'04-question':15.485,'04b-reponse':6.665,
    '05-question':18.99,'05b-reponse':13.375,'06-appris':12.96,'07-abonne':6.1};
  const K=Object.keys(DUR), clips=enchainer(.4,K,DUR,{'00-accroche':1.1,'01-deux-cercles':1.2,'02-milieu':1.4,'03-dehors':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const [acc,dc,mi,de,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:52px!important;min-height:88px;line-height:1.08;} #carte .q{font-size:48px!important;line-height:1.1;} #carte #pause{font-size:40px!important;} body.repEn19P #carte .q{font-size:42px!important;}'; document.head.append(css);

  const [m0,m1,m2,m3,mq1,mr1,mq2,mr2,mA]=K.slice(0,9).map(M);
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', JAUNE='#e67700';
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T<t) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; const z=Math.min(c.measureText(s).width>250?1.04:1.15,zoom(T,t,.45)), k=z*taille; c.font=`800 ${Math.round(k)}px "Segoe UI"`; const m=c.measureText(s).width/2+k*.4+6; c.restore();
    const [g,d]=[-96,(T>=q1&&T<fin('04b-reponse')+.7)||(T>=q2&&T<fin('05b-reponse')+.7)?536:1135]; etiquetteME(c,s,Math.max(g+m,Math.min(d-m,x)),y,taille,{z,coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); };
  const lettreT=(clip,l)=>{ const W=window.CUES['ensembles'][clip], m=W.find((x,i)=>x[1]===l&&(i<=1||x[0]-W[i-1][0]>=.7))||W.find(x=>x[1]===l); if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };

  const finTitre=m0('Inès',2)-.08, tVe0=m0('vétérinaire'), tPa0=m0('parc'), tFi0=m0('fiches'), tCe0=m0('cercles');
  const aBl=m1('bleu'), aNa=m1('nagent'), aJa=m1('jaune'), aPl=m1('plumes'), aPo=m1('poisson'), aNa2=m1('nage'), aBl2=m1('bleu',2), aPu=m1('poule'), aPl2=m1('plumes',2), aJa2=m1('jaune',2);
  const bCa=m2('canard'), bNa=m2('nage'), bPl=m2('plumes'), bMi=m2('milieu'), bCr=m2('croisent'), bFo=m2('fois');
  const cLa=m3('lapin'), cNa=m3('nage'), cPl=m3('plumes'), cDe=m3('dehors'), cCe=m3('cercles');
  const dMa=mq1('manchot'), dNa=mq1('nage'), dPl=mq1('plumes');
  const eOu=mr1('oui'), eMi=mr1('milieu'), eCe=mr1('cercles');
  const gJa=mq2('jaune'), gPo=mq2('poule'), gPe=mq2('perroquet'), gMi=mq2('milieu'), gCa=mq2('canard'), gMa=mq2('manchot'), gCo=mq2('Combien');
  const hJa=mr2('jaune'), hMi=mr2('milieu'), hPo=mr2('poule'), hPe=mr2('perroquet'), hCa=mr2('canard'), hMa=mr2('manchot'), hQu=mr2('Quatre'), hDe=mr2('Deux'), hOu=mr2('oubliant');
  const iPo=mA('pose'), iOu=mA('Oui'), iNo=mA('Non'), iEt=mA('Et');

  /* les grands cercles (01 à 03) et leurs places */
  const GB=[365,385], GJ=[745,385], GR=300, W=150, P_B=[215,385], P_J=[895,385], P_M=[555,385], P_D=[1070,636], P_ATT=[1081,144]; /* le canard attend en haut à droite, hors des cercles et des noms */
  /* les cercles des questions : l'un au-dessus de l'autre, à gauche */
  const QB=[300,245], QJ=[300,425], QR=180;
  const glisse=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  /* le canard descend en arc, au-dessus de la fiche de la poule (point de contrôle (760, 120)) */
  const arcCa=u=>{ const v=1-u; return [v*v*P_ATT[0]+2*u*v*760+u*u*P_M[0],v*v*P_ATT[1]+2*u*v*120+u*u*P_M[1]]; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      apprisEn19P(c,T,1,-40,150,['je pose les deux questions','à chaque animal'],iPo,{coul:'#74c0fc'});
      apprisEn19P(c,T,2,-40,345,['oui aux deux : au milieu'],iOu,{coul:'#8ce99a'});
      apprisEn19P(c,T,3,-40,460,['non aux deux : dehors'],iNo,{coul:'#ffc078'});
      apprisEn19P(c,T,4,-40,575,['un cercle compte aussi son milieu'],iEt,{coul:'#ffd43b'});
      if(T>=iPo+.3){ const z=Math.min(1,zoom(T,iPo+.3,.35)); cerclesEn19P(c,[905,250],[1025,250],100*z,{lm:T>=iOu&&T<iNo?1:0}); }
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : le jaune (poule, perroquet) et le milieu (canard, manchot) ; combien ont des plumes ? */
      fondQ(c,T); const enR=T>=r2;
      cerclesEn19P(c,QB,QJ,QR,{lj:enR&&T>=hJa&&T<hPo?1:0,lm:enR&&T>=hMi&&T<hPo?1:0,rm:enR&&T>=hOu?1:0});
      etiquettesQ(c,T);
      const F=[[250,510,'poule','poule',gPo,hPo],[350,510,'perroquet','perroquet',gPe,hPe],[250,335,'canard','canard',gCa,hCa],[350,335,'manchot','manchot',gMa,hMa]];
      c.font='800 100px "Segoe UI"'; const PX=Math.min(18,Math.floor(100*.88*92/c.measureText('perroquet').width)); /* même taille pour les 4 noms */ /* ≥ 20 px des traits des cercles */
      F.forEach(([x,y,type,nom,t,th])=>{ if(T<t) return; ficheEn19P(c,x,y,92,type,nom,{z:zoom(T,t,.4),lueur:enR&&T>=th&&T<hDe?1:0,hk:.89,px:PX}); });
      if(enR&&T>=hQu) et(c,T,hQu,`quatre${NBSP}!`,40,45,46,VERT,T<hDe?1:0);
      inesEn19P(c,-48,700,.5);
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : où va le manchot ? */
      fondQ(c,T); const enR=T>=r1;
      cerclesEn19P(c,QB,QJ,QR,{lm:enR&&T>=eMi?1:0});
      etiquettesQ(c,T);
      const u=enR?douxE(entreE(T,eMi-.2,eMi+.8)):0, [x,y]=glisse([-40,92],[300,335],u);
      if(T>=dMa) ficheEn19P(c,x,y,100,'manchot','manchot',{z:zoom(T,dMa,.4),nk:.22});
      inesEn19P(c,-48,700,.5,{brasD:[[92,-300],[140,-270]]});
      tab.maj(); return; }

    /* les scènes 01 à 03 : les grands cercles côte à côte */
    if(T>=dc){ c.fillStyle='#f8f9fa'; c.fillRect(-170,-40,1396,800);
      cerclesEn19P(c,GB,GJ,GR,{zb:zoom(T,aBl,.3)&&Math.min(1,(T-aBl)/.5),zj:T>=aJa?Math.min(1,(T-aJa)/.5):0,
        lb:(T>=aBl2&&T<aBl2+1)||(T>=bNa&&T<bNa+.9)?1:0,lj:(T>=aJa2&&T<aJa2+1)||(T>=bPl&&T<bPl+.9)?1:0,
        lm:(T>=bMi&&T<bFo+.6)?1:0});
      if(T>=aNa) et(c,T,aNa,'nage',340,40,44,BLEU,T>=bNa&&T<bNa+.9?1:0);
      if(T>=aPl) et(c,T,aPl,'a des plumes',740,40,44,JAUNE,T>=bPl&&T<bPl+.9?1:0);
      if(T>=aPo) ficheEn19P(c,...P_B,W,'poisson','poisson',{z:zoom(T,aPo,.4)});
      if(T>=aPu) ficheEn19P(c,...P_J,W,'poule','poule',{z:zoom(T,aPu,.4)});
      if(T>=bCa){ const u=douxE(entreE(T,bMi-.3,bMi+.7)); ficheEn19P(c,...arcCa(u),120+(W-120)*u,'canard','canard',{z:zoom(T,bCa,.4)}); }
      if(T>=cLa){ ficheEn19P(c,...P_D,110,'lapin','lapin',{z:zoom(T,cLa,.4),lueur:T>=cDe&&T<cDe+1.2?1:0});
        if(T>=cDe) et(c,T,cDe,'dehors',1040,40,40,ORANGE,1); else if(T>=cPl) et(c,T,cPl,'pas de plumes',1040,40,28,ROUGE); else if(T>=cNa) et(c,T,cNa,'ne nage pas',1040,40,28,ROUGE); }
      inesEn19P(c,-30,710,.62,{brasD:[[92,-300],[120,-250]]});
      tab.maj(); return; }

    /* l'accroche : le parc animalier, Inès, ses fiches, puis deux grands cercles */
    if(T>=tCe0){ /* les deux grands cercles : au tableau blanc (ils ne flottent pas dans le ciel du parc) */
      c.fillStyle='#f8f9fa'; c.fillRect(-170,-40,1396,800);
      inesEn19P(c,240,700,.92,{brasD:[[100,-300],[150,-250]]});
      cerclesEn19P(c,[620,330],[790,330],130,{zb:Math.min(1,(T-tCe0)/.5),zj:Math.min(1,(T-tCe0-.2)/.5)});
      et(c,T,finTitre+.08,'Inès',240,90,58,BLEU); et(c,T,tCe0,'deux grands cercles',700,60,52,ROSE);
      tab.maj(); return; }
    parcEn19P(c,T);
    inesEn19P(c,240,700,.92,{brasD:[[100,-300],[150,-250]]});
    animalEn19P(c,'canard',780,560,1.1,true); c.strokeStyle='#4dabf7'; c.lineWidth=4; c.beginPath(); c.ellipse(780,592,58,9,0,0,Math.PI); c.stroke(); animalEn19P(c,'poule',420,640,1.05); animalEn19P(c,'lapin',1040,650,1.05);
    if(T>=tFi0&&T<tCe0){ [['poisson',0],['poule',1],['canard',2]].forEach(([t,k])=>ficheEn19P(c,560+k*150,200,130,t,t,{z:zoom(T,tFi0+k*.15,.4)})); }
    et(c,T,finTitre+.08,'Inès',240,90,58,BLEU);
    if(T<tPa0) et(c,T,tVe0,'vétérinaire',700,60,56,VERT); else if(T<tFi0) et(c,T,tPa0,'dans un parc animalier',700,60,52,ORANGE); else if(T<tCe0) et(c,T,tFi0,"ses fiches d'animaux",700,60,52,BLEU); else et(c,T,tCe0,'deux grands cercles',700,60,52,ROSE);
    tab.maj(); }
  function fondQ(c){ c.fillStyle='#f8f9fa'; c.fillRect(-170,-40,1396,800); }
  /* les noms des cercles, hors des cercles, à droite : « nage » en haut, « a des plumes » en bas */
  function etiquettesQ(c,T){ et(c,T,0,'nage',450,34,34,BLEU); et(c,T,0,'a des plumes',300,652,32,JAUNE); }

  const qa=dit('04-question'), qb=dit('05-question');
  qa.jusque('Où'); const phrase1=[qa(`Où Inès range-t-elle le manchot${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb.jusque('Combien'); const phrase2=[qb(`Combien d'animaux ont des plumes${NBSP}?`)];
  qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const choixT=(q,m,clip,l)=>l.map(([s,w,k=1],i)=>[s,lettreT(clip,'ABC'[i])-q,m(w,k)-q]);
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:lettreT('04b-reponse','A')-r1,
      phrase:phrase1,pause:pause1,
      choix:choixT(q1,mq1,'04-question',[['au milieu','milieu'],['dans le bleu<br>seulement','seulement'],['dehors','dehors']]),
      tete:[[r1+.1,'Réponse '],[lettreT('04b-reponse','A'),'A !']],reponse:[ph('Oui aux deux questions :',eOu,mr1('aux'),mr1('deux'),mr1('questions')),ph('il va au milieu.',mr1('il',2),mr1('va'),mr1('au'),eMi)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:lettreT('05b-reponse','C')-r2,
      phrase:phrase2,pause:pause2,
      choix:choixT(q2,mq2,'05-question',[['trois','trois'],['deux','deux'],['quatre','quatre']]),
      tete:[[r2+.1,'Réponse '],[lettreT('05b-reponse','C'),'C !']],reponse:[ph('Le cercle jaune compte,',mr2('le'),mr2('cercle'),hJa,mr2('compte')),ph('le milieu aussi.',mr2('le',2),hMi,mr2('aussi'))],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,ph('Ce que tu as appris',ap+.05))];

  miniPaysageE(outils,bFo,'Ranger dans<br>deux cercles');
  return { clips,FIN,titre:'Les fiches de la vétérinaire',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dc,mi,de,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); document.body?.classList?.toggle('repEn19P',(T>=r1&&T<q2)||(T>=r2&&T<ap)); dessiner(T);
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
