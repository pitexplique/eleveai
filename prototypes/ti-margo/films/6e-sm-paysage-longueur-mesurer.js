/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 02 : « Mesurer une longueur » (aire_longueur_mesurer), ceinture verte, 23/12/2026.
   Voix : manim/voix/6e-longueur-mesurer.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Nora, biologiste marine à La Réunion (le seul lieu nommé des 30 films), suit les tortues vertes : l'unité raisonnable,
   le zéro au bout de l'objet (5,4 cm = 54 mm), la règle cassée (8,6 − 3 = 5,6 cm).
   Q1 → B (7,3 − 2 = 5,3 cm) ; piège : unité raisonnable ; Q2 → C (œuf de 4 cm) ; défi : 18,2 − 1,5 = 16,7 cm = 167 mm.
   ⛔ Règles JUSTES (alVerifier) : 140 px/cm aux écrans de méthode, 90 px/cm en Q1, 60 px/cm en Q2, 42 px/cm au défi ; vrais millimètres.
   Pendant une question, x < 512. Dessins propres à ce film : préfixe smA.
   ============================================================ */
/* La règle graduée en bois : X(v) = x0 + v × pas (v en cm) ; corps de a à b ; traits des mm, des demi-cm, des cm ; casse = bord gauche cassé */
function smARegle(c,{x0,pas,a,b,y,h=90,fs=36,casse=false,u=1,nums=true}){ const X=v=>x0+v*pas; if(u<=0) return X;
  c.save(); c.globalAlpha=Math.min(1,u); const g=X(a), w=X(b)-g;
  c.fillStyle='#f4d58d'; c.strokeStyle='#a17a2c'; c.lineWidth=4; c.beginPath();
  if(casse){ c.moveTo(g,y); c.lineTo(g+w,y); c.lineTo(g+w,y+h); c.lineTo(g,y+h); c.lineTo(g+12,y+h*.72); c.lineTo(g-4,y+h*.48); c.lineTo(g+10,y+h*.24); c.closePath(); }
  else c.roundRect(g,y,w,h,6);
  c.fill(); c.stroke(); c.strokeStyle='#3b2a10'; c.lineCap='butt';
  for(let i=Math.ceil(a*10-1e-9);i<=Math.floor(b*10+1e-9);i++){ const xx=X(i/10); if(xx<g+3||xx>g+w-3) continue; const cm=i%10===0, demi=i%5===0;
    c.lineWidth=cm?4:(demi?3:2); c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+(cm?h*.44:(demi?h*.32:h*.2))); c.stroke(); }
  if(nums){ c.fillStyle='#3b2a10'; c.font=`800 ${fs}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='alphabetic';
    for(let v=Math.ceil(a);v<=Math.floor(b);v++){ const xx=X(v); if(xx-g<fs*.35||g+w-xx<fs*.35) continue; c.fillText(String(v),xx,y+h-10); } }
  c.restore(); return X; }
/* Une tortue verte vue de dessus, tête à droite. mode 'corps' : de la queue (x1) au bout du nez (x2) ; mode 'carapace' : la carapace seule de x1 à x2 */
function smATortue(c,x1,x2,yc,{mode='corps',ratio=.62,T=0,alpha=1,nag=1}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha;
  /* corps : la queue (ca − 0,1 cl) est en x1, le bout du nez (cb + 0,215 cl) en x2 */
  let ca,cb; if(mode==='corps'){ const cl0=(x2-x1)/1.315; ca=x1+cl0*.1; cb=ca+cl0; } else { ca=x1; cb=x2; }
  const cl=cb-ca, H=cl*ratio, cx=(ca+cb)/2, nage=Math.sin(T*2)*.08;
  c.fillStyle='#8fbc5a'; c.strokeStyle='#3d5a1e'; c.lineWidth=Math.max(2,cl*.012);
  for(const [fx,sy,lx,ly,a] of [[ca+cl*.68,-1,cl*.34*nag,H*.28*nag,-.55-nage],[ca+cl*.68,1,cl*.34*nag,H*.28*nag,.55+nage],[ca+cl*.14,-1,cl*.16*nag,H*.16*nag,.5],[ca+cl*.14,1,cl*.16*nag,H*.16*nag,-.5]]){
    c.save(); c.translate(fx,yc+sy*H*.38); c.rotate(a); c.beginPath(); c.ellipse(-lx*.2,sy*ly*.9,lx*.55,ly*.55,0,0,7); c.fill(); c.stroke(); c.restore(); }
  c.lineJoin='round'; { const lw=c.lineWidth; c.beginPath(); c.moveTo(ca+cl*.02,yc-cl*.02); c.lineTo(ca-cl*.1+lw,yc); c.lineTo(ca+cl*.02,yc+cl*.02); c.closePath(); c.fill(); c.stroke(); }
  const hx=cb+cl*.1, hr=cl*.1; c.beginPath(); c.ellipse(hx,yc,hr*1.15,hr*.85,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(hx+hr*.5,yc-hr*.42,Math.max(2,hr*.13),0,7); c.arc(hx+hr*.5,yc+hr*.42,Math.max(2,hr*.13),0,7); c.fill();
  c.fillStyle='#6b7f2a'; c.strokeStyle='#3d4a12'; c.lineWidth=Math.max(3,cl*.016); c.beginPath(); c.ellipse(cx,yc,cl/2,H/2,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#c5d86d'; c.lineWidth=Math.max(2,cl*.01);
  for(const k of [-.25,0,.25]){ const xx=cx+k*cl; c.beginPath(); c.moveTo(xx-cl*.1,yc); c.lineTo(xx-cl*.05,yc-H*.18); c.lineTo(xx+cl*.05,yc-H*.18); c.lineTo(xx+cl*.1,yc); c.lineTo(xx+cl*.05,yc+H*.18); c.lineTo(xx-cl*.05,yc+H*.18); c.closePath(); c.stroke(); }
  for(const k of [-.32,-.1,.12,.32]) for(const s of [-1,1]){ const xx=cx+k*cl; c.beginPath(); c.moveTo(xx,yc+s*H*.2); c.lineTo(xx+cl*.02,yc+s*H*.44); c.stroke(); }
  c.restore(); }
/* Nora, biologiste marine : polo turquoise, casquette, short beige, mètre ruban jaune à la main */
function smANora(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'queue',haut:'#1098ad',bas:'#c8a96e',chaussures:'#495057',bras,T,
  tete:c=>{ c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(-22,-226,9,0,7); c.fill(); c.fillStyle='#1098ad'; c.font='800 10px "Segoe UI"'; c.textAlign='center'; c.fillText('🐢',-22,-222);
    c.fillStyle='#e03131'; c.strokeStyle='#8b1a1a'; c.lineWidth=3; c.beginPath(); c.arc(0,-306,37,Math.PI*1.05,Math.PI*1.95); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.roundRect(-4,-316,58,10,5); c.fill(); c.stroke(); },
  outil:(c,x,y)=>{ c.fillStyle='#fab005'; c.strokeStyle='#a35f00'; c.lineWidth=3; c.beginPath(); c.roundRect(x-4,y-18,30,30,7); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.fillRect(x+10,y+12,8,62); c.strokeStyle='#495057'; c.lineWidth=1.5; for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(x+10,y+18+k*10); c.lineTo(x+15,y+18+k*10); c.stroke(); } }}); }
/* La plage : la mer (y1 → y2) puis le sable (y2 → 725), de xa à xb */
function smAPlage(c,xa,xb,y1,y2,T=0,yb=725){ c.fillStyle='#1971c2'; c.fillRect(xa,y1,xb-xa,y2-y1); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4;
  for(let yy=y1+28;yy<y2-10;yy+=36){ c.beginPath(); for(let xx=xa;xx<=xb;xx+=20) c.lineTo(xx,yy+Math.sin(xx*.04+T*1.5+yy)*5); c.stroke(); }
  c.fillStyle='#e9d8a6'; c.fillRect(xa,y2,xb-xa,yb-y2); c.fillStyle='rgba(161,122,44,.35)'; for(let k=0;k<26;k++){ c.beginPath(); c.arc(xa+((k*137)%(xb-xa)),y2+12+((k*53)%Math.max(1,yb-y2-24)),3,0,7); c.fill(); } }
/* Un œuf de tortue (presque rond, blanc) : centre (x, y), diamètre d */
function smAOeuf(c,x,y,d){ c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=Math.max(2,d*.02); c.beginPath(); c.ellipse(x,y,d/2,d*.48,0,0,7); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.ellipse(x-d*.16,y-d*.16,d*.1,d*.07,-.6,0,7); c.fill(); }
/* Un trait de lecture en pointillé : de l'objet jusqu'à la graduation */
function smALecture(c,x,y1,y2,coul=AL_TOTAL,u=1){ if(u<=0) return; c.save(); c.globalAlpha=Math.min(1,u); c.strokeStyle=coul; c.lineWidth=4; c.setLineDash([10,8]);
  c.beginPath(); c.moveTo(x,y1); c.lineTo(x,y2); c.stroke(); c.setLineDash([]); c.restore(); }

FILMS['longueur-mesurer']=function(outils){
  const DUR={'00-garde':10.94,'01-situation':13.22,'02-unite':17.845,'03-regle':21.015,'04-sans-zero':13.55,'05-question':25.935,'05b-reponse':12.65,
    '06-piege':16.015,'07-question':17.585,'07b-reponse':16.73,'08-defi':17.835,'08b-correction':14.785,'09-finale':13.755,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, BL=AL_BAR_T, N='\u00a0';
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  const k1=140, k2=90, k3=60, k4=42;
  alVerifier(k1,[[5.4*k1,5.4,'bébé 5,4 cm'],[5.6*k1,5.6,'bébé 5,6 cm']],'nora méthode'); alVerifier(k2,[[(7.3-2)*k2,5.3,'Q1 bébé 5,3 cm']],'nora Q1');
  alVerifier(k3,[[4*k3,4,'œuf 4 cm']],'nora Q2'); alVerifier(k4,[[(18.2-1.5)*k4,16.7,'carapace 16,7 cm']],'nora défi');

  { const css=document.createElement('style'); css.textContent='body #carte .q{font-size:36px!important;margin-left:-12px!important;margin-right:-12px!important;}'; document.head.append(css); }
  const film=filmAlgebreP(outils,{ DUR, titre:'Mesurer une longueur', ceinture:3,
    mini:'5,4 cm :<br>combien de mm ?', tMini:S=>S.e2+10.5,
    questions:[
      { choix:['7,3 cm','5,3 cm','9,3 cm'], bonne:1, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Nora mesure un bébé tortue'),d('avec une règle cassée.'),d('Il commence à la graduation 2,'),d('et finit à la graduation 7,3.'),d('Combien mesure-t-il ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('J’enlève le début :',r(2),r(3),r(4),r(4)),ph('7,3 − 2 = 5,3 cm.',r(5),r(6),r(7),r(8),r(8),r(9))]; } },
      { choix:['l’œuf mesure 4 m','la plage mesure 600 mm','l’œuf mesure 4 cm'].map(s=>`<span class="long">${s}</span>`), bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); return [d('Quelle phrase'),d('est raisonnable ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('Un œuf de tortue est grand',r(2),r(3),r(4),r(5),r(6),r(7)),ph('comme une balle',r(8),r(9),r(10)),ph('de ping\u2011pong : 4 cm.',r(11),r(12),r(12),r(13),r(13))]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const kf=i=>K('09-finale',i);
        alProg(c,[[kf(8),'✓ une unité raisonnable']],T,528,190,56,JA);
        alProg(c,[[kf(13),'✓ le zéro'],[kf(15),'✓ le zéro au bout de l’objet']],T,528,290,56,OK);
        alProg(c,[[kf(19),'✓ sinon : la fin'],[kf(21),'✓ sinon : la fin − le début']],T,528,390,56,BL);
        alProg(c,[[kf(29),'✓ les mm'],[kf(32),'✓ les mm entre les cm']],T,528,490,56,AL_BLANC);
        if(T>=kf(29)) smARegle(c,{x0:528-200,pas:200,a:-.2,b:2.2,y:570,h:110,fs:40,u:ap(T,kf(29),.5)});
        return; }
      if(T>=S.co){ /* correction : 18,2 − 1,5 = 16,7 cm = 167 mm */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        rsLigne(c,T,[{s:'18,2',t:kc(1)},{s:'−',t:kc(2)},{s:'1,5',t:kc(3)},{s:'=',t:kc(4)},{s:N},{s:'16,7 cm',t:kc(4),coul:OK}],528,215,90);
        rsLigne(c,T,[{s:'1 cm',t:kc(6),coul:BL},{s:'=',t:kc(8)},{s:'10 mm',t:kc(9),coul:BL}],528,375,80);
        rsLigne(c,T,[{s:'16,7 cm',t:kc(11)},{s:'=',t:kc(13)},{s:N},{s:'167 mm',t:kc(14),coul:OK}],528,535,90);
        return; }
      if(T>=S.de){ /* le défi : la carapace d'une jeune tortue sur la règle, de 1,5 à 18,2 */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i), x0=30-.6*k4, yR=485;
        c.fillStyle='#e9d8a6'; c.fillRect(960,700,200,25); smANora(c,1062,705,1.05,T,'bas');
        const X=smARegle(c,{x0,pas:k4,a:.6,b:19.7,y:yR,h:80,fs:26,u:ap(T,kd(6),.5)});
        if(T>=kd(8)) smATortue(c,X(1.5),X(18.2),330,{mode:'carapace',ratio:.3,nag:.5,T,alpha:ap(T,kd(8),.5)});
        if(T>=kd(14)){ smALecture(c,X(1.5),180,yR,JA,ap(T,kd(14),.4)); etiqCraie(c,'début : 1,5',X(1.5)+80,145,44*zz(T,kd(14)),JA); }
        if(T>=kd(19)){ smALecture(c,X(18.2),180,yR,OK,ap(T,kd(19),.4)); etiqCraie(c,'fin : 18,2',X(18.2)-35,145,44*zz(T,kd(19)),OK); }
        if(T>=kd(24)) etiqCraie(c,T>=kd(27)?'? cm, puis ? mm':'? cm',455,145,42*zz(T,kd(24)),AL_BLANC);
        return; }
      if(T>=S.q2){ /* question 2 : l'œuf, la plage de ponte ; réponse : l'œuf de 4 cm, à l'échelle, et la balle de ping-pong */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i);
        if(T<S.r2){ smAPlage(c,-99,512,430,560,T); smANora(c,40,705,1.0,T,'montre');
          c.fillStyle='#c9a86a'; c.beginPath(); c.ellipse(330,650,150,46,0,0,7); c.fill();
          for(const [x,y] of [[270,640],[310,628],[350,640],[390,630],[300,664],[345,668],[385,660]]) smAOeuf(c,x,y,40);
          if(T>=kq(6)) etiqCraie(c,'œufs de tortue',300,380,44*zz(T,kq(6)),AL_BLANC);
          if(T>=kq(14)) etiqCraie(c,'la plage de ponte',230,300,50*zz(T,kq(14)),JA);
          return; }
        const X=smARegle(c,{x0:-60,pas:k3,a:-.3,b:4.3,y:350,h:80,fs:32});
        smAOeuf(c,X(2),225,4*k3); smALecture(c,X(0),225,350,JA); smALecture(c,X(4),225,350,JA);
        if(T>=kr(10)){ const u=ap(T,kr(10),.4); c.save(); c.globalAlpha=u; c.fillStyle='#ffa94d'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.arc(360,225,2*k3,0,7); c.fill(); c.stroke();
          c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.ellipse(320,180,24,14,-.6,0,7); c.fill(); c.restore(); etiqCraie(c,'ping-pong',360,225,34,AL_BLANC); }
        if(T>=kr(13)) etiqCraie(c,'4 cm',X(2),55,62*zz(T,kr(13)),OK);
        if(T>=kr(15)) rsLigne(c,T,[{s:'4 m',t:kr(18),coul:RO},{s:':',t:kr(21)},{s:'2 lits !',t:kr(26),coul:RO}],206,510,56);
        if(T>=kr(27)) rsLigne(c,T,[{s:'600 mm',t:kr(28),coul:RO},{s:'=',t:kr(30)},{s:'60 cm',t:kr(31),coul:RO}],206,600,56);
        if(T>=kr(35)) etiqCraie(c,'une plage minuscule !',206,680,48*zz(T,kr(35)),RO);
        return; }
      if(T>=S.pi){ /* le piège : l'unité doit aller avec l'objet */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        if(T>=kp(3)) etiqCraie(c,'l’unité va avec l’objet',528,170,56*zz(T,kp(3)),JA);
        if(T>=kp(8)) smATortue(c,90,440,320,{mode:'corps',ratio:.55,T,alpha:ap(T,kp(8),.4)});
        if(T>=kp(11)){ rsLigne(c,T,[{s:'1 km ?',t:kp(11),coul:RO}],265,480,62); if(T>=kp(20)) ecrire(c,'✗',400,480,70,RO); }
        if(T>=kp(15)){ c.save(); c.globalAlpha=ap(T,kp(15),.4); c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(600,260,460,150,20); c.fill();
          c.fillStyle='#e9d8a6'; c.beginPath(); c.ellipse(1000,330,46,30,0,0,7); c.fill(); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(1000,318,16,0,7); c.fill();
          c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,10]); c.beginPath(); c.moveTo(640,370); c.quadraticCurveTo(800,270,950,330); c.stroke(); c.setLineDash([]); c.restore(); }
        if(T>=kp(17)){ rsLigne(c,T,[{s:'2 000 cm ?'.replace(/ /g,' '),t:kp(17),coul:RO}],810,480,62); if(T>=kp(20)) ecrire(c,'✗',1040,480,70,RO); }
        if(T>=kp(20)) ecrire(c,'Impossible !',528,570,62*zz(T,kp(20)),RO);
        if(T>=kp(27)) etiqCraie(c,'est-ce raisonnable ?',528,660,54*zz(T,kp(27)),OK);
        return; }
      if(T>=S.q1){ /* question 1 : un bébé tortue sur la règle cassée, de 2 à 7,3 */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i), x0=-80-1.4*k2, yR=300;
        const X=smARegle(c,{x0,pas:k2,a:1.4,b:7.9,y:yR,h:86,fs:34,casse:true});
        smATortue(c,X(2),X(7.3),165,{mode:'corps',ratio:.42,T});
        if(T>=kq(15)) smALecture(c,X(2),110,yR,JA,ap(T,kq(15),.4));
        if(T>=kq(21)) smALecture(c,X(7.3),110,yR,OK,ap(T,kq(21),.4));
        if(T<S.r1){ c.fillStyle='#e9d8a6'; c.fillRect(-110,700,330,25); smANora(c,20,705,.75,T,'montre');
          if(T>=kq(15)) etiqCraie(c,'début : 2',330,470,52*zz(T,kq(15)),JA);
          if(T>=kq(21)) etiqCraie(c,'fin : 7,3',330,550,52*zz(T,kq(21)),OK);
          if(T>=kq(23)) etiqCraie(c,'? cm',330,635,56*zz(T,kq(23)),AL_BLANC);
          return; }
        rsLigne(c,T,[{s:'7,3',t:kr(5)},{s:'−',t:kr(6)},{s:'2',t:kr(7)},{s:'=',t:kr(8)},{s:'5,3 cm',t:kr(8),coul:OK}],206,470,60);
        if(T>=kr(10)) rsLigne(c,T,[{s:'A :',t:kr(10),coul:RO},{s:'la fin seulement',t:kr(12),coul:RO},{s:'✗',t:kr(14),coul:RO}],206,565,48);
        if(T>=kr(15)) rsLigne(c,T,[{s:'C :',t:kr(15),coul:RO},{s:'7,3 + 2',t:kr(16),coul:RO},{s:'✗',t:kr(20),coul:RO}],206,650,50);
        return; }
      if(T>=S.e3){ /* la règle cassée : de 3 à 8,6 → 8,6 − 3 = 5,6 cm */
        const kz=i=>K('04-sans-zero',i), x0=40-2.4*k1, yR=380;
        const X=smARegle(c,{x0,pas:k1,a:2.4,b:9.3,y:yR,h:96,fs:38,casse:true,u:ap(T,S.e3+.1,.5)});
        if(T>=kz(5)) etiqCraie(c,'pas de zéro !',200,545,52*zz(T,kz(5)),RO);
        if(T>=kz(9)) smATortue(c,X(3),X(8.6),220,{mode:'corps',ratio:.32,nag:.85,T,alpha:ap(T,kz(9),.4)});
        if(T>=kz(12)||T>=kz(20)) smALecture(c,X(3),110,yR,JA,ap(T,kz(12),.4));
        if(T>=kz(15)) smALecture(c,X(8.6),110,yR,OK,ap(T,kz(15),.4));
        if(T>=kz(20)) etiqCraie(c,'3',X(3),90,50*zz(T,kz(20)),JA);
        if(T>=kz(22)) etiqCraie(c,'8,6',X(8.6),90,50*zz(T,kz(22)),OK);
        rsLigne(c,T,[{s:'8,6',t:kz(22)},{s:'−',t:kz(23)},{s:'3',t:kz(24)},{s:'=',t:kz(25)},{s:'5,6 cm',t:kz(25),coul:OK}],680,645,80);
        return; }
      if(T>=S.e2){ /* la règle : le zéro au bout ; le bébé de 0 à 5,4 ; 10 petits traits = les mm ; 5,4 cm = 54 mm */
        const kr=i=>K('03-regle',i), x0=90, yR=400;
        const X=smARegle(c,{x0,pas:k1,a:-.35,b:6.9,y:yR,h:100,fs:40});
        if(T>=kr(5)&&T<kr(13)){ c.strokeStyle=JA; c.lineWidth=6; c.beginPath(); c.arc(X(0),yR+70,30,0,7); c.stroke(); etiqCraie(c,'le zéro',X(0)+40,yR-60,50*zz(T,kr(5)),JA); }
        if(T>=kr(13)) smATortue(c,X(0),X(5.4),232,{mode:'corps',ratio:.36,nag:.85,T,alpha:ap(T,kr(13),.4)});
        if(T>=kr(18)) smALecture(c,X(0),110,yR,JA,ap(T,kr(18),.4));
        if(T>=kr(20)) smALecture(c,X(5.4),110,yR,OK,ap(T,kr(20),.4));
        if(T>=kr(23)) etiqCraie(c,'5,4 cm',X(5.4)+150,110,56*zz(T,kr(23)),OK);
        if(T>=kr(25)){ const u=ap(T,kr(25),.5); c.save(); c.globalAlpha=u; c.strokeStyle=AL_ECART; c.lineWidth=6; c.strokeRect(X(5)-6,yR-8,X(6)-X(5)+12,64); c.restore(); }
        if(T>=kr(31)) etiqCraie(c,T>=kr(35)?'10 petits traits : les mm':'10 petits traits',528,600,52*zz(T,kr(31)),AL_ECART);
        if(T>=kr(36)) rsLigne(c,T,[{s:'5,4 cm',t:kr(36)},{s:'=',t:kr(38)},{s:'54 mm',t:kr(39),coul:OK}],528,690,62);
        return; }
      if(T>=S.e1){ /* chaque longueur a son unité : 1 m, 5 cm, 3 mm, 2 000 km */
        const ku=i=>K('02-unite',i);
        if(T>=ku(5)){ smATortue(c,40,400,170,{mode:'carapace',ratio:.5,T,alpha:ap(T,ku(5),.4)}); }
        if(T>=ku(9)) etiqCraie(c,'carapace : 1 m',240,345,52*zz(T,ku(9)),JA);
        if(T>=ku(11)){ smAPlage(c,580,1100,50,190,T,300); smATortue(c,790,890,248,{mode:'corps',ratio:.62,T,alpha:ap(T,ku(11),.4)}); }
        if(T>=ku(17)) etiqCraie(c,'bébé : 5 cm',840,345,52*zz(T,ku(17)),JA);
        if(T>=ku(19)){ const u=ap(T,ku(19),.4); c.save(); c.globalAlpha=u; c.fillStyle='#6b7f2a'; c.strokeStyle='#c5d86d'; c.lineWidth=5;
          c.beginPath(); for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.lineTo(160+Math.cos(a)*90,520+Math.sin(a)*70); } c.closePath(); c.fill(); c.stroke();
          c.fillStyle='#4b5a1a'; c.fillRect(300,505,180,30); c.strokeStyle='#c5d86d'; c.strokeRect(300,505,180,30); c.restore();
          if(T>=ku(19)) ecrire(c,'écaille',390,470,44,AL_BLANC); }
        if(T>=ku(22)) etiqCraie(c,'épaisseur : 3 mm',240,650,52*zz(T,ku(22)),JA);
        if(T>=ku(24)){ const u=ap(T,ku(24),.4); c.save(); c.globalAlpha=u; c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(580,410,520,180,20); c.fill();
          c.fillStyle='#e9d8a6'; c.beginPath(); c.ellipse(1030,500,48,32,0,0,7); c.fill(); c.fillStyle='#2f9e44'; c.beginPath(); c.arc(1030,488,16,0,7); c.fill();
          c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,10]); c.beginPath(); c.moveTo(620,550); c.quadraticCurveTo(820,420,980,500); c.stroke(); c.setLineDash([]);
          smATortue(c,610,690,550,{mode:'corps',ratio:.62,T}); c.restore(); }
        if(T>=ku(32)) etiqCraie(c,'voyage : '+'2 000 km'.replace(/ /g,' '),840,650,52*zz(T,ku(32)),JA);
        return; }
      if(T>=S.sit-.35){ /* Nora sur la plage, les tortues vertes, la carapace, les bébés, la distance */
        const ks=i=>K('01-situation',i);
        smAPlage(c,-99,1139,380,540,T);
        smANora(c,100,705,1.25,T,T>=ks(17)&&T<ks(26)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'biologiste marine',560,80,56*zz(T,ks(6)),JA);
        if(T>=ks(10)) etiqCraie(c,'La Réunion',560,165,50*zz(T,ks(10)),AL_BLANC);
        if(T>=ks(14)){ smATortue(c,360,700,585,{mode:'carapace',ratio:.42,T,alpha:ap(T,ks(14),.5)}); etiqCraie(c,'tortues vertes',560,250,50*zz(T,ks(14)),OK); }
        if(T>=ks(19)) rsCote(c,360,700,455,'carapace',{u:ap(T,ks(19),.4),dir:-1,ecart:42,taille:44,coul:JA});
        if(T>=ks(21)) for(const [x,y] of [[800,650],[900,610],[1000,665]]) smATortue(c,x,x+95,y,{mode:'corps',ratio:.62,T});
        if(T>=ks(21)) etiqCraie(c,'bébés',920,515,44*zz(T,ks(21)),AL_BLANC);
        if(T>=ks(26)){ c.strokeStyle='#ffd43b'; c.lineWidth=5; c.setLineDash([12,10]); c.beginPath(); c.moveTo(1050,615); c.quadraticCurveTo(1115,520,1075,410); c.stroke(); c.setLineDash([]);
          etiqCraie(c,'distance',990,345,48*zz(T,ks(26)),JA); }
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL) : dans la fin (« Entraîne-toi… »), la main gauche, levée au repos, sortait par le bord gauche de l'écran ;
     ici elle redescend près du corps, à la hanche (la main droite garde son geste, loin du cadre blanc) */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
