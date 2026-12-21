/* ============================================================
   Série Ti Margo, GRANDE SECTION — PAYSAGE 31 : « La rue de l'éboueuse » (notion « Partager et grouper », micro gs_pb_depart),
   20/12/2026. Voix (validées le 16/12) : manim/voix/margo-gs-depart-paysage.json.
   Solène est éboueuse ; dix maisons numérotées de 1 à 10 (chiffres affichés, exception voulue), un camion vert. Un arc par maison ;
   la maison d'arrivée n'est jamais comptée. 01-03 : le camion avance ; 04-05 : il recule vraiment, en marche arrière (feux blancs, bip).
   Q1 : il a avancé de trois, il est devant la maison 8 ? A 6, B 5, C 8 → B. Q2 : il a reculé de deux, il est devant la 4 ? A 4, B 2, C 6 → C.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres. Pendant une question : caméra proche, tout à gauche de la carte (x de -95 à 720).
   ============================================================ */
FILMS['depart']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':16.675,'01-envers':17.635,'02-verifier':10.665,'03-question':21.265,'03b-reponse':22.595,'04-recule':17.6,'05-question':23.87,'05b-reponse':22.385,'06-appris':13.065,'07-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.1,'01-envers':1.2,'02-verifier':1.2,'03-question':10.4,'03b-reponse':1.4,'04-recule':1.4,'05-question':10.4,'05b-reponse':1.4,'06-appris':1.4},true);
  const {clips,FIN,tab,m,question}=K, [acc,s1,s2,q1,r1,s4,q2,r2,ap,f]=K.t;

  const m0=m('00-accroche'), tSol=m0('Solène',2), tRamasse=m0('ramasse'), tPropre=m0('propre'), tNum=m0('numéro'), tUn0=m0('un',2), tDix0=m0('dix'), tCamion0=m0('camion');
  const m1=m('01-envers'), tDeux1=m1('deux'), tCinq1=m1('cinq'), tDou=m1("D'où"), tRecule1=m1('recule'), J1=[m1('Quatre'),m1('Trois')], tParti1=m1('parti',2);
  const m2=m('02-verifier'), tPars2=m2('pars'), tTrois2=m2('trois'), tDeux2=m2('deux'), J2=[m2('Quatre'),m2('Cinq')], tArrive=m2("J'arrive");
  const mq1=m('03-question'), tTroisQ=mq1('trois'), tHuitQ=mq1('huit'), tDeQ=mq1('De',2);
  const mr1=m('03b-reponse'), tParsR=mr1('pars'), tReculeR=mr1('recule'), JR1=[mr1('sept'),mr1('six'),mr1('cinq')], tPartiR=mr1('parti'), tHuitR=mr1('huit',2), tSixR=mr1('six',2), tCompte=mr1('compté');
  const m4=m('04-recule'), BIP4=[m4('Bip'),m4('bip',2),m4('bip',3)], tDeux4=m4('deux'), tSept4=m4('sept'), tEnvers4=m4("l'envers"), J4=[m4('Huit'),m4('Neuf')], tNeuf4=m4('neuf',2);
  const mq2=m('05-question'), BIPQ=[mq2('Bip'),mq2('bip',2)], tDeuxQ=mq2('deux'), tQuatreQ=mq2('quatre'), tDeQ2=mq2('De',2);
  const mr2=m('05b-reponse'), tAvR2=mr2("j'avance"), JR2=[mr2('cinq'),mr2('six')], tPartiR2=mr2('parti'), tQuatreR2=mr2('Quatre'), tEtR2=mr2('Et'), tDeuxR2=mr2('deux',3), tMauvais=mr2('mauvais');
  const mA=m('06-appris'), tPourA=mA('Pour'), tEnversA=mA("l'envers"), tAvanceA=mA('avancé'), tReculeA=mA('recule'), tReculeA2=mA('reculé'), tAvA=mA("J'avance");
  const finTitre=tSol-.2;

  /* ---------- dessins locaux (suffixe DP) ---------- */
  const MUR=['#ffc9c9','#ffec99','#b2f2bb','#a5d8ff','#d0bfff','#ffd8a8','#c3fae8','#fcc2d7','#e9ecef','#d8f5a2'], TOIT=['#c92a2a','#e8590c','#5c940d','#1864ab','#862e9c'];
  /* une maison haute de la rue ; (x, yBas) = le milieu du bas ; n = son numéro (vu = déjà dit) ; croix = elle n'aurait pas dû compter */
  function maisonDP(c,x,yBas,w,n,{vu=1,lueur=0,h=w*1.9}={}){ const hr=w*.45, x0=x-w/2, y0=yBas-h;
    /* la maison allumée : une lueur au-dessus de SON toit et son mur doré ; rien ne déborde sur les voisines (moins de .45 : seul le numéro est doré) */
    const lum=lueur>=.45; if(lum){ c.fillStyle=`rgba(255,200,30,${.5+.45*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(x0-3,y0-6); c.lineTo(x-w*.2,y0-hr-13); c.quadraticCurveTo(x,y0-hr-24,x+w*.2,y0-hr-13); c.lineTo(x0+w+3,y0-6); c.closePath(); c.fill(); }
    c.lineJoin='round'; c.fillStyle=lum?'#ffd43b':MUR[n-1]; c.strokeStyle='#495057'; c.lineWidth=3.5; c.fillRect(x0,y0,w,h); c.strokeRect(x0,y0,w,h);
    c.fillStyle=TOIT[(n-1)%5]; c.beginPath(); c.moveTo(x0-4,y0); c.lineTo(x,y0-hr); c.lineTo(x0+w+4,y0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(x-w*.18,yBas-h*.3,w*.36,h*.3,[w*.18,w*.18,0,0]); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.fillRect(x-w*.3,y0+h*.48,w*.6,h*.16); c.strokeRect(x-w*.3,y0+h*.48,w*.6,h*.16); c.beginPath(); c.moveTo(x,y0+h*.48); c.lineTo(x,y0+h*.64); c.stroke();
    const pr=w*.44, py=y0+pr+w*.1; c.fillStyle=lueur>.5?'#fff3bf':lueur>0?'#ffe066':'#fff'; c.strokeStyle=lueur>.5?'#e8590c':'#495057'; c.lineWidth=lueur>.5?5:3.5; c.beginPath(); c.arc(x,py,pr,0,7); c.fill(); c.stroke();
    if(vu){ c.fillStyle='#212529'; c.font=`900 ${Math.round(w*(n>9?.46:.64))}px "Segoe UI"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(String(n),x,py+3); } }
  /* la rue : ciel, trottoir, route */
  function rueDP(c,yB,{soleil=1}={}){ const g=c.createLinearGradient(0,-100,0,yB); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#d0ebff'); c.fillStyle=g; c.fillRect(-200,-200,1456,yB+200);
    if(soleil){ c.fillStyle='#ffe066'; c.beginPath(); c.arc(1040,78,44,0,7); c.fill(); }
    c.fillStyle='#ced4da'; c.fillRect(-200,yB,1456,34); c.fillStyle='#adb5bd'; c.fillRect(-200,yB+34,1456,6); c.fillStyle='#868e96'; c.fillRect(-200,yB+40,1456,800);
    c.strokeStyle='#f8f9fa'; c.lineWidth=7; c.setLineDash([50,36]); c.beginPath(); c.moveTo(-200,yB+232); c.lineTo(1300,yB+232); c.stroke(); c.setLineDash([]); }
  /* le camion-poubelle vert, tourné vers la droite ; (x, yR) = le milieu, sous les roues ; recule = feux blancs à l'arrière et ondes du bip */
  function camionDP(c,x,yR,s,{recule=0,T=0,bip=0,alpha=1}={}){ if(alpha<=0) return; c.save(); c.globalAlpha=alpha; c.translate(x,yR); c.scale(s,s); c.lineJoin='round'; c.strokeStyle='#1e4620'; c.lineWidth=4;
    c.fillStyle='#2f9e44'; c.beginPath(); c.roundRect(-92,-128,122,96,10); c.fill(); c.stroke(); c.fillStyle='#ffd43b'; c.fillRect(-92,-74,122,12); c.strokeRect(-92,-74,122,12);
    c.fillStyle='#1e6b2f'; c.beginPath(); c.moveTo(-92,-120); c.lineTo(-108,-100); c.lineTo(-108,-40); c.lineTo(-92,-34); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#40c057'; c.beginPath(); c.moveTo(34,-32); c.lineTo(34,-106); c.lineTo(72,-106); c.quadraticCurveTo(92,-100,94,-66); c.lineTo(94,-32); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#d0ebff'; c.beginPath(); c.moveTo(46,-96); c.lineTo(70,-96); c.quadraticCurveTo(84,-92,86,-70); c.lineTo(46,-70); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fff3bf'; c.beginPath(); c.arc(90,-46,7,0,7); c.fill(); c.stroke();
    const clig=Math.sin(T*9)>0; c.fillStyle=clig?'#ff922b':'#e8590c'; c.beginPath(); c.roundRect(50,-120,16,14,4); c.fill(); c.stroke();
    c.fillStyle='#495057'; c.fillRect(-100,-34,196,10);
    for(const w of [-58,54]){ c.fillStyle='#212529'; c.beginPath(); c.arc(w,-22,22,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(w,-22,9,0,7); c.fill(); }
    if(recule){ const on=Math.sin(T*10)>0; c.fillStyle=on?'#fff':'#dee2e6'; c.strokeStyle='#495057'; c.beginPath(); c.roundRect(-114,-62,12,18,3); c.fill(); c.stroke();
      if(on){ c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(-114,-58); c.lineTo(-170,-76); c.lineTo(-170,-28); c.lineTo(-114,-48); c.closePath(); c.fill(); } }
    if(bip>0){ c.save(); c.scale(-1,1); ondesE(c,118,-92,T,'#e8590c'); c.restore(); }
    c.restore(); }
  /* Solène : pantalon vert, gilet orange à bandes, casquette */
  function soleneDP(c,x,yBas,s,bras=0){ personneGS(c,x,yBas,s,{haut:'#2f9e44',tablier:false,cheveux:'#7a4a2a',peau:'#f1c27d',bras}); c.save(); c.translate(x,yBas); c.scale(s,s);
    c.fillStyle='#fd7e14'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-40,-286); c.lineTo(-14,-286); c.lineTo(-10,-170); c.lineTo(10,-170); c.lineTo(14,-286); c.lineTo(40,-286); c.lineTo(52,-150); c.lineTo(-52,-150); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#e9ecef'; c.fillRect(-48,-210,96,12); c.fillRect(-50,-180,100,12);
    c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(0,-372,48,14,0,Math.PI,0); c.fill(); c.beginPath(); c.roundRect(0,-378,58,10,4); c.fill(); c.restore(); }
  /* la poubelle verte devant une maison */
  function poubelleDP(c,x,yBas,s){ c.save(); c.translate(x,yBas); c.scale(s,s); c.fillStyle='#37b24d'; c.strokeStyle='#1e4620'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-56); c.lineTo(18,-56); c.lineTo(15,0); c.lineTo(-15,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.roundRect(-21,-64,42,10,3); c.fill(); c.stroke(); c.restore(); }
  const doigtDP=(c,x,y,s=1)=>mainToucheGS(c,x,y,s,{manche:'#1c7ed6'});
  const VERT='#2f9e44', ORA='#e8590c';

  /* F = tout le tableau ; Q = la caméra proche (x de -95 à 720) */
  const F={X:n=>62+(n-1)*90, w:82, h:280, yB:470, yR:668, s:1.4, yA:140}, Q={X:n=>-44+(n-1)*80, w:70, h:240, yB:470, yR:650, s:1.1, yA:186};
  const rue=(c,G,lum=()=>0,vu=()=>1)=>{ rueDP(c,G.yB,{soleil:G===F}); for(let n=1;n<=10;n++) maisonDP(c,G.X(n),G.yB,G.w,n,{vu:vu(n),lueur:lum(n),h:G.h}); };
  const yPlaque=G=>G.yB-G.h+G.w*.54;
  /* les arcs, un par maison : de a, sens ±1, J = l'instant où la voix dit chaque maison */
  const arcsDP=(c,G,T,J,a,sens,coul)=>J.forEach((t,k)=>{ const u=entreE(T,t-.7,t-.05); flecheCT(c,G.X(a+sens*k)+sens*10,G.X(a+sens*(k+1))-sens*10,G.yA,u,{coul,h:34}); });
  const doigtArc=(c,G,T,J,a,sens,t0)=>{ return; if(T<t0) return; const n=nbDitGS(T,J.map(t=>t-.05)); let x=G.X(a+sens*n); if(n<J.length){ const u=douxE(entreE(T,J[n]-.7,J[n]-.05)); x+=sens*(G.X(2)-G.X(1))*u; } doigtDP(c,x+6,yPlaque(G)+G.w*.25,G===F?1:.9); };
  /* le camion qui roule : de la maison a à la maison b entre t0 et t1 */
  const rouleX=(G,T,a,b,t0,t1)=>{ const u=douxE(entreE(T,t0,t1)); return G.X(a)+(G.X(b)-G.X(a))*u; };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ rueDP(c,640,{soleil:0}); /* trois dessins : le camion avance ; le chemin à l'envers ; la maison du départ allumée */
      const P=[[40,ap-.2],[378,tEnversA-.2],[716,tAvanceA-.3]], X=x0=>n=>x0+60+(n-1)*90, hl=t=>T>=t&&T<t+1.6?1:0;
      P.forEach(([x0,t],k)=>{ if(T<t) return; const l=k===1?Math.max(hl(tReculeA),hl(tAvA)):k===0?Math.max(hl(tAvanceA),hl(tReculeA2)):0; if(l){ c.fillStyle='rgba(255,212,59,.55)'; c.beginPath(); c.roundRect(x0-12,118,324,544,32); c.fill(); }
        c.fillStyle='#fff'; c.strokeStyle='#4dabf7'; c.lineWidth=8; c.beginPath(); c.roundRect(x0,130,300,520,26); c.fill(); c.stroke(); });
      for(const [k,[x0,t]] of P.entries()){ if(T<t) continue; const Xp=X(x0); for(let n=1;n<=3;n++) maisonDP(c,Xp(n),470,80,n+(k===2?3:k===1?2:0),{lueur:k===2&&n===2?1:0,h:210}); }
      if(T>=P[0][1]){ const x0=P[0][0], u=douxE(entreE(T,P[0][1]+.2,P[0][1]+1.6)), re=T>=tReculeA2-.2&&T<tAvA+1.2; camionDP(c,x0+122+u*100-(re?(douxE(entreE(T,tReculeA2-.2,tReculeA2+1))-douxE(entreE(T,tAvA+.1,tAvA+1.1)))*100:0),566,.55,{T,recule:re}); /* relecture 9 : quand le camion recule, la flèche recule aussi */ if(T>=tReculeA2-.2&&T<tAvA+.1) flecheCT(c,x0+244,x0+56,604,entreE(T,tReculeA2-.2,tReculeA2+1),{coul:ORA,h:-22}); else flecheCT(c,x0+56,x0+244,604,entreE(T,P[0][1]+.2,P[0][1]+1.6),{coul:VERT,h:-22}); }
      if(T>=P[1][1]){ const x0=P[1][0], Xp=X(x0), J=[P[1][1]+.7,P[1][1]+1.4]; arcsDP(c,{X:Xp,yA:212},T,J,3,-1,ORA); }
      if(T>=P[2][1]){ const x0=P[2][0]; c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); for(let p=0;p<10;p++){ const a=-Math.PI/2+p*Math.PI/5, r=p%2?30:66; c.lineTo(x0+150+Math.cos(a)*r,566+Math.sin(a)*r); } c.closePath(); c.fill(); c.stroke(); }
      tab.maj(); return; }
    if(T>=q2){ const G=Q, enR=T>=r2, faux=enR&&T>=tEtR2-.1;
      rue(c,G,n=>!enR?(n===4&&T>=tQuatreQ?1:0):faux?(n===2&&T>=tDeuxR2?1:n===4?.4:0):T>=tQuatreR2?(n===4?1:n===6?.4:0):n===6&&T>=JR2[1]-.05?1:n===5&&T>=JR2[0]-.05&&T<JR2[1]-.05?.5:n===4&&T<JR2[0]-.7&&T>=tAvR2?.6:0);
      /* le camion : il recule jusqu'à la 4 ; dans la réponse il disparaît, revient à la 6 et refait la marche arrière */
      /* relecture 9 : « il a reculé » : il est déjà arrêté devant la 4 (feux blancs, bip), sans faux départ entre deux maisons */ let x=G.X(4), al=1, rec=T<BIPQ[1]+.9&&T>=BIPQ[0]-.3;
      if(enR&&T>=tPartiR2-.3){ const o=entreE(T,tPartiR2-.3,tPartiR2), i=entreE(T,tPartiR2+.1,tPartiR2+.4); if(T<tPartiR2+.1){ al=1-o; } else { al=i; x=rouleX(G,T,6,4,tPartiR2+.6,tQuatreR2-.1); rec=T<tQuatreR2+.3; } }
      camionDP(c,x,G.yR,G.s,{T,recule:rec,bip:rec,alpha:al});
      if(T>=tDeuxQ-.1&&!enR) mainLeveeE(c,60,160,.8,2,'#1c7ed6',{lueur:T<tDeuxQ+1.4?1:0});
      if(!enR&&T>=tDeQ2) demandeCT(c,620,88,62,zoom(T,tDeQ2,.4));
      if(enR&&!faux){ arcsDP(c,G,T,JR2,4,1,VERT); doigtArc(c,G,T,JR2,4,1,tAvR2); if(T>=JR2[0]&&T<tPartiR2) mainLeveeE(c,60,160,.8,nbDitGS(T,JR2.map(t=>t-.05)),'#1c7ed6'); }
      if(faux){ const J=[tDeuxR2-.6,tDeuxR2]; arcsDP(c,G,T,J,4,-1,ORA); if(T>=tMauvais-.1) croixE(c,G.X(2),G.yB-G.w*.42,56,entreE(T,tMauvais-.1,tMauvais+.5)); }
      tab.maj(); return; }
    if(T>=s4){ const G=F;
      rue(c,G,n=>n===7&&T>=tSept4&&T<J4[0]-.7?1:n===8&&T>=J4[0]-.05&&T<J4[1]-.05?.5:n===9&&T>=J4[1]-.05?1:0);
      const rec=T<BIP4[2]+1.2; camionDP(c,G.X(7),G.yR,G.s,{T,recule:rec,bip:rec});
      if(T>=tDeux4-.1) mainLeveeE(c,986,300,.72,2,'#1c7ed6',{lueur:T<tDeux4+1.4?1:0});
      arcsDP(c,G,T,J4,7,1,VERT); doigtArc(c,G,T,J4,7,1,tEnvers4);
      tab.maj(); return; }
    if(T>=q1){ const G=Q, enR=T>=r1, n=enR?nbDitGS(T,JR1.map(t=>t-.05)):0, fin=enR&&T>=tHuitR-.1;
      rue(c,G,k=>!enR?(k===8&&T>=tHuitQ?1:0):fin?(k===8&&T<tSixR?1:k===6&&T>=tSixR?1:k===5?.4:0):k===8&&T>=tParsR&&n===0?.8:n===3&&k===5?1:n>0&&n<3&&k===8-n?.5:0);
      camionDP(c,G.X(8),G.yR,G.s,{T,alpha:Math.min(1,entreE(T,q1+.1,q1+.5))});
      if(!enR&&T>=tTroisQ-.1) mainLeveeE(c,60,160,.8,3,'#1c7ed6',{lueur:T<tTroisQ+1.4?1:0});
      if(!enR&&T>=tDeQ) demandeCT(c,620,88,62,zoom(T,tDeQ,.4));
      if(enR){ arcsDP(c,G,T,JR1,8,-1,ORA); if(!fin) doigtArc(c,G,T,JR1,8,-1,tParsR); if(T>=JR1[0]-.05&&!fin) mainLeveeE(c,60,160,.8,n,'#1c7ed6');
        if(T>=tCompte-.1) croixE(c,G.X(8),G.yB-G.w*.42,56,entreE(T,tCompte-.1,tCompte+.5)); }
      tab.maj(); return; }
    if(T>=s2){ const G=F, n=nbDitGS(T,J2.map(t=>t-.05));
      rue(c,G,k=>k===3&&T>=tTrois2-.1&&T<J2[0]-.7?1:k===4&&n===1?.5:k===5&&(n===2)?1:0);
      const o=entreE(T,s2-.4,s2-.05), a=entreE(T,s2+.1,s2+.5); camionDP(c,T<s2+.1?G.X(5):rouleX(G,T,3,4,J2[0]-.75,J2[0]-.05)+(T>=J2[0]?G.X(5)-G.X(4):0)*douxE(entreE(T,J2[1]-.75,J2[1]-.05)),G.yR,G.s,{T,alpha:T<s2+.1?1-o:a});
      if(T>=tDeux2-.1) mainLeveeE(c,986,300,.72,2,'#1c7ed6',{lueur:T<tDeux2+1.4?1:0});
      arcsDP(c,G,T,J2,3,1,VERT);
      tab.maj(); return; }
    if(T>=s1){ const G=F, n=nbDitGS(T,J1.map(t=>t-.05));
      rue(c,G,k=>k===5&&T>=tCinq1-.1&&T<J1[0]-.7?1:k===4&&n===1?.5:k===3&&n===2?1:0);
      camionDP(c,G.X(5),G.yR,G.s,{T});
      if(T>=tDeux1-.1) mainLeveeE(c,986,300,.72,2,'#1c7ed6',{lueur:T<tDeux1+1.4?1:0});
      if(T>=tDou&&T<tRecule1) demandeCT(c,620,78,56,Math.min(1.06,zoom(T,tDou,.4)));
      arcsDP(c,G,T,J1,5,-1,ORA); doigtArc(c,G,T,J1,5,-1,tRecule1);
      tab.maj(); return; }
    /* l'accroche : la rue au lever du jour ; les numéros arrivent quand la voix dit « de un à dix » ; Solène ; le camion entre */
    { const G=F, tN=k=>tUn0+(tDix0-tUn0)*(k-1)/9; rue(c,G,()=>0,k=>T>=tN(k)-.05);
      if(T>=tSol-.4) soleneDP(c,1034,704,1,T>=tRamasse&&T<tPropre+.6?.6:0);
      const u=douxE(entreE(T,tCamion0-1.2,acc+DUR['00-accroche']+.6)); if(u>0) camionDP(c,-200+(G.X(5)+200)*u,G.yR,G.s,{T});
      tab.maj(); }
  }

  const maisonSvg=n=>`<svg width="96" height="100" viewBox="0 0 96 100" style="vertical-align:middle"><path d="M6 36 L48 4 L90 36 Z" fill="${TOIT[(n-1)%5]}" stroke="#495057" stroke-width="4" stroke-linejoin="round"/><rect x="12" y="36" width="72" height="60" fill="${MUR[n-1]}" stroke="#495057" stroke-width="4"/><circle cx="48" cy="64" r="26" fill="#fff" stroke="#495057" stroke-width="3"/><text x="48" y="79" font-family="Segoe UI" font-weight="900" font-size="40" fill="#212529" text-anchor="middle">${n}</text></svg>`;
  const questions=[
    question({qc:'03-question',rc:'03b-reponse',bonne:1,phrase:phraseCT(`🚛 8 …${NBSP}?`,[mq1('camion'),tHuitQ,tDeQ]),pause:phraseCT('👉',[mq1('doigt')]),
      choix:[[maisonSvg(6),mq1('six')],[maisonSvg(5),mq1('cinq')],[maisonSvg(8),mq1('huit',2)]],reponse:phraseCT('8 → 5',[mr1('huit'),JR1[2],JR1[2]])}),
    question({qc:'05-question',rc:'05b-reponse',bonne:2,phrase:phraseCT(`🚛 4 …${NBSP}?`,[mq2('camion'),tQuatreQ,tDeQ2]),pause:phraseCT('👉',[mq2('doigt')]),
      choix:[[maisonSvg(4),mq2('quatre',2)],[maisonSvg(2),mq2('deux',2)],[maisonSvg(6),mq2('six')]],reponse:phraseCT('4 → 6',[mr2('deux'),JR2[1],JR2[1]])})];
  const mSvg=(x,n)=>`<g transform="translate(${x} 40)"><path d="M-6 120 L90 40 L186 120 Z" fill="${TOIT[(n-1)%5]}" stroke="#495057" stroke-width="7" stroke-linejoin="round"/><rect x="6" y="120" width="168" height="250" fill="${MUR[n-1]}" stroke="#495057" stroke-width="7"/><circle cx="90" cy="186" r="58" fill="#fff" stroke="#495057" stroke-width="6"/><text x="90" y="220" font-family="Segoe UI" font-weight="900" font-size="94" fill="#212529" text-anchor="middle">${n}</text><path d="M66 370 V310 Q90 290 114 310 V370 Z" fill="#8a5a2b" stroke="#495057" stroke-width="6"/></g>`;
  const camSvg=`<g transform="translate(845 468) scale(1.2)" stroke="#1e4620" stroke-width="4" stroke-linejoin="round"><rect x="-92" y="-128" width="122" height="96" rx="10" fill="#2f9e44"/><rect x="-92" y="-74" width="122" height="12" fill="#ffd43b"/><path d="M34 -32 V-106 H72 Q92 -100 94 -66 V-32 Z" fill="#40c057"/><path d="M46 -96 H70 Q84 -92 86 -70 H46 Z" fill="#d0ebff"/><rect x="50" y="-120" width="16" height="14" rx="4" fill="#ff922b"/><rect x="-100" y="-34" width="196" height="10" fill="#495057" stroke="none"/><circle cx="-58" cy="-22" r="22" fill="#212529"/><circle cx="54" cy="-22" r="22" fill="#212529"/><circle cx="-58" cy="-22" r="9" fill="#adb5bd" stroke="none"/><circle cx="54" cy="-22" r="9" fill="#adb5bd" stroke="none"/></g>`;
  miniPaysageGS(outils,s1+3,`D’où${NBSP}est-il${NBSP}parti${NBSP}?<div style="margin-top:22px;line-height:0"><svg width="1000" height="480" viewBox="0 0 1000 480"><rect width="1000" height="480" rx="36" fill="#d0ebff"/><path d="M0 410 H1000 V444 Q1000 480 964 480 H36 Q0 480 0 444 Z" fill="#868e96"/>${[4,5,6].map((n,k)=>mSvg(30+k*235,n)).join('')}${camSvg}</svg></div>`);
  const joue=jouerPaysageCT(tab,dessiner,{acc,finTitre,qs:[[q1,r1],[q2,r2]],ap,f});
  const jouer=(P,T,cam)=>{ joue(P,T,cam); if(T>=q1&&T<ap&&(T<s4||T>=q2)&&!window.MINI){ scene.x=-30; scene.cacherOmbre=true; cam.x=1.85; cam.y=2.75; cam.d=3.58; cam.e=0; } };
  return { clips,FIN,titre:"La rue de l'éboueuse",ceinture:1,finTitre,groupes:[],finClip:'07-abonne',cuts:[finTitre,s1,s2,q1,r1,s4,q2,r2,ap,f],
    question:questions[0],questions, jouer };
};
