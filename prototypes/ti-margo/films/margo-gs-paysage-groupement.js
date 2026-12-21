/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 29 : « Les lampes de l'électricien » (notion « Partager et grouper »,
   micro gs_pb_groupement), 20/12/2026. Voix (« Go voix 66-74 et GS 24-31 » du 16/12) : manim/voix/margo-gs-groupement-paysage.json.
   Samir est électricien : autant d'ampoules dans chaque lampe, on compte lampe après lampe (deux, et encore deux…).
   Q1 : quatre lampes, deux ampoules dans chacune ? A 6, B 4, C 8 → C. Q2 : dix ampoules, deux par lampe, combien de lampes ? A 2, B 5, C 4 → B
   (la bulle compte les LAMPES ; le carton de lampes reste fermé jusqu'à la réponse).
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : caméra proche, dessins à gauche de la carte (x < 730).
   ============================================================ */
FILMS['groupement']=function(outils){
  const zoomB=(T,t,d)=>Math.min(1.08,zoom(T,t,d)); /* une bulle grossit à peine : sa lueur ne mord ni sur le bord ni sur un objet */
  const NBSP=' ';
  const DUR={'00-accroche':14.985,'01-chaque':18.9,'02-piege':11.795,'03-question':19.94,'03b-reponse':18.815,'04-question':18.945,'04b-reponse':22.98,'05-appris':9.275,'06-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-chaque':1.2,'02-piege':1.4,'03-question':10.4,'03b-reponse':1.4,'04-question':10.4,'04b-reponse':1.4,'05-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tSamir2=m0('Samir',2), tLampes0=m0('lampes'), tPrises=m0('prises'), tAtt=m0('attention'), tAmp0=m0('ampoules');
  const m1=m('01-chaque'), tPose=m1('pose'), tChaque=m1('chaque'), tDeuxA=m1('deux'), L1=[m1('deux',2),m1('deux',3),m1('deux',4)], N1=[m1('deux',2),m1('quatre'),m1('six')], tSix2=m1('six',2);
  const m2=m('02-piege'), tLamp2=m2('lampes'), t3p=m2('trois'), tMais=m2('Mais'), tAmpP=m2("d'ampoules"), tAmpP2=m2('ampoules');
  const mq1=m('03-question'), t4q=mq1('quatre'), t2q=mq1('deux'), tCombQ1=mq1('Combien'), tCompteQ=mq1('Compte');
  const mr1=m('03b-reponse'), L3=[mr1('Deux'),mr1('deux',2),mr1('deux',3),mr1('deux',4)], N3=[mr1('Deux'),mr1('quatre'),mr1('six'),mr1('huit')], tH2=mr1('Huit',2), tQ4=mr1('quatre',2), tS6=mr1('six',2), tOub=mr1('oublié');
  const mq2=m('04-question'), t10=mq2('dix'), t2m=mq2('deux'), tCombQ2=mq2('Combien'), tMets=mq2('Mets');
  const mr2=m('04b-reponse'), P4=[mr2('deux'),mr2('deux',2),mr2('deux',4),mr2('deux',5),mr2('deux',6)], C4=[mr2('une'),mr2('deux',3),mr2('trois'),mr2('quatre'),mr2('cinq')], tAvec4=mr2('quatre',2), tReste2=mr2('deux',7), /* chaque paire est arrivée dans sa lampe quand la voix dit le nombre de lampes */ FS=P4.map((t,k)=>Math.min(t+.2,C4[k]-1)), tDeuxF=mr2('deux',8);
  const mA=m('05-appris'), tAutant=mA('autant'), tCompteA=mA('compte'), DA=[mA('deux'),mA('deux',2),mA('deux',3)];
  const finTitre=tSamir2-.3, GRIS='#868e96';

  /* ---------- dessins locaux (suffixe LG) ---------- */
  const mel=(a,b,u)=>{ const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)); const A=p(a),B=p(b); return `rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')})`; };
  /* une pièce : le mur (sombre → clair selon lum), le plafond, le sol en bois à ySol */
  function pieceLG(c,lum,{ySol=640,cuisine=false,travaux=false}={}){ c.fillStyle=mel('#6c7a89',cuisine?'#fff3d6':'#f8f0e3',lum); c.fillRect(-200,-200,1456,1120);
    if(travaux){ c.strokeStyle='rgba(255,255,255,.3)'; c.lineWidth=3; for(let y=40;y<620;y+=60) for(let x=-200+(y/60%2?60:0);x<1256;x+=120) c.strokeRect(x,y,120,60); }
    c.fillStyle=mel('#495057','#e9ecef',lum); c.fillRect(-200,-200,1456,200);
    if(cuisine){ c.fillStyle=mel('#5c7cfa','#a5d8ff',lum); for(let x=-120;x<820;x+=170){ c.beginPath(); c.roundRect(x,300,150,120,8); c.fill(); } c.fillStyle=mel('#868e96','#f1f3f5',lum); c.fillRect(-200,440,1456,30); }
    c.fillStyle=mel('#5c3a1e','#c0803e',lum); c.fillRect(-200,ySol,1456,700); c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; for(let y=ySol+40;y<900;y+=46){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); } }
  /* une ampoule : (x, y) = le centre du verre, r = le rayon ; en bas = le culot vers le bas (posée) ou vers le haut (dans la lampe) */
  function ampouleLG(c,x,y,r,{on=0,l=0,culotBas=false,alpha=1,z=1,hl=1.8}={}){ if(z<=0||alpha<=0) return; const k=Math.min(1.15,z); c.save(); c.globalAlpha=alpha; c.translate(x,y); c.scale(k,k);
    haloCT(c,0,0,r*hl,r*hl,l); if(on>0){ const g=c.createRadialGradient(0,0,r*.4,0,0,r*2.2); g.addColorStop(0,`rgba(255,236,153,${.85*on})`); g.addColorStop(1,'rgba(255,236,153,0)'); c.fillStyle=g; c.beginPath(); c.arc(0,0,r*2.2,0,7); c.fill(); }
    const sg=culotBas?1:-1; c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=2.5; c.beginPath(); c.rect(-r*.42,sg>0?r*.75:-r*1.35,r*.84,r*.6); c.fill(); c.stroke();
    c.strokeStyle='#868e96'; c.lineWidth=2; for(const d of [.2,.4]){ const yy=sg>0?r*.75+r*d:-r*1.35+r*d; c.beginPath(); c.moveTo(-r*.42,yy); c.lineTo(r*.42,yy); c.stroke(); }
    c.fillStyle=on>0?mel('#f1f3f5','#ffe066',on):'#f1f3f5'; c.strokeStyle=on>0?'#e8a400':'#868e96'; c.lineWidth=3; c.beginPath(); c.arc(0,-sg*r*.1,r,0,7); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.ellipse(-r*.38,-sg*r*.1-r*.3,r*.16,r*.28,.5,0,7); c.fill(); c.restore(); }
  /* une lampe au plafond : le fil depuis y0, l'abat-jour en (x, y), deux ampoules dessous ; on = [a, b] (0 → 1), nb = combien d'ampoules */
  function lampeLG(c,x,y0,y,w,{on=[0,0],nb=2,l=0,z=1,coul='#20c997',zb=[1,1]}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.42, r=w*.15;
    c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y); c.stroke();
    c.save(); c.translate(x,y); c.scale(k,k); haloCT(c,0,h*.9,w*.59,w*.56,l); /* la lueur entoure UNE lampe : jamais sur sa voisine */
    for(let i=0;i<nb;i++) ampouleLG(c,(i?1:-1)*w*.2,h+r*1.25,r,{on:on[i],z:zb[i]});
    c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4; c.beginPath(); c.moveTo(-w*.18,0); c.lineTo(w*.18,0); c.lineTo(w*.5,h); c.lineTo(-w*.5,h); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(-w*.12,6); c.lineTo(-w*.04,6); c.lineTo(-w*.22,h-6); c.lineTo(-w*.36,h-6); c.closePath(); c.fill(); c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-w*.1,-10,w*.2,12,4); c.fill(); c.restore(); }
  /* Samir : bleu de travail, casque jaune, ceinture à outils ; objet(hx, hy) = ce qu'il tient au bout du bras levé */
  function samirLG(c,x,yBas,s,bras=.3,objet=null){ personneGS(c,x,yBas,s,{haut:'#1971c2',tablier:false,cheveux:'#1b1208',peau:'#a0612b',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#343a40'; c.fillRect(-54,-130,108,16); c.fillStyle='#ffd43b'; c.fillRect(-30,-134,20,30); c.fillStyle='#e03131'; c.fillRect(14,-134,14,34);
    c.fillStyle='#fcc419'; c.strokeStyle='#b08900'; c.lineWidth=3; c.beginPath(); c.arc(0,-350,52,Math.PI,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-62,-356,124,14,7); c.fill(); c.stroke(); c.beginPath(); c.arc(0,-404,14,Math.PI,0); c.fill(); c.restore();
    if(objet) objet(x+(62+30*bras)*s,yBas+(-190-70*bras)*s); }
  function escabeauLG(c,x,yBas,h){ c.strokeStyle='#dee2e6'; c.lineWidth=16; c.lineCap='round'; c.beginPath(); c.moveTo(x-h*.28,yBas); c.lineTo(x,yBas-h); c.lineTo(x+h*.28,yBas); c.stroke(); c.lineWidth=8; for(let k=1;k<4;k++){ const u=k/4; c.beginPath(); c.moveTo(x-h*.28*(1-u)-2,yBas-h*u); c.lineTo(x+h*.28*(1-u)*.2,yBas-h*u); c.stroke(); } c.lineCap='butt'; }
  function tableLG(c,x0,x1,y){ c.fillStyle='#8b4513'; c.fillRect(x0+30,y,24,300); c.fillRect(x1-54,y,24,300); c.fillStyle='#c0803e'; c.strokeStyle='#5c2d0a'; c.lineWidth=4; c.beginPath(); c.roundRect(x0,y,x1-x0,26,6); c.fill(); c.stroke(); }
  /* le carton des lampes : fermé (u = 0), puis ses rabats s'ouvrent */
  function cartonLG(c,x,yBas,w,h,u=0){ c.fillStyle='#d9a066'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.rect(x-w/2,yBas-h,w,h); c.fill(); c.stroke(); c.strokeStyle='#b5651d'; c.lineWidth=10; c.beginPath(); c.moveTo(x-w/2+8,yBas-h*.55); c.lineTo(x+w/2-8,yBas-h*.55); c.stroke();
    const a=u*2.2; for(const g of [-1,1]){ c.save(); c.translate(x+g*w/2,yBas-h); c.rotate(g*a); c.fillStyle='#e3b778'; c.strokeStyle='#8a5a2b'; c.lineWidth=4; c.beginPath(); c.rect(g>0?-w/2:0,-4,w/2,8+0*u); c.fill(); c.stroke(); c.restore(); } }
  const croixLG=(c,x,y,d,z)=>{ if(z<=0) return; c.save(); c.globalAlpha=.6*Math.min(1,z); c.strokeStyle='#e03131'; c.lineWidth=d*.16; c.lineCap='round'; c.beginPath(); c.moveTo(x-d,y-d); c.lineTo(x+d,y+d); c.moveTo(x+d,y-d); c.lineTo(x-d,y+d); c.stroke(); c.restore(); };
  const allume=(T,t)=>douxE(entreE(T,t-.15,t+.25));
  const lampeSvgLG=n=>`<svg width="86" height="80" viewBox="0 0 86 80" style="vertical-align:middle"><path d="M43 0 V14" stroke="#343a40" stroke-width="4"/><path d="M33 14 H53 L78 46 H8 Z" fill="#20c997" stroke="#343a40" stroke-width="4"/><circle cx="29" cy="60" r="12" fill="#f1f3f5" stroke="#868e96" stroke-width="3"/><circle cx="57" cy="60" r="12" fill="#f1f3f5" stroke="#868e96" stroke-width="3"/></svg><span style="font-weight:900;margin-left:14px">${n}</span>`;

  /* ---------- mise en place ---------- */
  const X1=i=>170+i*265, Y1=160, W1=210;            /* les trois lampes des scènes */
  const XQ=i=>14+i*202, YQ=138, WQ=160, CQ=[300,555,56], GQ=[560,555,50];   /* les quatre lampes de la cuisine (question 1) */
  const XL=i=>-18+i*162, YL=110, WL=128, RA=22, BX=i=>-68+i*64.5, YT=580, CL=[945,565,62], GL=[400,330,54], CART=[618,YT,126,150];   /* question 2 */

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* trois dessins : deux ampoules entourées ; les lampes qui s'allument une à une ; la pièce toute claire */ pieceLG(c,1);
      const P=[8,363,718], lp=[T>=tAutant-.3&&T<tCompteA-.3,T>=tCompteA-.3&&T<DA[2]+.6,T>=DA[2]+.6];
      P.forEach((x,j)=>{ c.fillStyle=j===2?'#fff3bf':'#fff'; c.strokeStyle=lp[j]?'#fcc419':'#495057'; c.lineWidth=lp[j]?16:6; c.beginPath(); c.roundRect(x,150,330,524,26); c.fill(); c.stroke(); });
      lampeLG(c,P[0]+165,154,270,220,{on:[0,0]}); if(T>=tAutant-.3){ c.strokeStyle='#e8590c'; c.lineWidth=8; c.beginPath(); c.ellipse(P[0]+165,418,104,49,0,0,7); c.stroke(); }
      for(let k=0;k<3;k++){ const u=allume(T,DA[k]); lampeLG(c,P[1]+65+k*100,154,340,78,{on:[u,u],l:T>=DA[k]-.1&&T<DA[k]+.9?.8:0}); }
      for(let k=0;k<3;k++) lampeLG(c,P[2]+65+k*100,154,230,78,{on:[1,1]}); c.fillStyle='#ffd43b'; c.beginPath(); c.arc(P[2]+165,520,70,0,7); c.fill(); c.fillStyle='#212529'; for(const g of [-1,1]){ c.beginPath(); c.arc(P[2]+165+g*24,505,8,0,7); c.fill(); } c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.arc(P[2]+165,525,30,.3,Math.PI-.3); c.stroke();
      c.strokeStyle='#fcc419'; c.lineWidth=8; c.lineCap='round'; for(let k=0;k<12;k++){ const a=k*Math.PI/6; c.beginPath(); c.moveTo(P[2]+165+Math.cos(a)*84,520+Math.sin(a)*84); c.lineTo(P[2]+165+Math.cos(a)*112,520+Math.sin(a)*112); c.stroke(); } c.lineCap='butt';
      tab.maj(); return; }
    if(T>=q2){ const enR=T>=r2, nL=enR?nbDitGS(T,C4):0; pieceLG(c,enR?nL/5:0,{ySol:690}); tableLG(c,-130,820,YT);
      cartonLG(c,CART[0],CART[1],CART[2],CART[3],enR?douxE(entreE(T,r2+.2,r2+1)):0);
      /* les lampes sortent du carton et montent au plafond ; deux ampoules volent dans chacune */
      for(let k=0;k<5;k++){ if(!enR) break; const t0=FS[k]-.7, u=douxE(entreE(T,t0,t0+.8)); if(u<=0) continue; const ux=douxE(entreE(T,t0+.25,t0+.8)), uy=douxE(entreE(T,t0,t0+.65)), x=CART[0]+(XL(k)-CART[0])*ux, y=CART[1]-CART[3]*.6+(YL-(CART[1]-CART[3]*.6))*uy; /* elle sort tout droit du carton, puis glisse : jamais sur les ampoules */
        const on=T>=C4[k]-.1?allume(T,C4[k]):0, dans=[0,1].map(j=>entreE(T,FS[k]+(1-j)*.15,FS[k]+.95-j*.15));
        /* tant qu'elle n'est pas sortie, on ne voit que ce qui dépasse du carton */ c.save(); if(u<1){ c.beginPath(); c.rect(-200,-200,1456,200+CART[1]-CART[3]); c.clip(); }
        lampeLG(c,x,u>=1?-20:y-40,y,WL,{on:[on,on],zb:dans.map(v=>v>=1?1:0),l:T>=C4[k]-.1&&T<C4[k]+1?.9:0}); c.restore(); }
      for(let i=0;i<10;i++){ const k=Math.floor(i/2), j=i%2; let x=BX(i), y=YT-RA*1.4, v=0;
        if(enR){ v=douxE(entreE(T,FS[k]+(1-j)*.15,FS[k]+.95-j*.15)); if(v>=1) continue; const tx=XL(k)+(j?1:-1)*WL*.2, ty=YL+WL*.42+WL*.15*1.25; x+=(tx-x)*v-(k===4?500*v*(1-v)*(1-v):0); /* la dernière paire contourne le rabat du carton */ y+=(ty-y)*v-80*Math.sin(Math.PI*v); }
        ampouleLG(c,x,y,RA,{culotBas:v<.5,hl:1.32,l:enR&&T>=FS[k]-.6&&v<=0?.9:!enR&&T>=t10-.1&&T<t2m-.3?.8:0,z:enR?1:Math.min(1,entreE(T,t10-.6+i*.05,t10-.4+i*.05))}); }
      if(enR&&T>=tReste2-.1&&T<tDeuxF-.3) for(const i of [8,9]) ampouleLG(c,BX(i),YT-RA*1.4,RA,{culotBas:true,alpha:.55,hl:1.32,l:.9});
      /* la bulle « 10 » s'efface quand les ampoules quittent la table : aucune ne passe derrière elle */ if(T>=t10&&T<FS[0]-.6) bulleNbGS(c,218,436,10,{r:56,z:enR?1-entreE(T,FS[0]-.9,FS[0]-.6):zoomB(T,t10,.4),coul:'#e8590c'});
      if(!enR&&T>=tCombQ2) demandeCT(c,CL[0],CL[1],CL[2],zoomB(T,tCombQ2,.4));
      if(nL) bulleNbGS(c,CL[0],CL[1],nL,{r:CL[2],z:zoomB(T,C4[nL-1],.4),lueur:nL===5&&T<tAvec4-.3?1:0});
      if(enR){ if(T>=tDeuxF) bulleNbGS(c,GL[0],GL[1],2,{r:GL[2],z:zoomB(T,tDeuxF,.4),coul:GRIS}); else if(T>=tAvec4) bulleNbGS(c,GL[0],GL[1],4,{r:GL[2],z:zoomB(T,tAvec4,.4),coul:GRIS}); }
      tab.maj(); return; }
    if(T>=q1){ const enR=T>=r1, nb=enR?nbDitGS(T,N3):0, lit=enR?L3.filter(t=>T>=t-.1).length:0; pieceLG(c,enR?lit/4:0,{cuisine:true});
      for(let k=0;k<4;k++){ const u=enR&&T>=L3[k]-.15?allume(T,L3[k]):0, zb=enR?[1,1]:[0,1].map(j=>T>=t2q-.3+k*.12+j*.06?1:0);
        lampeLG(c,XQ(k),-20,YQ,WQ,{on:[u,u],zb,z:enR?1:zoom(T,t4q-.5+k*.15,.3),l:enR&&(T>=L3[k]-.15&&T<L3[k]+1||T>=tQ4-.1&&T<tS6-.3)?.85:0});
        if(enR&&k===3&&T>=tOub-.2){ c.strokeStyle='#e03131'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.ellipse(XQ(3),YQ+54,99,88,0,0,7); c.stroke(); c.setLineDash([]); } }
      if(!enR&&T>=tCombQ1) demandeCT(c,CQ[0],CQ[1],CQ[2],zoomB(T,tCombQ1,.4));
      if(nb) bulleNbGS(c,CQ[0],CQ[1],2*nb,{r:CQ[2],z:zoomB(T,T>=tH2?tH2:N3[nb-1],.4),lueur:nb===4&&T>=N3[3]-.1&&T<tQ4-.3?1:0});
      if(enR){ if(T>=tS6) bulleNbGS(c,GQ[0],GQ[1],6,{r:GQ[2],z:zoomB(T,tS6,.4),coul:GRIS}); else if(T>=tQ4) bulleNbGS(c,GQ[0],GQ[1],4,{r:GQ[2],z:zoomB(T,tQ4,.4),coul:GRIS}); }
      tab.maj(); return; }
    if(T>=s1){ /* trois lampes, deux ampoules dans chacune ; elles s'allument lampe après lampe */ const enS2=T>=s2, lit=enS2?3:L1.filter(t=>T>=t-.1).length; pieceLG(c,lit/3);
      samirLG(c,955,700,1.3,.3);
      for(let k=0;k<3;k++){ const u=enS2?1:T>=L1[k]-.15?allume(T,L1[k]):0, zb=enS2?[1,1]:[0,1].map(j=>T>=tDeuxA-.3+k*.15+j*.07?1:0);
        const l=enS2?(T>=tLamp2-.1+k*.35&&T<t3p+.8?.9:T>=tAmpP-.1&&T<tAmpP+1.6||T>=tAmpP2-.1?.7:0):(T>=L1[k]-.15&&T<L1[k]+1||k===0&&T>=tChaque-.1&&T<tDeuxA+.8?.85:0);
        lampeLG(c,X1(k),-40,Y1,W1,{on:[u,u],zb,z:enS2?1:zoom(T,tPose-.3+k*.2,.3),l}); }
      const nb=enS2?3:nbDitGS(T,N1); if(nb) bulleNbGS(c,X1(1),500,2*nb,{r:84,z:enS2?1:zoomB(T,nb===3&&T>=tSix2?tSix2:N1[nb-1],.4),lueur:!enS2&&nb===3&&T>=tSix2-.1||enS2&&(T>=tAmpP-.1&&T<tAmpP+1.6||T>=tAmpP2-.1)?1:0});
      if(enS2&&T>=t3p&&T<tAmpP-.2){ bulleNbGS(c,X1(0),500,3,{r:70,z:zoomB(T,t3p,.4),coul:GRIS}); croixLG(c,X1(0),500,46,zoom(T,tMais,.4)); }
      tab.maj(); return; }
    /* l'accroche : la maison en travaux, un peu sombre ; l'escabeau, le fil sans lampe, la prise, le tableau électrique ; Samir, une ampoule à la main */
    pieceLG(c,.25,{travaux:true}); escabeauLG(c,640,640,330);
    c.strokeStyle='#343a40'; c.lineWidth=4; c.beginPath(); c.moveTo(420,-40); c.lineTo(420,170); c.stroke();
    if(T>=tLampes0-.2) lampeLG(c,420,-40,170,200,{nb:0,z:zoom(T,tLampes0-.2,.4),l:T<tPrises-.1?.9:0}); else { c.fillStyle='#343a40'; c.beginPath(); c.roundRect(406,166,28,24,5); c.fill(); }
    haloCT(c,190,470,70,70,T>=tPrises-.1&&T<tAtt-1?1:0); c.fillStyle='#f8f9fa'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(150,430,80,80,14); c.fill(); c.stroke(); c.fillStyle='#495057'; for(const g of [-1,1]){ c.beginPath(); c.arc(190+g*16,470,7,0,7); c.fill(); }
    haloCT(c,120,250,110,120,T>=tAtt-.2&&T<tAmp0-.4?1:0); c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(40,150,160,200,12); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.strokeStyle='#212529'; c.lineWidth=5; c.beginPath(); c.moveTo(120,186); c.lineTo(176,290); c.lineTo(64,290); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(126,212); c.lineTo(104,256); c.lineTo(122,256); c.lineTo(112,282); c.lineTo(140,240); c.lineTo(122,240); c.closePath(); c.fill();
    samirLG(c,870,690,1.38,.85,(hx,hy)=>ampouleLG(c,hx,hy-40,30,{culotBas:true,on:T>=tAmp0-.2?1:0,l:T>=tAmp0-.2?.8:0}));
    tab.maj(); }

  const E=`…${NBSP}?`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:2,phrase:phraseCT(`💡 ${E}`,[tCombQ1,tCombQ1+.6]),pause:phraseCT('👉',[tCompteQ]),
      choix:[[mainsSvgGS(6),mq1('six')],[mainsSvgGS(4),mq1('quatre',2)],[mainsSvgGS(8),mq1('huit')]],reponse:phraseCT(`💡${NBSP}${NBSP}8`,[N3[3]])}),
    question({qc:'04-question',rc:'04b-reponse',bonne:1,phrase:phraseCT(`LAMPE ${E}`,[tCombQ2,tCombQ2+.6]),pause:phraseCT('👉',[tMets]),
      choix:[[lampeSvgLG(2),mq2('deux',3)],[lampeSvgLG(5),mq2('cinq')],[lampeSvgLG(4),mq2('quatre')]],reponse:phraseCT(`LAMPE${NBSP}${NBSP}5`,[C4[4]])})];
  /* la miniature : trois lampes au plafond, deux ampoules dans chacune (aucune réponse) */
  const lpM=x=>`<g transform="translate(${x} 0)"><path d="M0 0 V110" stroke="#343a40" stroke-width="6"/><circle cx="-42" cy="230" r="34" fill="#ffe066" stroke="#e8a400" stroke-width="5"/><circle cx="42" cy="230" r="34" fill="#ffe066" stroke="#e8a400" stroke-width="5"/><path d="M-38 110 H38 L105 200 H-105 Z" fill="#20c997" stroke="#343a40" stroke-width="6"/></g>`;
  miniPaysageGS(outils,s1+3,`Combien d’ampoules${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="920" height="442" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#fff3d6"/><circle cx="210" cy="192" r="128" fill="rgba(255,236,153,.7)"/><circle cx="500" cy="192" r="128" fill="rgba(255,236,153,.7)"/><circle cx="790" cy="192" r="128" fill="rgba(255,236,153,.7)"/>${lpM(210)+lpM(500)+lpM(790)}<path d="M0 420 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#c0803e"/></svg></div>`);
  const LAMPE_ICONE=`<svg width="62" height="58" viewBox="0 0 86 80" style="vertical-align:-8px"><path d="M43 0 V14" stroke="#343a40" stroke-width="4"/><path d="M33 14 H53 L78 46 H8 Z" fill="#20c997" stroke="#343a40" stroke-width="4"/><circle cx="29" cy="60" r="12" fill="#f1f3f5" stroke="#868e96" stroke-width="3"/><circle cx="57" cy="60" r="12" fill="#f1f3f5" stroke="#868e96" stroke-width="3"/></svg>`;
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); /* l'icône de la question 2 : la lampe verte dessinée, pas l'emoji */ for(const sp of document.querySelectorAll('.mot')) if(sp.textContent.startsWith('LAMPE')) sp.innerHTML=LAMPE_ICONE+sp.textContent.slice(5); if(T>=q1&&T<ap&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:"Les lampes de l'électricien",ceinture:1,finTitre,groupes:[],finClip:'06-abonne',cuts:[finTitre,s1,s2,q1,r1,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
