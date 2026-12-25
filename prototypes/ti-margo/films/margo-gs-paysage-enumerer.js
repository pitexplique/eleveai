/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 67 : « Les fleurs de Léa » (micro gs_quantite_enumerer), 25/12/2026.
   Script validé par Frédéric le 25/12 : manim/SCRIPTS-ti-margo-16-sans-video.md § 02. Voix : manim/voix/margo-gs-enumerer-paysage.json.
   Tout le film en PLEIN ÉCRAN, dans la boutique de Léa, fleuriste (tablier vert, ciseaux rangés dans la poche, ruban), derrière son comptoir.
   Les fleurs sont FIXES (piquées dans la mousse, dans un vase, sur une couronne). Une petite étiquette jaune, nouée à la tige, se pose sur chaque
   fleur comptée (sans numéro : le nombre vit dans UNE bulle, au mot dit).
   01 : cinq tulipes dans la mousse, une étiquette à chaque « un », la bulle 1 → 5. 02 : sept roses en rond (une au ruban) ; une flèche tourne dans
   un seul sens, s'arrête en revenant au ruban. 03 : sauter une fleur (elle reste sans étiquette), en compter une deux fois (deux étiquettes), puis une seule fois chacune.
   Q1 : six marguerites en désordre dans le vase, Léa pose les étiquettes → C 6. Q2 : la couronne de huit fleurs, la bleue en haut → B 8.
   Ardoises A, B, C pendues à la poutre, le chiffre à son mot. Ceinture blanche. Compte à rebours 10 s.
   Fin : « C'est fini. À bientôt ! », l'écran s'assombrit. Suffixe des dessins locaux : EN.
   ============================================================ */
