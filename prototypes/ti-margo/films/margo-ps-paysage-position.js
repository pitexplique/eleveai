/* ============================================================
   Ti Margo, PETITE SECTION — PAYSAGE 04 : « Engel et le carton » (micro ps_espace_position), 16/12/2026.
   Dans, ou à côté. Un seul décor : le salon. Le carton et le panier sont en DEUX morceaux : le fond derrière Engel (3D), le devant par-dessus.
   Question : sur quelle image Engel est-il DANS le panier ? → l'image de GAUCHE. Engel est neutre (aucun accord).
   ============================================================ */
FILMS['position']=function(outils){
  const DUR={'00-accroche':6.55,'01-dans':7.795,'02-a-cote':8.277,'03-question':10.388,'03b-reponse':11.635,'04-jeu':13.06};
  const K=kitPS(outils,DUR,{qc:'03-question',rc:'03b-reponse',decor}), {fond,dev,m}=K, [acc,dan,cot,q,r,jeu]=K.t;
  const m0=m('00-accroche'), tCar0=m0('carton'), tEng0=m0('Engel');
  const m1=m('01-dans'), tSaute=m1('Engel'), tOu1=m1('Où'), tRep1=m1('Engel',3), tDans=m1('dans');
  const m2=m('02-a-cote'), tSort=m2('Engel'), tOu2=m2('Où'), tRep2=m2('Engel',3), tCote=m2('côté');
  const mq=m('03-question'), tVoici=mq('Voici'), tReg=mq('Regarde'), tMontre=mq('Montre');
  const mr=m('03b-reponse'), tIci=mr('Ici'), tCou=mr('Coucou'), tLa=mr('là');
  const mj=m('04-jeu'), tMets=mj('mets'), tPuis=mj('Puis'), tBye=mj('bientôt');

  function decor(c){ c.fillStyle='#dcebe6'; c.fillRect(0,0,1920,1080); c.fillStyle='rgba(255,255,255,.35)'; for(let x=0;x<1920;x+=160) c.fillRect(x,0,80,760);
    let g=c.createLinearGradient(0,756,0,1080); g.addColorStop(0,'#d9aa72'); g.addColorStop(1,'#c99256'); c.fillStyle=g; c.fillRect(0,756,1920,324); c.fillStyle='#fff'; c.fillRect(0,736,1920,24); c.strokeStyle='rgba(138,90,43,.3)'; c.lineWidth=4; for(const y of [810,880,970]){ c.beginPath(); c.moveTo(0,y); c.lineTo(1920,y); c.stroke(); }
    /* la fenêtre, le canapé, la lampe */
    c.fillStyle='#fff'; c.strokeStyle='#b9a27a'; c.lineWidth=7; c.beginPath(); c.roundRect(640,70,330,330,14); c.fill(); c.stroke(); c.fillStyle='#bfe6fb'; c.fillRect(664,94,282,282); nuagePS(c,800,190,.6); c.fillStyle='#8fd07f'; c.beginPath(); c.ellipse(805,376,141,60,0,Math.PI,0); c.fill(); c.fillStyle='#fff'; c.fillRect(797,90,14,290);
    c.strokeStyle='#4a6f8f'; c.lineWidth=7; c.lineJoin='round'; c.fillStyle='#7fa8c9'; c.beginPath(); c.roundRect(1060,440,720,300,46); c.fill(); c.stroke(); c.fillStyle='#8fb6d4'; for(const x of [1112,1424]){ c.beginPath(); c.roundRect(x,580,304,130,30); c.fill(); c.stroke(); } c.fillStyle='#7fa8c9'; for(const x of [1010,1740]){ c.beginPath(); c.roundRect(x,540,98,230,40); c.fill(); c.stroke(); }
    c.fillStyle='#f4c95d'; c.strokeStyle='#b98a22'; c.save(); c.translate(1640,560); c.rotate(.16); c.beginPath(); c.roundRect(-62,-62,124,124,24); c.fill(); c.stroke(); c.restore();
    c.strokeStyle='#6b5b4a'; c.lineWidth=12; c.beginPath(); c.moveTo(1858,300); c.lineTo(1858,766); c.stroke(); c.fillStyle='#ffe3a0'; c.strokeStyle='#b98a22'; c.lineWidth=6; c.beginPath(); c.moveTo(1806,210); c.lineTo(1910,210); c.lineTo(1936,330); c.lineTo(1780,330); c.closePath(); c.fill(); c.stroke();
    /* le tapis */
    c.fillStyle='#f0d9c4'; c.strokeStyle='#c27a5c'; c.lineWidth=10; c.beginPath(); c.ellipse(1150,945,720,118,0,0,7); c.fill(); c.stroke(); c.strokeStyle='#dba58c'; c.lineWidth=6; c.beginPath(); c.ellipse(1150,945,668,98,0,0,7); c.stroke(); }

  /* le carton ouvert, en deux morceaux : (x, yBas), w de large, h de haut */
  const cartonFond=(c,x,yB,w,h)=>{ const y=yB-h; ombrePS(c,x,yB,w*.68,30,.32); c.lineJoin='round'; c.strokeStyle='#7a4f28'; c.lineWidth=7; c.fillStyle='#b98450'; c.beginPath(); c.moveTo(x-w/2+34,y-54); c.lineTo(x+w/2-34,y-54); c.lineTo(x+w/2,y); c.lineTo(x-w/2,y); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#9a6b3d'; c.beginPath(); c.rect(x-w/2,y,w,h-20); c.fill();
    c.fillStyle='#dcab74'; c.beginPath(); c.moveTo(x-w/2+34,y-54); c.lineTo(x-w/2+62,y-112); c.lineTo(x+w/2-62,y-112); c.lineTo(x+w/2-34,y-54); c.closePath(); c.fill(); c.stroke();
    for(const s of [-1,1]){ c.beginPath(); c.moveTo(x+s*(w/2-34),y-54); c.lineTo(x+s*w/2,y); c.lineTo(x+s*(w/2+82),y+34); c.lineTo(x+s*(w/2+50),y-28); c.closePath(); c.fill(); c.stroke(); } };
  const cartonDevant=(c,x,yB,w,h)=>{ const y=yB-h; c.lineJoin='round'; c.strokeStyle='#7a4f28'; c.lineWidth=7; c.fillStyle='#d9a066'; c.beginPath(); c.rect(x-w/2,y,w,h); c.fill(); c.stroke(); c.fillStyle='rgba(255,243,214,.6)'; c.fillRect(x-30,y+4,60,h-8);
    c.fillStyle='#e6ba86'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x+w/2,y); c.lineTo(x+w/2+16,y+64); c.lineTo(x-w/2-16,y+64); c.closePath(); c.fill(); c.stroke(); };
  /* le panier à linge en osier, en deux morceaux */
  const panierFond=(c,x,yB,w,h)=>{ const y=yB-h; ombrePS(c,x,yB,w*.6,24,.32); c.fillStyle='#8c5f36'; c.strokeStyle='#6d4520'; c.lineWidth=7; c.beginPath(); c.ellipse(x,y,w/2,30,0,0,7); c.fill(); c.stroke(); };
  const panierDevant=(c,x,yB,w,h)=>{ const y=yB-h, f=()=>{ c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+34,yB-22); c.quadraticCurveTo(x,yB+18,x+w/2-34,yB-22); c.lineTo(x+w/2,y); c.ellipse(x,y,w/2,30,0,0,Math.PI,false); c.closePath(); }; c.lineJoin='round'; c.fillStyle='#d9a566'; c.strokeStyle='#6d4520'; c.lineWidth=7; f(); c.fill(); c.save(); f(); c.clip(); c.strokeStyle='rgba(109,69,32,.5)'; c.lineWidth=5;
    for(let k=1;k<6;k++){ c.beginPath(); c.ellipse(x,y+k*h/5.4,w/2,30,0,0,Math.PI); c.stroke(); } for(let k=-5;k<=5;k++){ c.beginPath(); c.moveTo(x+k*w/10,y); c.lineTo(x+k*w/12.4,yB+20); c.stroke(); } c.restore(); f(); c.stroke();
    c.strokeStyle='#6d4520'; c.lineWidth=24; c.beginPath(); c.ellipse(x,y,w/2,30,0,0,Math.PI); c.stroke(); c.strokeStyle='#e8bd84'; c.lineWidth=13; c.stroke(); };
  /* deux pattes blanches posées sur le bord */
  const pattesPS=(c,x,y,e,s=1)=>{ c.fillStyle='#f4f6fb'; c.strokeStyle='#34507e'; c.lineWidth=4; for(const k of [-1,1]){ c.beginPath(); c.roundRect(x+k*e-25*s,y-20*s,50*s,46*s,22*s); c.fill(); c.stroke(); c.lineWidth=3; for(const d of [-8,8]){ c.beginPath(); c.moveTo(x+k*e+d*s,y+10*s); c.lineTo(x+k*e+d*s,y+23*s); c.stroke(); } c.lineWidth=4; } };
  /* un doudou lapin, assis : (x, yBas) */
  function doudouPS(c,x,yB,s){ c.save(); c.translate(x,yB); c.scale(s,s); c.fillStyle='#f2c6a0'; c.strokeStyle='#8f5f3c'; c.lineWidth=5; c.lineJoin='round'; for(const k of [-1,1]){ c.beginPath(); c.ellipse(k*26,-206,17,54,k*.16,0,7); c.fill(); c.stroke(); } for(const k of [-1,1]){ c.beginPath(); c.ellipse(k*52,-74,18,36,-k*.5,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-52,54,56,0,0,7); c.fill(); c.stroke(); for(const k of [-1,1]){ c.beginPath(); c.ellipse(k*40,-14,32,20,0,0,7); c.fill(); c.stroke(); } c.beginPath(); c.ellipse(0,-130,56,50,0,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff3e4'; c.beginPath(); c.ellipse(0,-48,30,34,0,0,7); c.fill(); c.beginPath(); c.ellipse(0,-116,24,17,0,0,7); c.fill(); c.fillStyle='#2b2b33'; c.beginPath(); c.arc(-21,-137,6,0,7); c.fill(); c.beginPath(); c.arc(21,-137,6,0,7); c.fill(); c.beginPath(); c.ellipse(0,-122,7,5,0,0,7); c.fill(); c.strokeStyle='#2b2b33'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.arc(0,-117,9,.3,Math.PI-.3); c.stroke(); c.restore(); }

  const CX=1120, CB=975, CW=470, CH=270, EA=[1650,965], ED=[CX,884];   /* le carton ; Engel à côté ; Engel dedans */
  const IG=[930,645], ID=[1582,645], IW=620, IH=630, cadreTrace=(x,y)=>c=>c.roundRect(x-IW/2,y-IH/2,IW,IH,36);
  const PB=910, PW=370, PH=235, XD=ID[0]-148, XE=ID[0]+140, PD=272;
  const e1=creerEngel(), e2=creerEngel();
  /* Engel : (px, py) = les pieds en pixels */
  const poser=(e,px,py,o)=>{ Object.assign(e.pose,{x:X_PS(px),y:H_PS(SOL_PS-py),ySol:o.ombre===undefined?H_PS(SOL_PS-py):o.ombre},o); };
  const saut1=[tSaute-.1,tSaute+1.1], saut2=[tSort-.1,tSort+1.1];

  function dessiner(T){ K.debut();
    if(T>=jeu){ const z=luPS(T,tMets-.1,1e9,.6), u=T<tPuis?entreE(T,tMets+.5,tMets+1.4):1, v=entreE(T,tPuis+.1,tPuis+1.1); if(z>0){ fond.save(); dev.save(); fond.globalAlpha=dev.globalAlpha=z;
        cartonFond(fond,CX,CB,400,200); const haut=[1560,965], de=[CX,900], [dx,dy]=v>0?sautE(de,haut,v,330):sautE(haut,de,u,330); doudouPS(fond,dx,dy,1.35); cartonDevant(dev,CX,CB,400,200); fond.restore(); dev.restore(); } }
    else if(T>=q){ const enR=T>=r; haloPS(fond,cadreTrace(...IG),enR?luPS(T,tIci):0); haloPS(fond,cadreTrace(...ID),enR?luPS(T,tLa):0,{pale:true});
      for(const [x,y] of [IG,ID]){ fond.fillStyle='#fffaf0'; fond.strokeStyle='#8a6a42'; fond.lineWidth=9; fond.beginPath(); cadreTrace(x,y)(fond); fond.fill(); fond.stroke(); fond.save(); fond.beginPath(); cadreTrace(x,y)(fond); fond.clip(); fond.fillStyle='#f1d9b8'; fond.fillRect(x-IW/2+5,800,IW-10,300); fond.restore(); fond.beginPath(); cadreTrace(x,y)(fond); fond.stroke(); }
      panierFond(fond,IG[0],PB,PW,PH); panierDevant(dev,IG[0],PB,PW,PH); pattesPS(dev,IG[0],PB-PH+32,100,1); panierFond(fond,XD,PB,PD,PH*.86); panierDevant(dev,XD,PB,PD,PH*.86); }
    else { const dedans=T>=saut1[1]&&T<saut2[0], l=Math.max(luPS(T,tRep1,cot-.4),0); lueurPS(fond,CX,760,420,330,l*.9); lueurPS(fond,EA[0],790,290,350,luPS(T,tRep2)*.9);
      cartonFond(fond,CX,CB,CW,CH); cartonDevant(dev,CX,CB,CW,CH); if(dedans) pattesPS(dev,CX,CB-CH+10,118,1.15); }
    if(T<acc+DUR['00-accroche']) ceinturePS(fond,1640,110,1);
    K.nuit(T); }

  miniPS(r-2,'<span style="color:#d9480f">Dans</span> ou <span style="color:#1971c2">à côté</span> ?',{y:40,fs:120});
  return K.film({ titre:'Engel et le carton', cuts:[q,jeu],
    jouer(P,T,cam){ const g=gestesPS(P,T); camPS(cam); scene.x=X_PS(270); scene.ry=.18; dessiner(T);
      e1.racine.visible=T<jeu; e2.racine.visible=T>=q&&T<jeu;
      if(T<q){ /* au départ, Engel est à côté et regarde le carton ; puis dedans ; puis à côté */
        const a=entreE(T,...saut1), b=entreE(T,...saut2), enAir=(a>0&&a<1)||(b>0&&b<1), [x,y]=b>0?sautE(ED,EA,b,330):sautE(EA,ED,a,330), dans=a>=1&&b<=0;
        poser(e1,x,y,{taille:.94,ry:dans?0:T<tEng0||enAir?-.75:-.2,regY:T<dan?-.3:0,content:dans?luPS(T,tDans):T>=tEng0&&T<dan?luPS(T,tEng0,dan-.4):0,queue:T<dan?.6:0,ombre:enAir||dans?-50:undefined}); }
      else if(T<jeu){ poser(e1,IG[0],PB-40,{taille:.86,ry:.06,ombre:-50,salut:0,content:T>=r?luPS(T,tCou,tLa-.4):0,jaw:T>=r?luPS(T,tCou,tCou+1.4)*.5:0}); poser(e2,XE,PB+6,{taille:.78,ry:-.12}); }
      e1.maj(T); e2.maj(T);
      if(T<acc+1.3) g.salut(T-acc,1.4);
      else if(T<tEng0-.2) g.regarde(); else if(T<dan) g.ouvre(); else if(T<tOu1-.2) g.regarde(); else if(T<tRep1-.2) g.ouvre(); else if(T<cot) g.montre(); else if(T<tOu2-.2) g.regarde(); else if(T<tRep2-.2) g.ouvre(); else if(T<q) g.montre();
      else if(T<r) T<tVoici?g.ouvre():T<K.fin('03-question')?g.montre():g.ecoute();
      else if(T<jeu) T<tIci?g.ouvre():g.montre();
      else if(T<tBye-.2) g.ouvre(); else g.salut(T-tBye+.2,3.6);
      if(window.MINI) g.montre(); } });
};
