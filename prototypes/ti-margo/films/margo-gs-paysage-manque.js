/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 27 : « Les casques de la pompière » (notion « Ajouter et enlever »,
   micro gs_pb_manque), 20/12/2026. Voix (validées le 16/12) : manim/voix/margo-gs-manque-paysage.json.
   Carla est pompière. Combien en manque-t-il ? Je pars de ce que j'ai, et je lève un doigt à chaque fois jusqu'au nombre qu'il faut.
   Q1 : six pompiers, quatre vestes ? A 2, B 4, C 3 → A (pendant la question, les vestes restent sur la table).
   Q2 : sept places dans le camion, trois tuyaux rangés ? A 3, B 5, C 4 → C.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : caméra proche, dessins à gauche de la carte (x < 730).
   ============================================================ */
FILMS['manque']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':14.71,'01-chacun':15.28,'02-tete':15.7,'03-question':20.32,'03b-reponse':20.435,'04-question':21.58,'04b-reponse':25.08,'05-appris':9.885,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-chacun':1.2,'02-tete':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tCarla=m0('carla',2), tFeux=m0('feux'), tGens=m0('gens'), tMat=m0('matériel'), tManq0=m0('manquer');
  const m1=m('01-chacun'), t5a=m1('cinq'), C1=[m1('casque',2),m1('casque',3),m1('casque',4)], tOh=m1('oh'), tDeux1=m1('deux'), tManq1=m1('manque');
  const m2=m('02-tete'), tDoigts2=m2('doigts'), t5c=m2('cinq'), t3a=m2('trois'), t3b=m2('trois',2), D2=[m2('quatre'),m2('cinq',2)], tLeve2=m2('levé'), tManq2=m2('manque');
  const mq1=m('03-question'), t6q=mq1('six'), tVeste=mq1('veste'), tCarlaQ=mq1('carla'), t4q=mq1('quatre'), tComb1=mq1('combien'), tMontre=mq1('montre-le');
  const mr1=m('03b-reponse'), tQ4=mr1('quatre'), tQ4b=mr1('quatre',2), E1=[mr1('cinq'),mr1('six')], tManqR=mr1('manque'), tF4=mr1('quatre',3), tF3=mr1('trois');
  const mq2=m('04-question'), tCam=mq2('camion'), t7q=mq2('sept'), tRange=mq2('rangé'), t3q=mq2('trois'), tComb2=mq2('combien'), tDis=mq2('dis'), tDoigtQ=mq2('doigt');
  const mr2=m('04b-reponse'), t3r=mr2('trois'), E2=[mr2('encore'),mr2('encore',2),mr2('encore',3),mr2('encore',4)], R2=[mr2('quatre'),mr2('cinq'),mr2('six'),mr2('sept')], tLeveR=mr2('levé'), tManqR2=mr2('manque'), tF3b=mr2('trois',2), tF5=mr2('cinq',2), tPret=mr2('camion');
  const mA=m('05-appris'), tAManq=mA('manque'), tAPars=mA('pars'), tALeve=mA('lève'), tAFaut=mA('faut');
  const finTitre=m0('carla')-.3, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe MQ) ---------- */
  /* relecture 7 : la bulle ne grossit plus que de 8 % (son halo ne sort pas du cadre) ; la lueur suit le contour de l'objet (e = son épaisseur), jamais celle du voisin */
  const zoomMQ=(T,t,k)=>Math.min(1.08,zoom(T,t,k));
  const contourMQ=(c,l,e,trace)=>{ if(l<=0) return; c.save(); c.setLineDash([]); c.lineJoin='round'; c.fillStyle=c.strokeStyle=`hsl(48 100% ${Math.round(80-18*Math.min(1,l))}%)`; c.lineWidth=2*e; c.beginPath(); trace(); c.stroke(); c.fill(); c.restore(); };
  /* la main qui compte, avec sa lueur serrée (rx = la demi-largeur, à l'échelle 1) */
  const mainLumMQ=(c,x,y,s,n,l=0,rx=66)=>{ haloCT(c,x-5*s,y-42*s,rx*s,96*s,l); mainLeveeE(c,x,y,s,n,'#1c7ed6'); };
  /* la caserne : mur de briques, sol gris (à partir de yS) */
  function caserneMQ(c,yS=560){ c.fillStyle='#f3d9c6'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='rgba(176,98,62,.35)'; c.lineWidth=3;
    for(let j=0;j*44<yS+200;j++){ const y=-200+j*44; c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); for(let x=-200+(j%2)*55;x<1256;x+=110){ c.beginPath(); c.moveTo(x,y); c.lineTo(x,y+44); c.stroke(); } }
    c.fillStyle='#ced4da'; c.fillRect(-200,yS,1456,700); c.fillStyle='#adb5bd'; c.fillRect(-200,yS,1456,10); c.fillStyle='#ffd43b'; for(let x=-180;x<1256;x+=200) c.fillRect(x,yS+70,110,12); }
  /* le casque rouge : (x, y) = le milieu du bas (le bord) ; w = la largeur ; vide = seulement son contour en pointillé */
  function casqueMQ(c,x,y,w,{l=0,a=1,vide=false}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const s=w/120;
    contourMQ(c,l,10,()=>{ c.moveTo(-(vide?60:50)*s,0); c.quadraticCurveTo(-(vide?56:50)*s,-(vide?78:82)*s,0,-(vide?80:84)*s); c.quadraticCurveTo((vide?56:50)*s,-(vide?78:82)*s,(vide?60:50)*s,0); c.closePath(); if(!vide){ c.moveTo(62*s,-4*s); c.ellipse(0,-4*s,62*s,10*s,0,0,7); } });
    if(vide){ c.setLineDash([10,8]); c.strokeStyle='#e8590c'; c.lineWidth=5; c.beginPath(); c.moveTo(-60*s,0); c.quadraticCurveTo(-56*s,-78*s,0,-80*s); c.quadraticCurveTo(56*s,-78*s,60*s,0); c.closePath(); c.stroke(); c.restore(); return; }
    c.fillStyle='#e03131'; c.strokeStyle='#8b1a1a'; c.lineWidth=4; c.beginPath(); c.moveTo(-50*s,-6*s); c.quadraticCurveTo(-50*s,-78*s,0,-80*s); c.quadraticCurveTo(50*s,-78*s,50*s,-6*s); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-8*s,-84*s,16*s,80*s,7*s); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.45)'; c.beginPath(); c.ellipse(-24*s,-52*s,9*s,20*s,.4,0,7); c.fill();
    c.fillStyle='#b02525'; c.beginPath(); c.ellipse(0,-4*s,62*s,10*s,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-36*s,9*s,0,7); c.fill(); c.restore(); }
  /* la veste de pompier (vue de face) : (x, y) = le haut du col ; w = la largeur ; pointille = son contour seul */
  function vesteMQ(c,x,y,w,{l=0,a=1,pointille=false}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); const s=w/120; c.translate(x,y); c.scale(s,s);
    const P=()=>{ c.beginPath(); c.moveTo(-22,0); c.lineTo(-48,6); c.lineTo(-64,70); c.lineTo(-48,76); c.lineTo(-40,40); c.lineTo(-40,112); c.lineTo(40,112); c.lineTo(40,40); c.lineTo(48,76); c.lineTo(64,70); c.lineTo(48,6); c.lineTo(22,0); c.quadraticCurveTo(0,18,-22,0); c.closePath(); };
    contourMQ(c,l,9/s,()=>{ c.moveTo(-22,0); c.lineTo(-48,6); c.lineTo(-64,70); c.lineTo(-48,76); c.lineTo(-40,112); c.lineTo(40,112); c.lineTo(48,76); c.lineTo(64,70); c.lineTo(48,6); c.lineTo(22,0); c.closePath(); });
    if(pointille){ c.setLineDash([9,7]); c.strokeStyle='#e8590c'; c.lineWidth=5; P(); c.stroke(); c.restore(); return; }
    c.fillStyle='#1c3d6e'; c.strokeStyle='#0b1f3a'; c.lineWidth=4; P(); c.fill(); c.stroke();
    c.fillStyle='#ffd43b'; c.fillRect(-40,72,80,10); c.fillRect(-40,94,80,8); c.fillStyle='#ced4da'; c.fillRect(-40,82,80,5); c.fillRect(-62,58,18,8); c.fillRect(44,58,18,8);
    c.strokeStyle='#0b1f3a'; c.lineWidth=3; c.beginPath(); c.moveTo(0,12); c.lineTo(0,112); c.stroke(); c.restore(); }
  /* une personne (comme les autres épisodes) : bras vers G et D */
  function personMQ(c,x,yBas,s,{haut='#f8f9fa',peau='#e0a370',cheveux='#5c3b1e',G=[-62,-190],D=[62,-190],l=0,queue=false,lt=0}={}){
    c.save(); c.translate(x,yBas); c.scale(s,s); haloCT(c,0,-240,84,230,l); haloCT(c,0,-342,60,60,lt);
    c.fillStyle='#343a40'; c.fillRect(-26,-120,20,120); c.fillRect(6,-120,20,120); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-14,30,14,5); c.roundRect(4,-14,30,14,5); c.fill();
    c.fillStyle=haut; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3; c.beginPath(); c.moveTo(-42,-290); c.lineTo(42,-290); c.lineTo(52,-110); c.lineTo(-52,-110); c.closePath(); c.fill(); c.stroke();
    c.lineCap='round'; for(const [sx,[bx,by]] of [[-1,G],[1,D]]){ c.strokeStyle=haut; c.lineWidth=20; c.beginPath(); c.moveTo(sx*40,-280); c.lineTo(sx*40+(bx-sx*40)*.5,-280+(by+280)*.5); c.stroke(); c.strokeStyle=peau; c.lineWidth=15; c.beginPath(); c.moveTo(sx*40+(bx-sx*40)*.48,-280+(by+280)*.48); c.lineTo(bx,by); c.stroke(); c.fillStyle=peau; c.beginPath(); c.arc(bx,by,12,0,7); c.fill(); } c.lineCap='butt';
    if(queue){ c.fillStyle=cheveux; c.beginPath(); c.ellipse(-40,-318,16,30,.4,0,7); c.fill(); }
    c.fillStyle=peau; c.beginPath(); c.arc(0,-335,44,0,7); c.fill(); c.fillStyle=cheveux; c.beginPath(); c.arc(0,-348,46,Math.PI*1.05,Math.PI*1.95); c.fill();
    c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-338,5,0,7); c.arc(15,-338,5,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(0,-324,15,.25,Math.PI-.25); c.stroke();
    c.fillStyle='rgba(255,120,120,.45)'; c.beginPath(); c.arc(-26,-322,8,0,7); c.arc(26,-322,8,0,7); c.fill(); c.restore(); }
  const PEAUX=['#8d5524','#f1c27d','#c68642','#e0ac69','#5c3a1e','#f1c27d'], CHEVX=['#212529','#a0522d','#343a40','#7a4a2a','#212529','#c98a2b'];
  /* un pompier : casque = 0 → 1 (il se pose sur la tête, d'à peine plus haut : il ne croise pas la bulle), veste = 0 → 1 (elle vole de vt0 jusqu'au corps) */
  function pompierMQ(c,x,yBas,s,k,{casque=0,veste=0,l=0,lt=0,vide=0,videV=0,G,D}={}){ personMQ(c,x,yBas,s,{haut:['#f8f9fa','#e9ecef'][k%2],peau:PEAUX[k%6],cheveux:CHEVX[k%6],l,lt,G,D});
    if(veste>=1) vesteMQ(c,x,yBas-292*s,116*s); if(videV) vesteMQ(c,x,yBas-292*s,116*s,{pointille:true,a:videV});
    if(casque>0) casqueMQ(c,x,yBas-358*s-(1-douxE(casque))*60,118*s,{a:Math.min(1,casque*3)}); if(vide) casqueMQ(c,x,yBas-358*s,118*s,{vide:true,a:vide}); }
  /* Carla : veste, casque, queue de cheval */
  function carlaMQ(c,x,yBas,s,{l=0,bras=0}={}){ personMQ(c,x,yBas,s,{haut:'#1c3d6e',peau:'#c68642',cheveux:'#3b2314',queue:true,l,G:bras?[-96,-380]:[-62,-190]}); vesteMQ(c,x,yBas-292*s,116*s); casqueMQ(c,x,yBas-358*s,118*s); }
  /* le tuyau enroulé (vu de côté) et sa place ronde dans le camion */
  function tuyauMQ(c,x,y,r,{l=0,a=1}={}){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a);
    contourMQ(c,l,9,()=>{ c.arc(x,y,r,0,7); c.closePath(); c.roundRect(x+r*.62,y-r*.98,r*.5,r*.28,5); });
    c.fillStyle='#e9d8a6'; c.strokeStyle='#8a6d2b'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
    c.lineWidth=3; for(const k of [.78,.56,.36]){ c.beginPath(); c.arc(x,y,r*k,0,7); c.stroke(); } c.fillStyle='#868e96'; c.beginPath(); c.arc(x,y,r*.18,0,7); c.fill(); c.stroke();
    c.fillStyle='#f59f00'; c.strokeStyle='#8a5a00'; c.beginPath(); c.roundRect(x+r*.62,y-r*.98,r*.5,r*.28,5); c.fill(); c.stroke(); c.restore(); }
  function placeMQ(c,x,y,r){ c.fillStyle='#495057'; c.beginPath(); c.arc(x,y,r+8,0,7); c.fill(); c.strokeStyle='#adb5bd'; c.lineWidth=4; c.setLineDash([9,7]); c.beginPath(); c.arc(x,y,r,0,7); c.stroke(); c.setLineDash([]); }
  /* le camion vu de côté, le coffre ouvert : (x0, y0) le coin haut-gauche du coffre, w × h ; dedans(c) dessine les places */
  function camionMQ(c,x0,y0,w,h,dedans=null,l=0){ contourMQ(c,l,12,()=>c.roundRect(x0-30,y0-30,w+60,h+80,18)); c.fillStyle='#e03131'; c.strokeStyle='#8b1a1a'; c.lineWidth=6; c.beginPath(); c.roundRect(x0-30,y0-30,w+60,h+80,18); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x0,y0,w,h,10); c.fill(); c.fillStyle='#ffd43b'; c.fillRect(x0-30,y0+h+18,w+60,14); if(dedans) dedans(c);
    for(const p of [.2,.8]){ c.fillStyle='#212529'; c.beginPath(); c.arc(x0+w*p,y0+h+64,46,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(x0+w*p,y0+h+64,20,0,7); c.fill(); } }
  /* la table : dessus de x0 à x1 à la hauteur y */
  function tableMQ(c,x0,x1,y){ c.fillStyle='#8a5a2b'; c.fillRect(x0+20,y+20,22,200); c.fillRect(x1-42,y+20,22,200); c.fillStyle='#d6a66c'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,y,x1-x0,26,8); c.fill(); c.stroke(); }
  const croixMQ=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.15; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  /* la bulle qui compte en montant : N[i] dès ts[i] */
  function compteMQ(c,T,x,y,r,N,ts,lueurs=null){ let i=-1; ts.forEach((t,k)=>{ if(T>=t) i=k; }); if(i<0) return; bulleNbGS(c,x,y,N[i],{r,z:zoomMQ(T,ts[i],.4),lueur:lueurs?lueurs(i):(T<ts[i]+.6?.9:0)}); }
  const volMQ=(u,[xa,ya],[xb,yb],h=120)=>{ const v=douxE(u); return [xa+(xb-xa)*v,ya+(yb-ya)*v-h*Math.sin(Math.PI*v)]; };

  /* 01 : cinq pompiers ; 02 : l'étagère aux cinq places */
  const X5=i=>30+i*245, Y5=702, S5=1.3, XP=i=>130+i*205, YE=380;
  /* Q1 : six pompiers, la table, quatre vestes ; Q2 : le camion, sept places */
  const X6=i=>-30+i*114, Y6=500, S6=.8, XV=i=>4+i*146, YV=542, YT=646; /* table et vestes 40 px plus bas : rien ne touche les chaussures */
  const PL=[[38,275],[166,275],[294,275],[422,275],[102,460],[230,460],[358,460]], RT=48; /* places centrées dans le coffre, aucune ne touche le bord */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ caserneMQ(c,640); /* une tête sans casque ; des doigts qui se lèvent ; le camion plein */
      const lum=[T>=tAManq-.3&&T<tAPars-.2,T>=tAPars-.2&&T<tAFaut-.4,T>=tAFaut-.4];
      [18,378,738].forEach((x,k)=>{ haloCT(c,x+150,415,190,265,lum[k]?.9:0); c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x,190,300,450,28); c.fill(); c.stroke(); });
      c.save(); c.beginPath(); c.roundRect(18,190,300,450,28); c.clip(); pompierMQ(c,168,960,1.6,2,{vide:1,lt:T>=tAManq-.3&&T<tAPars?.8:0}); c.restore();
      const nd=T>=tALeve+.9?2:T>=tALeve-.1?1:0; mainLeveeE(c,528,534,2.25,nd,'#1c7ed6');
      camionMQ(c,792,280,192,226,c=>{ for(let k=0;k<7;k++){ const x=k<4?818+k*47:841+(k-4)*47, y=k<4?340:440; tuyauMQ(c,x,y,17); } });
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, n=enR?nbDitGS(T,R2):0; caserneMQ(c,620);
      camionMQ(c,-50,184,560,380,c=>{ c.fillStyle='#868e96'; c.fillRect(-50,362,560,14); PL.forEach(([x,y],k)=>{ const dedans=k<3||(enR&&T>=R2[k-3]-.15);
        if(!dedans){ placeMQ(c,x,y,RT); return; }
        const u=k<3?1:entreE(T,E2[k-3]-.1,R2[k-3]-.15); if(u>=1) tuyauMQ(c,x,y,RT,{l:k<3?(!enR&&T>=tRange-.1&&T<tComb2-.3||enR&&T>=t3r-.1&&T<E2[0]||enR&&T>=tF3b-.1&&T<tF5-.3?.75:0):(enR&&(T>=R2[k-3]-.1&&T<R2[k-3]+.7||T>=tManqR2-.1&&T<tF3b-.3)?.85:0)}); else placeMQ(c,x,y,RT); }); },enR&&T>=tPret-.2?.8:0);
      /* les tuyaux arrivent par la droite et roulent le long de leur rangée, au-dessus des places vides seulement : jamais sur un tuyau déjà compté */
      if(enR) for(let k=3;k<7;k++){ const u=entreE(T,E2[k-3]-.1,R2[k-3]-.15); if(u>0&&u<1){ const x=650+(PL[k][0]-650)*douxE(u), y=330+(PL[k][1]-330)*douxE(Math.min(1,Math.max(0,585-x)/85)); tuyauMQ(c,x,y,RT,{l:.8}); } }
      if(T>=t7q) bulleNbGS(c,240,78,7,{r:44,z:zoomMQ(T,t7q,.4),lueur:(T<t7q+1||enR&&T>=R2[3]-.1&&T<R2[3]+.8)?1:0});
      if(enR){ if(T>=tF5){ bulleNbGS(c,640,104,5,{r:56,z:zoomMQ(T,tF5,.4),coul:GRIS}); croixMQ(c,640,104,40,zoomMQ(T,tF5+.6,.4)); }
        else if(T>=tF3b){ bulleNbGS(c,640,104,3,{r:56,z:zoomMQ(T,tF3b,.4),coul:GRIS}); croixMQ(c,640,104,40,zoomMQ(T,tF3b+.6,.4)); }
        else compteMQ(c,T,640,104,56,[3,4,5,6,7],[t3r,...R2]);
        if(T>=t3r-.1&&T<tF3b-.2) mainLumMQ(c,640,610,1.3,n,R2.some(t=>T>=t&&T<t+.6)||T>=tLeveR-.1&&T<tManqR2?.9:0,62); }
      else { if(T>=tComb2) demandeCT(c,640,104,54,zoomMQ(T,tComb2,.4)); if(T>=tDoigtQ-.3) mainLeveeE(c,640,610,1.3*Math.min(1,zoomMQ(T,tDoigtQ-.3,.4)),0,'#1c7ed6'); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, n=enR?nbDitGS(T,E1):0; caserneMQ(c,420);
      /* les lueurs d'abord (étroites), pour qu'aucune ne passe sur la veste du voisin */
      for(let i=0;i<6;i++){ const l=enR&&i<4&&T>=tQ4b-.1&&T<E1[0]-1.3?.7:!enR&&T>=t6q-.1&&T<tVeste-.3?.5:0; haloCT(c,X6(i),Y6-195*S6,50,215*S6,l); }
      for(let i=0;i<6;i++){ const vu=enR?entreE(T,tQ4-.5+i*.25,tQ4+.4+i*.25):0, sans=i>=4;
        const lt=enR&&sans&&(T>=E1[i-4]-1.3&&T<E1[i-4]+.7||T>=tManqR-.1&&T<tF4-.3)?.9:0;
        pompierMQ(c,X6(i),Y6,S6,i,{veste:i<4&&vu>=1?1:0,lt,videV:enR&&sans&&T>=tManqR-.1&&T<tF4+.2?1:0,G:[-54,-190],D:[54,-190]}); }
      tableMQ(c,-80,560,YT);
      for(let i=0;i<4;i++){ const vu=enR?entreE(T,tQ4-.5+i*.25,tQ4+.4+i*.25):0; if(vu>=1) continue; const [x,y]=volMQ(vu,[XV(i),YV],[X6(i),Y6-292*S6],100);
        vesteMQ(c,x,y,vu>0?110+(116*S6-110)*douxE(vu):110,{l:!enR&&T>=t4q-.1&&T<tComb1-.3||enR&&T>=tF4-.1&&T<tF3-.3?.75:0}); }
      if(T>=t6q) bulleNbGS(c,270,96,6,{r:52,z:zoomMQ(T,t6q,.4),lueur:(T<t6q+1||enR&&T>=E1[1]-.1&&T<E1[1]+.8)?1:0});
      if(!enR&&T>=t4q) bulleNbGS(c,676,600,4,{r:56,z:zoomMQ(T,t4q,.4)});
      if(enR){ if(T>=tF3){ bulleNbGS(c,664,330,3,{r:44,z:zoomMQ(T,tF3,.4),coul:GRIS}); croixMQ(c,664,330,32,zoomMQ(T,tF3+2.4,.4)); }
        else if(T>=tF4){ bulleNbGS(c,664,330,4,{r:44,z:zoomMQ(T,tF4,.4),coul:GRIS}); croixMQ(c,664,330,32,zoomMQ(T,tF4+.6,.4)); }
        else compteMQ(c,T,664,330,42,[4,5,6],[tQ4b,...E1]); }
      else if(T>=tComb1) demandeCT(c,664,330,46,zoomMQ(T,tComb1,.4));
      tab.maj(); return; }
    if(T>=s2){ caserneMQ(c,620); /* l'étagère : cinq places ; trois casques ; on continue avec les doigts */
      c.fillStyle='#b8834a'; c.strokeStyle='#7c4a1e'; c.lineWidth=5; c.beginPath(); c.roundRect(15,YE,1090,26,8); c.fill(); c.stroke(); for(const x of [80,1010]){ c.fillStyle='#7c4a1e'; c.beginPath(); c.moveTo(x,YE+26); c.lineTo(x+30,YE+26); c.lineTo(x+15,YE+80); c.closePath(); c.fill(); }
      const n=nbDitGS(T,D2);
      for(let i=0;i<5;i++){ if(i<3&&T>=t3a-.3) casqueMQ(c,XP(i),YE+2,164,{a:entreE(T,t3a-.3+i*.12,t3a+i*.12),l:T>=t3a-.1&&T<t3b+1?.6:0}); else casqueMQ(c,XP(i),YE+2,164,{vide:true,l:T>=t5c-.1&&T<t3a-.3||i>=3&&(n>=i-2||T>=tManq2-.1)?.8:0}); }
      if(T>=t5c&&T<t3a) bulleNbGS(c,540,126,5,{r:76,z:zoomMQ(T,t5c,.4)}); else if(T>=t3a) compteMQ(c,T,540,126,76,[3,4,5],[t3a,...D2],i=>i===2&&T>=D2[1]-.1&&T<D2[1]+1.2||T<[t3a,...D2][i]+.6?.9:0);
      if(T>=tDoigts2-.3) mainLumMQ(c,862,636,1.35,n,D2.some(t=>T>=t&&T<t+.6)||T>=tLeve2-.1&&T<tManq2+.6?.9:0);
      tab.maj(); return; }
    if(T>=s1){ caserneMQ(c,620); /* cinq pompiers ; trois casques se posent ; deux têtes restent sans casque */
      for(let i=0;i<5;i++){ const cq=i<3?entreE(T,C1[i]-.6,C1[i]+.1):0, nu=i>=3&&T>=tDeux1-.2;
        pompierMQ(c,X5(i),Y5,S5,i+1,{casque:cq,l:T>=t5a-.1&&T<t5a+1.6?.5:0,lt:nu?.9:0,vide:i>=3&&T>=tManq1-.2?1:0}); }
      if(T>=t5a&&T<tOh) bulleNbGS(c,X5(1)+122,84,5,{r:48,z:zoomMQ(T,t5a,.4)}); if(T>=tDeux1) bulleNbGS(c,X5(3)+122,84,2,{r:48,z:zoomMQ(T,tDeux1,.4),lueur:T>=tManq1?1:0});
      tab.maj(); return; }
    /* l'accroche : la caserne, le grand camion rouge, les crochets au mur, Carla */
    caserneMQ(c,600); c.fillStyle='#868e96'; c.fillRect(-84,40,660,18); for(let k=0;k<4;k++){ const x=-60+k*170; c.strokeStyle='#495057'; c.lineWidth=8; c.beginPath(); c.moveTo(x,58); c.lineTo(x,96); c.quadraticCurveTo(x,116,x+18,110); c.stroke(); }
    contourMQ(c,T>=tFeux-.1&&T<tGens+.5?.6:0,12,()=>{ c.roundRect(-76,220,580,330,18); c.roundRect(504,300,196,250,[40,18,10,10]); }); /* la lueur suit le camion et sa cabine */
    camionMQ(c,-46,250,520,250,c=>{ c.fillStyle='#adb5bd'; for(let k=0;k<4;k++){ c.fillRect(-26+k*128,270,110,210); } });
    c.fillStyle='#e03131'; c.strokeStyle='#8b1a1a'; c.lineWidth=6; c.beginPath(); c.roundRect(490,300,210,250,[40,18,10,10]); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(493,518,204,14);
    c.fillStyle='#212529'; c.beginPath(); c.arc(604,564,46,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(604,564,20,0,7); c.fill(); c.strokeStyle='#8b1a1a'; c.lineWidth=6; /* la roue avant, sous la cabine */ c.fillStyle='#d0ebff'; c.beginPath(); c.roundRect(530,330,140,100,12); c.fill(); c.stroke();
    c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(560,272,80,30,8); c.fill(); c.stroke(); if(Math.floor(T*3)%2&&T>=tFeux-.1&&T<tGens+.5){ c.fillStyle='rgba(116,192,252,.6)'; c.beginPath(); c.arc(600,286,46,0,7); c.fill(); }
    carlaMQ(c,900,700,1.25,{l:T>=tCarla-.1&&T<tCarla+2?.8:0,bras:T>=tMat-.4&&T<tMat+1.4});
    tab.maj(); }

  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:0,phrase:phraseCT(`🧥 …${NBSP}?`,[tComb1,tComb1+.6]),pause:phraseCT('✋',[tMontre]),
      choix:[[mainsSvgGS(2),mq1('deux')],[mainsSvgGS(4),mq1('quatre',2)],[mainsSvgGS(3),mq1('trois')]],reponse:phraseCT(`🧥${NBSP}${NBSP}2`,[mr1('deux')])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:2,phrase:phraseCT(`🚒 …${NBSP}?`,[tComb2,tComb2+.6]),pause:phraseCT('✋',[tDis]),
      choix:[[mainsSvgGS(3),mq2('trois',3)],[mainsSvgGS(5),mq2('cinq')],[mainsSvgGS(4),mq2('quatre')]],reponse:phraseCT(`🚒${NBSP}${NBSP}4`,[mr2('quatre',3)])})];
  /* la miniature : cinq pompiers, tous n'ont pas leur casque, et « ? » (aucun nombre, pas de casque dessiné en pointillé, pas le compte du film) */
  const pM=(x,p,ch,cas)=>`<g transform="translate(${x} 470)" stroke="#343a40" stroke-width="5"><rect x="-30" y="-110" width="24" height="110" fill="#343a40"/><rect x="6" y="-110" width="24" height="110" fill="#343a40"/><path d="M-44 -256 L-68 -190" stroke="#343a40" stroke-width="27" stroke-linecap="round"/><path d="M-68 -190 L-68 -140" stroke="#343a40" stroke-width="22" stroke-linecap="round"/><path d="M-68 -190 L-68 -140" stroke="${p}" stroke-width="13" stroke-linecap="round"/><path d="M-44 -256 L-68 -190" stroke="#f8f9fa" stroke-width="18" stroke-linecap="round"/><path d="M44 -256 L68 -190" stroke="#343a40" stroke-width="27" stroke-linecap="round"/><path d="M68 -190 L68 -140" stroke="#343a40" stroke-width="22" stroke-linecap="round"/><path d="M68 -190 L68 -140" stroke="${p}" stroke-width="13" stroke-linecap="round"/><path d="M44 -256 L68 -190" stroke="#f8f9fa" stroke-width="18" stroke-linecap="round"/><path d="M-48 -270 H48 L60 -100 H-60 Z" fill="#f8f9fa"/><circle cy="-318" r="50" fill="${p}"/><path d="M-52 -330 A52 52 0 0 1 52 -330 Z" fill="${ch}" stroke="none"/><circle cx="-17" cy="-318" r="6" fill="#212529" stroke="none"/><circle cx="17" cy="-318" r="6" fill="#212529" stroke="none"/><path d="M-16 -298 Q0 -284 16 -298" fill="none"/>${cas?'<path d="M-58 -346 Q-58 -428 0 -430 Q58 -428 58 -346 Z" fill="#e03131" stroke="#8b1a1a"/><ellipse cy="-344" rx="72" ry="12" fill="#b02525" stroke="#8b1a1a"/><circle cy="-388" r="10" fill="#ffd43b" stroke="none"/>':''}</g>`;
  miniPaysageGS(outils,s1+9,`Combien<br>en manque-t-il${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="910" height="437" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#f3d9c6"/><path d="M0 400 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#ced4da"/>${[['#8d5524','#212529',1],['#f1c27d','#a0522d',1],['#c68642','#343a40',0],['#e0ac69','#7a4a2a',0],['#5c3a1e','#212529',0]].map(([p,ch,cas],i)=>pM(96+i*168,p,ch,cas)).join('')}<circle cx="906" cy="130" r="66" fill="#fff" stroke="#c2255c" stroke-width="8"/><text x="906" y="160" font-family="Segoe UI" font-weight="900" font-size="86" fill="#c2255c" text-anchor="middle">?</text></svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  /* sur la carte, les objets comptés en petits dessins (il n'existe pas d'emoji « tuyau ») : l'emoji posé par phraseCT est remplacé par son dessin */
  const svgTuyau='<svg width="1.1em" height="1.1em" viewBox="-64 -64 128 128" style="vertical-align:-.2em"><circle r="54" fill="#e9d8a6" stroke="#8a6d2b" stroke-width="6"/><g fill="none" stroke="#8a6d2b" stroke-width="5"><circle r="42"/><circle r="30"/><circle r="19"/></g><circle r="10" fill="#868e96" stroke="#8a6d2b" stroke-width="4"/><rect x="32" y="-60" width="28" height="16" rx="5" fill="#f59f00" stroke="#8a5a00" stroke-width="4"/></svg>';
  const svgVeste='<svg width="1.1em" height="1.1em" viewBox="-70 -6 140 124" style="vertical-align:-.2em"><path d="M-22 0 L-48 6 L-64 70 L-48 76 L-40 40 L-40 112 L40 112 L40 40 L48 76 L64 70 L48 6 L22 0 Q0 18 -22 0 Z" fill="#1c3d6e" stroke="#0b1f3a" stroke-width="4"/><rect x="-40" y="72" width="80" height="10" fill="#ffd43b"/><rect x="-40" y="94" width="80" height="8" fill="#ffd43b"/><path d="M0 12 V112" stroke="#0b1f3a" stroke-width="3"/></svg>';
  /* observateur posé une fois sur la carte (modèle alInsecables de 6e-algebre.js) : dès que short.js écrit la phrase, l'emoji devient le dessin ; le mot remplacé ne contient plus d'emoji, donc pas de boucle */
  let iconesPosees=false;
  function iconesMQ(){ if(iconesPosees) return; const el=document.getElementById('carte'); if(!el) return; iconesPosees=true;
    const f=()=>el.querySelectorAll('.mot').forEach(sp=>{ if(sp.textContent.includes('🚒')) sp.innerHTML=sp.innerHTML.replace('🚒',svgTuyau); if(sp.textContent.includes('🧥')) sp.innerHTML=sp.innerHTML.replace('🧥',svgVeste); });
    new MutationObserver(f).observe(el,{childList:true,subtree:true}); f(); }
  const jouer=(P,T,cam)=>{ joue(P,T,cam); iconesMQ(); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:'Les casques de la pompière',ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