FILMS['enumerer']=function(outils){
  const NBSP=' ', PI=Math.PI;
  const DUR={'00-accroche':10.53,'01-marquer':23.085,'02-en-rond':12.59,'03-attention':11.25,'04-question':20.295,'04b-reponse':24.38,'05-question':19.925,'05b-reponse':16.04,'06-appris':15.58,'07-fin':3.14};
  /* les constantes lues par les décors : avant le kit */
  const YC=930;
  const K=kitGF(outils,DUR,{'00-accroche':1.2,'01-marquer':1.4,'02-en-rond':1.4,'03-attention':1.4,'04-question':10.4,'04b-reponse':1.8,'05-question':10.4,'05b-reponse':2.0,'06-appris':1.4});
  const {clips,FIN,m,question}=K, [acc,s1,s2,s3,q1,r1,q2,r2,ap,f]=K.t;
  const NOMS=['un','deux','trois','quatre','cinq','six'];
  const m0=m('00-accroche'), tLea0=m0('Léa'), tBouq0=m0('bouquets');
  /* « Un. Et encore un, ça fait deux… » : l'étiquette au mot « un », le chiffre au mot du nombre */
  const m1=m('01-marquer'), tMousse1=m1('mousse'), tEtiq1=m1('étiquette'), tUn1=[m1('un'),m1('un',2),m1('un',3),m1('un',4),m1('un',5)], tN1=[tUn1[0],m1('deux'),m1('trois'),m1('quatre'),m1('cinq')], tCinq1b=m1('cinq',2);
  const m2=m('02-en-rond'), tRond2=m2('rond'), tRuban2=m2('ruban'), tTourne2=m2('tourne'), tSens2=m2('sens'), tRuban2b=m2('ruban',2), tArrete2=m2("m'arrête"), tCelle2=m2('celle-là'), tComptee2=m2('comptée');
  const m3=m('03-attention'), tSaute3=m3('saute'), tOublie3=m3('oublie'), tCompte3=m3('compte'), tDeux3=m3('deux'), tTrop3=m3('trop'), tChaque3=m3('chaque'), tSeule3=m3('seule');
  const mq=m('04-question'), tVase=mq('vase'), tPose=mq('pose'), tComptee=mq('comptée'), cq1=[mq('sept'),mq('cinq'),mq('six')];
  const mr=m('04b-reponse'), tUnR=[mr('un'),mr('un',2),mr('un',3),mr('un',4),mr('un',5),mr('un',6)], tNR=[tUnR[0],mr('deux'),mr('trois'),mr('quatre'),mr('cinq'),mr('six')], tSixR=mr('six',2), tCinqR=mr('cinq',2), tOublieR=mr('oublie'), tSeptR=mr('sept'), tDeuxR=mr('deux',2);
  const mq2=m('05-question'), tCour=mq2('couronne'), tBleueQ=mq2('bleue'), tTourneQ=mq2('tourne'), cq2=[mq2('neuf'),mq2('huit'),mq2('sept')];
  const ms=m('05b-reponse'), tBleueS=ms('bleue'), tTourneS=ms('tourne'), tAvant=ms('avant'), tElle=ms('elle'), tHuit=ms('huit'), tRecompte=ms('recompte'), tFin2=ms('fin'), tSaute=ms('saute'), tSepS=ms('sept');
  const mA=m('06-appris'), tMarque=mA('marque'), tCompteA=mA('compté'), tRondA=mA('rond'), tReconn=mA('reconnais'), tTourneA=mA('tourne'), tSensA=mA('sens'), tChaqueA=mA('chaque',2), tFoisA=mA('fois');
  const finTitre=tLea0-.3, passe=(T,a,b)=>douxE(entreE(T,a,b)), mel=(a,b,u)=>a+(b-a)*u;

  /* ---------- les outils de dessin ---------- */
  const forme=(c,k,s,w,fn)=>{ c.beginPath(); fn(c); if(k){ c.fillStyle=k; c.fill(); } if(s){ c.strokeStyle=s; c.lineWidth=w; c.stroke(); } };
  const ell=(x,y,rx,ry=rx,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,2*PI), boite=(x,y,w,h,r=8)=>c=>c.roundRect(x,y,w,h,r);
  function lueurEN(c,x,y,rx,ry,l,coul=null){ if(l<=.01) return; c.save(); const g=c.createRadialGradient(0,0,0,0,0,1); const [a,b]=coul||['255,236,120','255,200,40']; g.addColorStop(0,`rgba(${a},${.95*Math.min(1,l)})`); g.addColorStop(.6,`rgba(${b},${.6*Math.min(1,l)})`); g.addColorStop(1,`rgba(${b},0)`); c.translate(x,y); c.scale(rx,ry); c.fillStyle=g; c.beginPath(); c.arc(0,0,1,0,7); c.fill(); c.restore(); }
  const ROUGE=['255,150,150','240,62,62'];
  /* un anneau d'or autour d'une fleur comptée */
  function anneauEN(c,x,y,r,u){ if(u<=.01) return; c.save(); c.globalAlpha*=Math.min(1,u); forme(c,null,'#e8590c',11,ell(x,y,r)); forme(c,null,'#ffd43b',5,ell(x,y,r)); c.restore(); }

  /* ---------- les fleurs : (x, y) = le cœur, r = le rayon de la fleur ---------- */
  const COUL={rouge:['#f03e3e','#8f1111'],jaune:['#ffd43b','#a86f00'],rose:['#ff8fc0','#a61e5a'],orange:['#ff922b','#a84300'],violet:['#9775fa','#4a2aa8'],blanc:['#ffffff','#868e96'],bleu:['#3b8ef0','#0b4a8f']};
  function tulipeEN(c,x,y,r,coul){ const [k,b]=COUL[coul]; c.save(); c.translate(x,y); c.lineJoin='round';
    forme(c,k,b,4,d=>{ d.moveTo(-r*.78,-r*.5); d.lineTo(-r*.42,-r*.12); d.lineTo(-r*.1,-r*.95); d.lineTo(r*.2,-r*.2); d.lineTo(r*.5,-r*.95); d.lineTo(r*.78,-r*.5); d.quadraticCurveTo(r*.85,r*.85,0,r*.9); d.quadraticCurveTo(-r*.85,r*.85,-r*.78,-r*.5); d.closePath(); });
    forme(c,'rgba(255,255,255,.3)',null,0,ell(-r*.36,-r*.05,r*.14,r*.38,.2)); c.restore(); }
  function roseEN(c,x,y,r,coul='rouge'){ const [k,b]=COUL[coul]; c.save(); c.translate(x,y);
    for(let i=0;i<6;i++){ const a=i*PI/3+.3; forme(c,k,b,3.5,ell(Math.cos(a)*r*.48,Math.sin(a)*r*.48,r*.55,r*.5,a)); }
    forme(c,k,b,3.5,ell(0,0,r*.55)); c.strokeStyle=b; c.lineWidth=3.5; c.lineCap='round'; c.beginPath(); for(let t=0;t<14;t+=.2){ const rr=r*.04*t; const px=Math.cos(t)*rr, py=Math.sin(t)*rr; t?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); c.restore(); }
  function margueriteEN(c,x,y,r,coul='blanc'){ const [k,b]=COUL[coul]; c.save(); c.translate(x,y);
    for(let i=0;i<12;i++){ const a=i*PI/6; c.save(); c.rotate(a); forme(c,k,b,3,ell(r*.56,0,r*.44,r*.17)); c.restore(); }
    forme(c,'#fcc419','#c98a00',3.5,ell(0,0,r*.34)); forme(c,'rgba(255,255,255,.4)',null,0,ell(-r*.1,-r*.1,r*.1,r*.07)); c.restore(); }
  /* une tige verte de (x0, y0) à (x1, y1), une feuille au milieu */
  function tigeEN(c,x0,y0,x1,y1,{feuille=1,ep=12}={}){ c.save(); c.lineCap='round'; c.strokeStyle='#1b6e2d'; c.lineWidth=ep; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke(); c.strokeStyle='#40c057'; c.lineWidth=ep*.55; c.stroke();
    if(feuille){ const u=.55, fx=mel(x0,x1,u), fy=mel(y0,y1,u), a=Math.atan2(y1-y0,x1-x0); c.translate(fx,fy); c.rotate(a+feuille*.9); forme(c,'#51cf66','#1b6e2d',3.5,ell(30,0,34,12)); } c.restore(); }
  /* la petite étiquette jaune, nouée à la tige par un fil : (x, y) = le nœud ; z = elle arrive ; rouge = une étiquette en trop */
  function etiquetteEN(c,x,y,z,{dx=0,rouge=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const k=1.32*Math.min(1.15,z); c.scale(k,k);
    c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.quadraticCurveTo(14+dx,4,22+dx,14); c.stroke();
    forme(c,rouge>.5?'#ffa8a8':'#ffe066',rouge>.5?'#c92a2a':'#a86f00',3.5,d=>{ d.moveTo(18+dx,14); d.lineTo(58+dx,10); d.lineTo(62+dx,40); d.lineTo(22+dx,44); d.closePath(); });
    forme(c,'#fff','#a86f00',2,ell(25+dx,20,4)); c.restore(); }

  /* ---------- Léa, fleuriste : pieds en (x, y) (cachés par le comptoir) ; mg, md = ses mains (unités locales, épaules à y -276) ---------- */
  const PEAU='#a8683a', PEAUB='#5a3214';
  function leaEN(c,x,y,s,T,{mg=[-70,-118],md=[70,-118],coucou=0,corps=true,bras=true,coude=null,tient=null}={}){ c.save(); c.translate(x,y); c.scale(s,s); c.lineJoin='round'; const h=1.6*Math.sin(T*2.2);
    if(corps){ /* le pull jaune, le tablier vert à bavette, une poche avec les ciseaux rangés (pointes en bas) */
      forme(c,'#ffd43b','#a86f00',5,d=>{ d.moveTo(-50,-292); d.lineTo(50,-292); d.lineTo(66,-100); d.lineTo(-66,-100); d.closePath(); });
      forme(c,'#2f9e44','#1b4d23',4,d=>{ d.moveTo(-36,-246); d.lineTo(36,-246); d.lineTo(60,-100); d.lineTo(-60,-100); d.closePath(); });
      c.strokeStyle='#1b4d23'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*32,-246); c.lineTo(g*24,-292); c.stroke(); }
      c.strokeStyle='#868e96'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(-8,-196); c.lineTo(-2,-160); c.moveTo(8,-196); c.lineTo(2,-160); c.stroke(); for(const g of [-1,1]) forme(c,null,'#e03131',4,ell(g*9,-204,7,6));
      forme(c,'#2b8a3e','#1b4d23',3,boite(-30,-180,60,40,6));
      forme(c,'#e64980',null,0,d=>{ d.moveTo(-22,-292); d.lineTo(0,-272); d.lineTo(22,-292); d.closePath(); }); }
    /* 25/12 relecture 67 n°2 : pour le coucou, l'épaule s'écarte et la main monte plus en dehors (bras à ≥ 40 px de l'oreille) */
    const ecart=coucou>0?Math.min(1,coucou*2):0;
    const brasEN=(g,[hx,hy])=>{ const sx=g*(44+(g>0?12*ecart:0)), sy=-276, L1=82, L2=78, dx=hx-sx, dy=hy-sy, D=Math.min(L1+L2-1,Math.hypot(dx,dy)), a0=Math.atan2(dy,dx), cA=Math.acos(Math.min(1,(L1*L1+D*D-L2*L2)/(2*L1*D)));
      hx=sx+dx*Math.min(1,D/Math.hypot(dx,dy)); hy=sy+dy*Math.min(1,D/Math.hypot(dx,dy));
      const Es=[a0+cA,a0-cA].map(e=>[sx+Math.cos(e)*L1,sy+Math.sin(e)*L1]);
      const E=typeof coude==='function'?coude(Es,g,[sx,sy],[hx,hy]):Es.sort((p,q)=>q[1]-p[1])[0];
      c.lineCap='round'; for(const [k,w] of [['#a86f00',32],['#ffd43b',24]]){ c.strokeStyle=k; c.lineWidth=w; c.beginPath(); c.moveTo(sx,sy); c.lineTo(E[0],E[1]); c.lineTo(hx,hy); c.stroke(); }
      c.lineCap='butt'; if(tient&&tient[g]) tient[g](c,hx,hy); forme(c,PEAU,PEAUB,3.5,ell(hx,hy,15,14)); forme(c,'rgba(255,255,255,.2)',null,0,ell(hx-4,hy-3,7,5)); };
    if(bras&&bras!=='d') brasEN(-1,mg); if(bras&&bras!=='g'){ const v=coucou>0?14*Math.sin(T*9)*coucou:0, W=[140,-320], k1=Math.min(1,coucou*2), k2=Math.max(0,coucou*2-1);
      brasEN(1,coucou>0?(coucou<.5?[mel(md[0],W[0],k1),mel(md[1],W[1],k1)]:[mel(W[0],170+v,k2),mel(W[1],-420,k2)]):md); }
    if(corps){ /* la tête : cheveux noirs bouclés relevés en chignon, une fleur rose dans les cheveux, grand sourire */
      c.save(); c.translate(0,h);
      forme(c,PEAU,PEAUB,3,boite(-12,-306,24,22,4)); for(const g of [-1,1]) forme(c,PEAU,PEAUB,3,ell(g*44,-334,8,11));
      forme(c,'#212529',null,0,ell(0,-398,30,24));   /* le chignon */
      forme(c,PEAU,PEAUB,3,ell(0,-336,42,44));
      forme(c,'#212529',null,0,d=>{ d.moveTo(-45,-330); d.quadraticCurveTo(-50,-388,0,-386); d.quadraticCurveTo(50,-388,45,-330); d.quadraticCurveTo(38,-358,16,-364); d.quadraticCurveTo(-18,-370,-38,-352); d.closePath(); });
      for(let k=0;k<7;k++){ const a=PI+.25+k*.45; forme(c,'#212529',null,0,ell(Math.cos(a)*42,-352+Math.sin(a)*34,10)); }
      c.save(); c.translate(-36,-376); for(let i=0;i<5;i++){ const a=i*2*PI/5; forme(c,'#ff8fc0','#a61e5a',1.5,ell(Math.cos(a)*7,Math.sin(a)*7,6)); } forme(c,'#ffd43b',null,0,ell(0,0,4)); c.restore();
      for(const g of [-1,1]){ forme(c,'#fff','#3d2414',2,ell(g*15,-334,8.5,9.5)); forme(c,'#2b1a10',null,0,ell(g*15+1,-333,5.5)); forme(c,'#fff',null,0,ell(g*15+3,-335.5,1.8)); c.strokeStyle='#2b1a10'; c.lineWidth=2.5; c.beginPath(); c.moveTo(g*8,-344); c.lineTo(g*24,-346); c.stroke(); }
      c.strokeStyle='#212529'; c.lineWidth=4; c.lineCap='round'; for(const g of [-1,1]){ c.beginPath(); c.moveTo(g*6,-352); c.quadraticCurveTo(g*15,-358,g*25,-352); c.stroke(); }
      forme(c,'#8a5230',null,0,ell(0,-320,5,4));
      forme(c,'#fff','#7a2e1e',3,d=>{ d.moveTo(-19,-306); d.quadraticCurveTo(0,-282,19,-306); d.quadraticCurveTo(0,-301,-19,-306); d.closePath(); });
      for(const g of [-1,1]) forme(c,'rgba(255,120,120,.35)',null,0,ell(g*27,-316,7,4));
      c.restore(); }
    c.restore(); }
  const coudeEN=(X,Y,s)=>(Es,g,S,H)=>{ const P=([u,v])=>[X+u*s,Y+v*s], V=P([0,-336]), rV=46*s+40;
    const note=E=>{ let n=g*E[0]<20?300:0; for(const [A,B] of [[S,E],[E,H]]) for(let k=0;k<=10;k++){ const [x,y]=P([mel(A[0],B[0],k/10),mel(A[1],B[1],k/10)]); if(Math.hypot(x-V[0],y-V[1])<rV) n+=1000; } return n-E[1]*.01; };
    return Es.slice().sort((p,q)=>note(p)-note(q))[0]; };
  /* un petit bouquet tenu par la main (les fleurs en bas, loin du visage) ; un rouleau de ruban */
  const bouquetEN=l=>(c,hx,hy)=>{ c.save(); c.translate(hx,hy); if(l>.01) lueurEN(c,-20,-70,70,70,l);
    for(const [a,co] of [[-.5,'rose'],[0,'rouge'],[.5,'jaune']]){ const ex=Math.sin(a)*52, ey=-56-Math.cos(a)*30; tigeEN(c,0,0,ex,ey,{feuille:0,ep:7}); tulipeEN(c,ex,ey-14,26,co); }
    forme(c,'#e64980','#a61e5a',2.5,d=>{ d.moveTo(-14,-6); d.lineTo(14,-6); d.lineTo(10,14); d.lineTo(-10,14); d.closePath(); }); c.restore(); };
  const rubanEN=(c,hx,hy)=>{ c.save(); c.translate(hx,hy+26); forme(c,'#e64980','#a61e5a',3.5,ell(0,0,26)); forme(c,'#fff','#a61e5a',2.5,ell(0,0,9)); c.restore(); };

  /* ---------- la boutique : un mur rose pâle, des étagères de plantes vertes (sans fleurs : rien à compter au fond), une fenêtre ; le comptoir ---------- */
  const MUR=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,YC); g.addColorStop(0,'#fff0f6'); g.addColorStop(1,'#fcc2d7'); c.fillStyle=g; c.fillRect(0,0,1920,YC);
    c.strokeStyle='rgba(166,30,90,.12)'; c.lineWidth=3; for(let x=60;x<1920;x+=120){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,YC); c.stroke(); }
    forme(c,'#d0ebff','#adb5bd',8,boite(1380,140,420,300,10)); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(1590,140); c.lineTo(1590,440); c.moveTo(1380,290); c.lineTo(1800,290); c.stroke();
    for(const [x0,x1,y] of [[1360,1820,560]]){ forme(c,'#c8924f','#6b4420',4,boite(x0,y,x1-x0,18,4)); for(let x=x0+60;x<x1;x+=140){ forme(c,'#e8590c','#a84300',3,d=>{ d.moveTo(x-34,y); d.lineTo(x+34,y); d.lineTo(x+26,y-56); d.lineTo(x-26,y-56); d.closePath(); }); for(const a of [-.5,0,.5]) forme(c,'#40c057','#1b6e2d',3,ell(x+Math.sin(a)*24,y-90+Math.abs(a)*20,14,34,a)); } } },true);
  const MURA=decorGF(c=>{ let g=c.createLinearGradient(0,0,0,YC); g.addColorStop(0,'#fff0f6'); g.addColorStop(1,'#fcc2d7'); c.fillStyle=g; c.fillRect(0,0,1920,YC);
    c.strokeStyle='rgba(166,30,90,.12)'; c.lineWidth=3; for(let x=60;x<1920;x+=120){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,YC); c.stroke(); }
    forme(c,'#d0ebff','#adb5bd',8,boite(1380,140,420,300,10)); c.strokeStyle='#adb5bd'; c.lineWidth=6; c.beginPath(); c.moveTo(1590,140); c.lineTo(1590,440); c.moveTo(1380,290); c.lineTo(1800,290); c.stroke();
  },true);   /* le mur SANS l'étagère (« Ce que tu as appris » : Ti Margo devant) */
  const COMPTOIR=decorGF(c=>{ forme(c,'#c8924f','#6b4420',5,boite(-10,YC,1940,30,6)); const g=c.createLinearGradient(0,YC+30,0,1080); g.addColorStop(0,'#a0673a'); g.addColorStop(1,'#7a4a24'); c.fillStyle=g; c.fillRect(0,YC+30,1920,1080-YC-30);
    c.fillStyle='#5c3317'; c.fillRect(0,YC+30,1920,8); c.strokeStyle='rgba(60,30,10,.35)'; c.lineWidth=4; for(let x=0;x<1920;x+=160){ c.beginPath(); c.moveTo(x,YC+38); c.lineTo(x,1080); c.stroke(); } },true);
  function poutre(c){ forme(c,'#8b5a2b','#5c3317',5,boite(-20,22,1960,30,8)); }

  /* ---------- les ardoises pendues à la poutre ---------- */
  const ARD={w:250,h:170};
  function ardoiseEN(c,x,y,n,{z=1,l=0,pale=0,haut=46}={}){ if(z<=0) return; const {w,h}=ARD;
    c.save(); c.strokeStyle='#5c3317'; c.lineWidth=4; for(const g of [-1,1]){ c.beginPath(); c.moveTo(x+g*w*.32,haut); c.lineTo(x+g*w*.32,y-h/2+8); c.stroke(); }
    c.translate(x,y); const k=Math.min(1.2,z)*(1+.05*l); c.scale(k,k);
    if(l>.01){ c.save(); c.globalAlpha*=Math.min(1,l); c.shadowColor='#ffb700'; c.shadowBlur=28; c.strokeStyle='#ffd43b'; c.lineWidth=14; c.beginPath(); c.roundRect(-w/2-4,-h/2-4,w+8,h+8,16); c.stroke(); c.restore(); }
    forme(c,'#a0673a','#5c3317',5,boite(-w/2,-h/2,w,h,14)); forme(c,'#2f3e46','#1d262b',3,boite(-w/2+16,-h/2+16,w-32,h-32,8));
    for(const g of [-1,1]) forme(c,'#e9ecef','#5c3317',2,ell(g*w*.32,-h/2+8,5));
    if(n!==''&&n!=null){ c.fillStyle='#fff'; c.font='900 118px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),0,6); }
    if(pale>.01){ c.fillStyle=`rgba(236,238,240,${.62*Math.min(1,pale)})`; c.beginPath(); c.roundRect(-w/2-3,-h/2-3,w+6,h+6,15); c.fill(); }
    c.restore(); }
  const ardoiseSvgEN=n=>`<svg width="330" height="222" viewBox="0 0 330 222" style="display:block"><rect x="40" y="16" width="250" height="190" rx="14" fill="#a0673a" stroke="#5c3317" stroke-width="5"/><rect x="56" y="32" width="218" height="158" rx="8" fill="#2f3e46" stroke="#1d262b" stroke-width="3"/><text x="165" y="117" text-anchor="middle" dominant-baseline="middle" font-family="Segoe UI" font-weight="900" font-size="122" fill="#fff">${n}</text></svg>`;
  const XS=[200,520,840], YS=175, ANCRES=XS.map(x=>({type:'rectangle',x,y:YS,t:ARD.w,r:ARD.w/ARD.h})), O={dirs:[PI/2,PI/2,PI/2]};
  function ardoises(c,T,qi,nb,cq,enR){ const [,,L,tOk,bonne]=K.Qs[qi];
    XS.forEach((x,k)=>{ const ok=enR&&k===bonne?lumGF(T,tOk-.05,1e9,.3):0, pale=enR&&k!==bonne?passe(T,tOk,tOk+.3):0; ardoiseEN(c,x,YS,T>=cq[k]?nb[k]:'',{z:T<L[k]?0:zoom(T,L[k],.3),l:ok,pale}); });
    K.pastilles(c,T,qi,ANCRES,O); }

  /* ---------- la mousse et ses tulipes : xs = les tiges, chacune piquée dans le bloc vert ---------- */
  const MOUSSE_H=110;
  function mousseEN(c,x0,x1){ forme(c,'rgba(60,30,10,.22)',null,0,ell((x0+x1)/2,YC+4,(x1-x0)*.52,12)); forme(c,'#2f9e44','#1b4d23',5,boite(x0,YC-MOUSSE_H,x1-x0,MOUSSE_H+4,12));
    c.fillStyle='rgba(27,77,35,.35)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc(x0+20+(k*71)%(x1-x0-40),YC-MOUSSE_H+18+(k*37)%(MOUSSE_H-30),5,0,7); c.fill(); } }
  /* les tulipes de la mousse : têtes en (x, yT) ; l = halos, cpt = anneaux ; et = étiquettes (z), et2 = deuxièmes étiquettes, oubli = la fleur sautée rougit */
  function tulipesEN(c,xs,yT,r,cols,{l=[],cpt=[],et=[],et2=[],rouge=[]}={}){ const yM=YC-MOUSSE_H+8;
    xs.forEach((x,i)=>{ lueurEN(c,x,yT,r*1.45,r*1.45,l[i]||0); lueurEN(c,x,yT,r*1.45,r*1.45,rouge[i]||0,ROUGE); });
    xs.forEach((x,i)=>{ tigeEN(c,x,yM,x,yT+r*.6,{feuille:i%2?1:-1}); anneauEN(c,x,yT,r*1.12,cpt[i]||0); tulipeEN(c,x,yT,r,cols[i]); });
    xs.forEach((x,i)=>{ const yE=yT+r*1.25; etiquetteEN(c,x+4,yE,et[i]||0); etiquetteEN(c,x+4,yE+58,et2[i]||0,{rouge:1}); }); }

  /* ---------- 00 et la fin : Ti Margo à gauche ; Léa derrière son comptoir, un bouquet à la main ; deux vases ---------- */
  const AA={x:1460,y:1100,s:1.85};
  function vaseEN(c,x,coul,yb=YC){ forme(c,'rgba(60,30,10,.2)',null,0,ell(x,yb+4,80,10)); forme(c,coul,'#495057',4,d=>{ d.moveTo(x-60,yb); d.quadraticCurveTo(x-86,yb-90,x-44,yb-150); d.lineTo(x+44,yb-150); d.quadraticCurveTo(x+86,yb-90,x+60,yb); d.closePath(); }); forme(c,'rgba(255,255,255,.3)',null,0,ell(x-36,yb-90,10,34,.1)); }
  function accroche(c,T,fin=false){ MUR(c);
    const lb=fin?0:lumGF(T,tBouq0-.1,tBouq0+1.2), coucou=fin?0:lumGF(T,tLea0-.15,tLea0+1.5,.4,.4);
    leaEN(c,AA.x,AA.y,AA.s,T,{mg:[-140,-178],md:[78,-150],coucou,coude:coudeEN(AA.x,AA.y,AA.s),tient:{'-1':bouquetEN(lb)}});
    COMPTOIR(c);
    /* un vase de roses et un vase de tulipes sur le comptoir */
    for(const [x,co,fl] of [[760,'#74c0fc','rose'],[1080,'#ffd8a8','tulipe']]){ const tetes=[[-70,-290],[0,-330],[70,-290]];
      tetes.forEach(([dx,dy])=>tigeEN(c,x,YC-140,x+dx,YC+dy+30,{feuille:0,ep:9})); vaseEN(c,x,co);
      tetes.forEach(([dx,dy],k)=>fl==='rose'?roseEN(c,x+dx,YC+dy,40,['rouge','rose','rouge'][k]):tulipeEN(c,x+dx,YC+dy,40,['jaune','orange','violet'][k])); } }

  /* ---------- 01 : cinq tulipes dans la mousse ; une étiquette à chaque « un » ; la bulle 1 → 5 ---------- */
  const AL={x:1590,y:1100,s:1.85}, X5=[300,520,740,960,1180], YT5=520, R5=74, COL5=['rouge','jaune','rose','orange','violet'];
  function scene1(c,T){ MUR(c); leaEN(c,AL.x,AL.y,AL.s,T,{coude:coudeEN(AL.x,AL.y,AL.s),tient:{'1':rubanEN},mg:[-74,-130],md:[74,-130]}); COMPTOIR(c); mousseEN(c,170,1310);
    const lm=lumGF(T,tMousse1-.1,tMousse1+1), tous=lumGF(T,tCinq1b-.1,tCinq1b+1.3);
    tulipesEN(c,X5,YT5,R5,COL5,{l:tUn1.map(t=>Math.max(lm,tous,lumGF(T,t-.08,t+.8))),cpt:tUn1.map(t=>passe(T,t-.08,t+.12)),et:tUn1.map(t=>T<t?0:zoom(T,t,.3))});
    /* « une petite étiquette » : la première se montre, posée à côté de la mousse */
    /* 25/12 relecture 67 n°2 : posée À PLAT sur le comptoir, à gauche de la mousse (elle ne flotte plus, ne touche plus la mousse) */
    /* 25/12 relecture 67 n°4 : plus d'étiquette seule dans le coin ; chaque étiquette apparaît directement sur sa tulipe, au mot « un » */
    let n=0; tN1.forEach((t,k)=>{ if(T>=t) n=k+1; }); if(n) bulleNbGS(c,740,250,n,{r:62,z:zoom(T,tN1[n-1],.3),lueur:tous}); }

  /* ---------- 02 : sept roses en rond sur un chevalet ; une flèche tourne dans un seul sens et s'arrête au ruban ---------- */
  const RG={x:760,y:560,R:250,r:66,n:7}, COL7=['rouge','rose','jaune','orange','violet','rose','jaune'];
  const angleEN=(k,n)=>-PI/2+k*2*PI/n;
  /* la flèche : un arc à l'intérieur du rond, de a0 à a1 (sens des aiguilles d'une montre), tête au bout */
  function flecheRondEN(c,x,y,R,a0,a1,{al=1,coul='#e8590c'}={}){ if(a1-a0<.05||al<=0) return; c.save(); c.globalAlpha*=Math.min(1,al); c.lineCap='round';
    c.strokeStyle='#fff'; c.lineWidth=24; c.beginPath(); c.arc(x,y,R,a0,a1-.12); c.stroke(); c.strokeStyle=coul; c.lineWidth=14; c.beginPath(); c.arc(x,y,R,a0,a1-.12); c.stroke();
    const hx=x+Math.cos(a1)*R, hy=y+Math.sin(a1)*R, t=a1+PI/2; c.translate(hx,hy); c.rotate(t); forme(c,coul,'#fff',4,d=>{ d.moveTo(16,0); d.lineTo(-22,-24); d.lineTo(-22,24); d.closePath(); }); c.restore(); }
  function chevaletEN(c,x,yHaut){ c.lineCap='round'; for(const [x0,x1] of [[x-60,x-200],[x+60,x+200]]){ c.strokeStyle='#5c3317'; c.lineWidth=22; c.beginPath(); c.moveTo(x0,yHaut); c.lineTo(x1,YC); c.stroke(); c.strokeStyle='#a0673a'; c.lineWidth=14; c.stroke(); } }
  function rondRoses(c,G,cols,{l=[],cpt=[],ruban=true,lr=[]}={}){ forme(c,'#8ce99a','#2b8a3e',5,ell(G.x,G.y,G.R+24)); forme(c,MURC,'#2b8a3e',5,ell(G.x,G.y,G.R-24));
    for(let k=0;k<G.n;k++){ const a=angleEN(k,G.n), x=G.x+Math.cos(a)*G.R, y=G.y+Math.sin(a)*G.R; lueurEN(c,x,y,G.r*1.4,G.r*1.4,l[k]||0); lueurEN(c,x,y,G.r*1.4,G.r*1.4,lr[k]||0,ROUGE); }
    for(let k=0;k<G.n;k++){ const a=angleEN(k,G.n), x=G.x+Math.cos(a)*G.R, y=G.y+Math.sin(a)*G.R; anneauEN(c,x,y,G.r*1.08,cpt[k]||0); roseEN(c,x,y,G.r,cols[k]); }
    if(ruban){ const x=G.x, y=G.y-G.R+G.r*.95; for(const g of [-1,1]) forme(c,'#3b8ef0','#0b4a8f',3,d=>{ d.moveTo(x,y); d.lineTo(x+g*40,y-14); d.lineTo(x+g*40,y+18); d.closePath(); }); forme(c,'#3b8ef0','#0b4a8f',3,ell(x,y,9)); for(const g of [-1,1]) forme(c,'#3b8ef0','#0b4a8f',3,d=>{ d.moveTo(x,y); d.lineTo(x+g*20,y+42); d.lineTo(x+g*8,y+42); d.closePath(); }); } }
  const MURC='#fde3ee';
  function scene2(c,T){ MUR(c); leaEN(c,AL.x,AL.y,AL.s,T,{coude:coudeEN(AL.x,AL.y,AL.s),mg:[-74,-130],md:[74,-130]}); COMPTOIR(c); chevaletEN(c,RG.x,RG.y+RG.R-20);
    const a0=angleEN(0,7)+.32, uT=passe(T,tTourne2,tSens2+.9), uR=passe(T,tRuban2b-.4,tRuban2b+.1), a1=mel(a0,a0+2*PI*6/7-.1,uT)+(2*PI/7-.5)*uR;
    const lr=Math.max(lumGF(T,tRuban2-.1,tRuban2+1.1),lumGF(T,tArrete2-.1,1e9)*(1-passe(T,tComptee2+.8,tComptee2+1.2))), l=[lr];
    for(let k=1;k<7;k++){ const ak=angleEN(k,7); const tk=T>=tTourne2&&a1>=ak+2*PI*(ak<a0?1:0)-.05; l[k]=tk?.75*(1-passe(T,tRuban2b,tRuban2b+.5)):0; }
    rondRoses(c,RG,COL7,{l,cpt:[passe(T,tCelle2-.08,tCelle2+.15)]});
    if(T>=tTourne2-.05) flecheRondEN(c,RG.x,RG.y,RG.R-120,a0,a1,{al:1-passe(T,tComptee2+.9,tComptee2+1.3)}); }

  /* ---------- 03 : sauter une fleur, en compter une deux fois, puis chacune une seule fois ---------- */
  const X3=[330,560,790,1020], YT3=540;
  function scene3(c,T){ MUR(c); leaEN(c,AL.x,AL.y,AL.s,T,{coude:coudeEN(AL.x,AL.y,AL.s),mg:[-74,-130],md:[74,-130]}); COMPTOIR(c); mousseEN(c,200,1150);
    const p1=T<tCompte3-.4, p2=T>=tCompte3-.4&&T<tChaque3-.2, p3=T>=tChaque3-.2, ez=t=>T<t?0:zoom(T,t,.3);
    let et=[0,0,0,0], et2=[0,0,0,0], rouge=[0,0,0,0], l=[0,0,0,0];
    if(p1){ et=[ez(tSaute3-.3),0,ez(tSaute3+.35),ez(tSaute3+.85)]; rouge[1]=lumGF(T,tOublie3-.15,tCompte3-.5); }
    if(p2){ et=[ez(tCompte3-.3),ez(tCompte3+.05),0,0]; et2[1]=ez(tDeux3); rouge[1]=lumGF(T,tDeux3-.1,tChaque3-.4); }
    if(p3){ et=X3.map((_,i)=>ez(tChaque3+i*.3)); l=X3.map((_,i)=>lumGF(T,tChaque3+i*.3-.08,1e9)*(1-passe(T,s3+DUR['03-attention']+.2,s3+DUR['03-attention']+.8))); }
    tulipesEN(c,X3,YT3,R5,['rouge','jaune','rose','orange'],{l,et,et2,rouge,cpt:p3?X3.map((_,i)=>passe(T,tChaque3+i*.3-.08,tChaque3+i*.3+.12)):[]});
    /* la flèche qui saute la deuxième tulipe (de la première à la troisième, par-dessus) */
    if(p1){ const u=passe(T,tSaute3-.1,tSaute3+.35), al=1-passe(T,tCompte3-.8,tCompte3-.4); if(u>0){ c.save(); c.globalAlpha*=al; c.lineCap='round'; const xa=X3[0], xb=X3[2], y0=YT3-R5-30, xe=mel(xa,xb,u), ye=y0-Math.sin(u*PI)*150;
      c.strokeStyle='#e8590c'; c.lineWidth=12; c.setLineDash([22,16]); c.beginPath(); for(let k=0;k<=20;k++){ const v=u*k/20, x=mel(xa,xb,v), y=y0-Math.sin(v*PI)*150; k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); c.setLineDash([]);
      const da=Math.atan2(-Math.cos(u*PI)*150*PI,(xb-xa)); c.translate(xe,ye); c.rotate(da+PI*0); forme(c,'#e8590c','#fff',3,d=>{ d.moveTo(18,0); d.lineTo(-16,-18); d.lineTo(-16,18); d.closePath(); }); c.restore(); } }
    /* « deux fois » : la bulle rouge 2, à côté des deux étiquettes */
    if(p2&&T>=tDeux3) bulleNbGS(c,X3[1],YT3-R5-62,2,{r:40,z:zoom(T,tDeux3,.3),coul:'#e03131'}); }

  /* ---------- Q1 : six marguerites en désordre dans le vase ; Léa pose les étiquettes ---------- */
  const AQ={x:1130,y:1100,s:1.8}, VA={x:600,yb:YC,w:270,h:130}, M6=[[330,700],[430,515],[610,470],[620,690],[800,545],[830,735]], RM=64;
  /* l'ordre où on compte : de gauche à droite (c'est celui de M6) */
  function vaseQ(c){ const {x,yb,w,h}=VA; forme(c,'rgba(60,30,10,.2)',null,0,ell(x,yb+4,w*.56,12)); forme(c,'#4dabf7','#1864ab',5,d=>{ d.moveTo(x-w*.38,yb); d.quadraticCurveTo(x-w*.62,yb-h*.5,x-w*.5,yb-h); d.lineTo(x+w*.5,yb-h); d.quadraticCurveTo(x+w*.62,yb-h*.5,x+w*.38,yb); d.closePath(); });
    forme(c,'#74c0fc','#1864ab',4,ell(x,yb-h,w*.5,16)); forme(c,'rgba(255,255,255,.35)',null,0,ell(x-w*.32,yb-h*.5,12,34,.15)); }
  function question1(c,T,enR){ MUR(c); poutre(c); leaEN(c,AQ.x,AQ.y,AQ.s,T,{coude:coudeEN(AQ.x,AQ.y,AQ.s),tient:{'1':rubanEN},mg:[-74,-130],md:[74,-130]}); COMPTOIR(c);
    const bouche=[VA.x,VA.yb-VA.h-6], tous=enR?lumGF(T,tSixR-.1,tSixR+1.3):lumGF(T,tVase-.1,tVase+1);
    M6.forEach(([x,y],i)=>{ lueurEN(c,x,y,RM*1.45,RM*1.45,Math.max(tous,enR?lumGF(T,tUnR[i]-.08,tUnR[i]+.8):0)); });
    /* « cinq, quand on en oublie une » : la quatrième rougit ; « sept, quand on en compte une deux fois » : la deuxième rougit */
    if(enR){ lueurEN(c,M6[3][0],M6[3][1],RM*1.45,RM*1.45,lumGF(T,tOublieR-.1,tOublieR+1.1),ROUGE); lueurEN(c,M6[1][0],M6[1][1],RM*1.45,RM*1.45,lumGF(T,tDeuxR-.1,tDeuxR+1.1),ROUGE); }
    M6.forEach(([x,y],i)=>tigeEN(c,mel(bouche[0]-60,bouche[0]+60,i/5),bouche[1],x,y+RM*.5,{feuille:i%2?1:-1,ep:11}));
    vaseQ(c);
    M6.forEach(([x,y],i)=>{ anneauEN(c,x,y,RM*1.1,enR?passe(T,tUnR[i]-.08,tUnR[i]+.12):0); margueriteEN(c,x,y,RM); });
    /* les étiquettes : Léa les pose pendant « pose une étiquette sur chaque fleur comptée » ; elles restent */
    const tE=i=>tPose+.1+i*.34; M6.forEach(([x,y],i)=>{ const t=enR?-1:tE(i); etiquetteEN(c,x+RM*.45,y+RM*.55,T<t?0:enR?1:zoom(T,t,.3)); });
    if(enR){ let n=0; tNR.forEach((t,k)=>{ if(T>=t) n=k+1; }); if(n) bulleNbGS(c,140,520,n,{r:58,z:zoom(T,tNR[n-1],.3),lueur:tous}); }
    ardoises(c,T,0,[7,5,6],cq1,enR); }

  /* ---------- Q2 : la couronne de huit fleurs, pendue au mur ; la bleue en haut ---------- */
  const CO={x:620,y:668,R:196,r:56,n:8}, COL8=['bleu','rouge','jaune','rose','orange','violet','rouge','jaune'];
  function couronneEN(c,{l=[],cpt=[],lr=[]}={}){ const G=CO; c.strokeStyle='#5c3317'; c.lineWidth=5; c.beginPath(); c.moveTo(G.x-28,G.y-G.R-G.r+6); c.lineTo(G.x,G.y-G.R-G.r-26); c.lineTo(G.x+28,G.y-G.R-G.r+6); c.stroke(); forme(c,'#adb5bd','#495057',3,ell(G.x,G.y-G.R-G.r-28,7));
    forme(c,'#69db7c','#2b8a3e',5,ell(G.x,G.y,G.R+22)); forme(c,MURC,'#2b8a3e',5,ell(G.x,G.y,G.R-22));
    for(let k=0;k<G.n;k++){ const a=angleEN(k,G.n)+PI/G.n; forme(c,'#40c057','#1b6e2d',3,ell(G.x+Math.cos(a)*G.R,G.y+Math.sin(a)*G.R,16,28,a)); }
    for(let k=0;k<G.n;k++){ const a=angleEN(k,G.n), x=G.x+Math.cos(a)*G.R, y=G.y+Math.sin(a)*G.R; lueurEN(c,x,y,G.r*1.45,G.r*1.45,l[k]||0); lueurEN(c,x,y,G.r*1.45,G.r*1.45,lr[k]||0,ROUGE); }
    for(let k=0;k<G.n;k++){ const a=angleEN(k,G.n), x=G.x+Math.cos(a)*G.R, y=G.y+Math.sin(a)*G.R; anneauEN(c,x,y,G.r*1.1,cpt[k]||0); margueriteEN(c,x,y,G.r,COL8[k]); } }
  function question2(c,T,enR){ MUR(c); poutre(c); leaEN(c,AQ.x,AQ.y,AQ.s,T,{coude:coudeEN(AQ.x,AQ.y,AQ.s),mg:[-74,-130],md:[74,-130]}); COMPTOIR(c);
    const a0=angleEN(0,8)+.3, Ri=CO.R-104;
    let l=[], cpt=[], lr=[], a1=a0, al=0;
    if(!enR){ l[0]=lumGF(T,tBleueQ-.1,tBleueQ+1.3); const u=passe(T,tTourneQ-.05,tTourneQ+.6); a1=a0+1.3*u; al=1-passe(T,tTourneQ+1.1,tTourneQ+1.5); }
    else { l[0]=lumGF(T,tBleueS-.1,tBleueS+1.4); cpt[0]=passe(T,tBleueS-.08,tBleueS+.12); const u=passe(T,tTourneS,tElle+.1); a1=mel(a0,a0+2*PI*7/8-.05,u); al=1;
      for(let k=1;k<8;k++){ const ak=angleEN(k,8); if(T>=tTourneS&&a1>=ak-.05){ cpt[k]=1; l[k]=Math.max(l[k]||0,.0); } }
      const tous=lumGF(T,tHuit-.1,tHuit+1.3); for(let k=0;k<8;k++) l[k]=Math.max(l[k]||0,tous);
      lr[0]=lumGF(T,tRecompte-.1,tFin2+.6); lr[3]=lumGF(T,tSaute-.1,tSaute+1.1); al=1-passe(T,tHuit+1.2,tHuit+1.6); }
    couronneEN(c,{l,cpt,lr});
    if(al>0) flecheRondEN(c,CO.x,CO.y,Ri,a0,a1,{al});
    if(enR&&T>=tHuit) bulleNbGS(c,CO.x,CO.y,8,{r:58,z:zoom(T,tHuit,.3),lueur:lumGF(T,tHuit-.1,tHuit+1.3)});
    ardoises(c,T,1,[9,8,7],cq2,enR); }

  /* ---------- 06 : quatre tulipes étiquetées ; un rond de six roses (ruban) et la flèche ; Ti Margo, pouce levé, à droite ---------- */
  const TM5={x:1610,sol:1040,ech:165,ry:-.08}, X4=[170,330,490,650], RA={x:1030,y:590,R:200,r:54,n:6};
  function appris(c,T){ MURA(c); COMPTOIR(c); mousseEN(c,80,740);
    const tous=lumGF(T,tChaqueA-.1,tFoisA+1), lt=lumGF(T,tMarque-.1,tCompteA+1);
    tulipesEN(c,X4,560,58,['rouge','jaune','rose','orange'],{l:X4.map(()=>Math.max(tous,lt)),et:X4.map((_,i)=>T<tMarque+i*.3?0:zoom(T,tMarque+i*.3,.3))});
    chevaletEN(c,RA.x,RA.y+RA.R-20);
    const a0=angleEN(0,6)+.32, u=passe(T,tTourneA,tSensA+.4), a1=mel(a0,a0+2*PI*5/6+.2,u);
    rondRoses(c,RA,['rouge','rose','jaune','orange','violet','rose'],{l:[Math.max(tous,lumGF(T,tReconn-.1,tReconn+1.2)),tous,tous,tous,tous,tous]});
    if(T>=tTourneA-.05) flecheRondEN(c,RA.x,RA.y,RA.R-104,a0,a1); }

  /* ---------- Ti Margo ---------- */
  const TM={salle:{x:260,sol:1066,ech:172,ry:.2},cache:{x:-1500,sol:1000,ech:184,ry:0}};
  const plein=T=>{ if(T>=f) return TM.salle; if(T>=ap) return TM5; if(T<s1) return TM.salle; return TM.cache; };
  function dessiner(T){ const c=K.fond;
    if(T>=f) accroche(c,T,true); else if(T>=ap) appris(c,T); else if(T>=r2) question2(c,T,true); else if(T>=q2) question2(c,T,false); else if(T>=r1) question1(c,T,true); else if(T>=q1) question1(c,T,false);
    else if(T>=s3) scene3(c,T); else if(T>=s2) scene2(c,T); else if(T>=s1) scene1(c,T); else accroche(c,T); }
  const qs=[[q1,r1,K.fin('04b-reponse')+.8],[q2,r2,K.fin('05b-reponse')+.8]];
  function jouer(P,T,cam){ const g=gestes(P,T), pl=plein(T), i=qs.findIndex(([a,,b])=>T>=a&&T<b), Q=qs[i]; K.plein(true); K.nuit(T);
    for(const [a,b,L] of K.Qs) if(T>=a&&T<b+1) L.forEach((t,j)=>{ document.getElementById('c'+'ABC'[j]).style.display=T>=t?'':'none'; });
    camPleinGF(cam,pl); dessiner(T);
    if(T>=f) g.salut(T-f,K.FIN-f+1); else if(T>=ap) g.fier(); else if(T<acc+1.4) g.salut(T-acc,1.4);
    else if(Q) T<Q[1]?g.reflechit():g.fier(); else g.ouvre();
    if(window.MINI){ K.plein(false); K.tab.g.visible=false; scene.y=0; scene.z=0; scene.taille=.9; scene.cacherOmbre=false; P.jaw=.62; g.fier(); scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; } }

  /* ---------- la carte : les mêmes ardoises ---------- */
  const questions=[question({qc:'04-question',rc:'04b-reponse',bonne:2,finR:qs[0][2],choix:[7,5,6].map((n,i)=>[ardoiseSvgEN(n),cq1[i]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:1,finR:qs[1][2],choix:[9,8,7].map((n,i)=>[ardoiseSvgEN(n),cq2[i]])})];
  /* la miniature : les cinq tulipes dans la mousse, et un « ? » (aucune réponse des questions) */
  const cv=document.createElement('canvas'); cv.width=1000; cv.height=560; { const c=cv.getContext('2d'); c.beginPath(); c.roundRect(0,0,1000,560,36); c.clip(); c.save(); c.translate(-20,-200); c.scale(.7,.7); MUR(c); COMPTOIR(c); mousseEN(c,170,1310);
    tulipesEN(c,X5,YT5,R5,COL5,{et:[1,1,0,0,0]}); c.restore(); demandeCT(c,70,70,52,1); }
  miniPaysageGS(outils,s1+.5,`Sans en oublier${NBSP}!<div style="margin-top:22px;line-height:0"><svg width="1000" height="560" viewBox="0 0 1000 560"><image href="${cv.toDataURL('image/png')}" width="1000" height="560"/></svg></div>`);
  return { clips,FIN,titre:'Les fleurs de Léa',ceinture:0,finTitre,groupes:[],finClip:K.dernier,cuts:[s1,s2,s3,q1,r1,q2,r2,ap,f],question:questions[0],questions,jouer };
};
