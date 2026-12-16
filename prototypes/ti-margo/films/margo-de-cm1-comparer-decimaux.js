/* ============================================================
   Série Ti Margo, nombres décimaux CM1 (lot 2 de la fin du CM1) — SHORT 09 : « Le lancer du poids », 16/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-de-cm1-comparer-decimaux-short.json.
   Concours de lancer du poids : Zoé 6,89 m, Ti Margo 6,9 m. Qui a lancé le plus loin ? A Zoé, B égalité, C Ti Margo → C (6,90 − 6,89 = 0,01). À toi : 7,05 m ou 7,5 m ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe De09).
   ============================================================ */

/* Un texte qui paraît à l'instant t */
function texteDe09(c,T,t,s,x,y,taille=50,coul=CRAIE.blanc,align='center'){ if(T>=t) ecrire(c,s,x,y,taille*Math.min(1.05,zoom(T,t,.4)),coul,align); }
/* Une LIGNE de calcul : morceaux = {f:[haut, bas], t, c, cb} (fraction empilée), {n:'0,4', t, c, rangs, zo} (nombre, virgule rouge ; zo = le dernier 0 est
   ajouté : il paraît en orange à l'instant zo), {w:'=', t, c, k} (signe ou mot). Les places sont calculées d'avance : rien ne bouge. Renvoie [x gauche, x droite]. */
function ligneDe09(c,T,x,y,taille,morceaux,{align='center',jour=.34}={}){ const tf=taille*.78;
  const L=morceaux.map(m=>{ if(m.f) return Math.max(String(m.f[0]).length,String(m.f[1]).length)*tf*.62+tf*.3;
    if(m.n) return [...m.n].reduce((a,ch)=>a+taille*.6*(ch===','?.55:1),0);
    c.font=`800 ${taille*(m.k||(m.w.length===1?1:.72))}px "Segoe UI"`; return +c.measureText(m.w).width; });
  const tot=L.reduce((a,b)=>a+b,0)+taille*jour*(L.length-1); let xx=align==='left'?x:x-tot/2; const x0=xx;
  morceaux.forEach((m,i)=>{ const cx=xx+L[i]/2; xx+=L[i]+taille*jour; if(T<m.t) return; const z=zoom(T,m.t,.4);
    if(m.f) fractionE(c,m.f[0],m.f[1],cx,y,tf,{coulNum:m.c||CRAIE.blanc,coulDen:m.cb||CRAIE.jaune,z});
    else if(m.n&&m.zo!=null){ decimalND(c,m.n.slice(0,-1),cx-taille*.3,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z}); if(T>=m.zo) ecrire(c,'0',cx+L[i]/2-taille*.3,y,taille*Math.min(1.15,zoom(T,m.zo,.4)),'#ffa94d'); }
    else if(m.n) decimalND(c,m.n,cx,y,taille,{rangs:!!m.rangs,coul:m.c||CRAIE.blanc,z});
    else ecrire(c,m.w,cx,y+(m.w.length===1?2:4),taille*(m.k||(m.w.length===1?1:.72))*Math.min(1.05,z),m.c||CRAIE.blanc); });
  return [x0,x0+tot]; }
/* Des DÉCIMAUX l'un SOUS l'autre, VIRGULES ALIGNÉES sur x = xv : lignes = {n:'2,5', t, zo (instant où le 0 ajouté paraît, en orange), ok (instant où la ligne passe au vert)} ;
   lueurs = {u, di, ce} : la colonne du rang s'éclaire. Renvoie les y des lignes. */
function colonneDe09(c,T,xv,y,taille,lignes,{pas=1.12,lueurs={}}={}){ const X={u:xv-.475*taille,di:xv+.475*taille,ce:xv+1.095*taille}, Y=lignes.map((_,i)=>y+i*pas*taille);
  const haut=y-.62*taille, bas=Y[Y.length-1]+.66*taille;
  for(const r in lueurs) if(lueurs[r]>0){ c.fillStyle=`rgba(255,212,59,${.32*lueurs[r]})`; c.beginPath(); c.roundRect(X[r]-.32*taille,haut,.64*taille,bas-haut,14); c.fill(); }
  c.save(); c.strokeStyle='rgba(255,107,107,.45)'; c.lineWidth=4; c.setLineDash([10,12]); c.beginPath(); c.moveTo(xv,haut); c.lineTo(xv,bas); c.stroke(); c.restore();
  lignes.forEach((l,i)=>{ if(T<l.t) return; const z=Math.min(1.15,zoom(T,l.t,.4)), vert=l.ok!=null&&T>=l.ok, [e,d]=l.n.split(',');
    const K=r=>vert?CRAIE.ok:coulRangND(r); ecrire(c,e,X.u,Y[i],taille*z,K('u')); ecrire(c,',',xv,Y[i],taille*z,COUL_VIRGULE_ND);
    ecrire(c,d[0],X.di,Y[i],taille*z,K('di')); if(d[1]) ecrire(c,d[1],X.ce,Y[i],taille*z,K('ce'));
    else if(l.zo!=null&&T>=l.zo) ecrire(c,'0',X.ce,Y[i],taille*Math.min(1.15,zoom(T,l.zo,.4)),'#ffa94d'); }); return Y; }
/* Ti Margo debout, en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, s ; coiffe 'chapeau' ; poids : la boule au creux du cou ;
   haut = 1 : les deux bras levés ; lance = 1 : le bras tendu vers la droite ; gilet : gilet de sauvetage ; jumelles */
function margoDe09(c,x,yBas,s,T,{coiffe=null,poids=false,haut=0,lance=0,gilet=false,jumelles=false}={}){ c.save(); c.translate(x,yBas); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066', b=Math.sin(T*9)*5*haut;
  c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70); c.quadraticCurveTo(-95,-60,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80); c.quadraticCurveTo(-106,-70,-110,-20); c.stroke();
  for(const [sg,coul] of [[-1,VF],[1,V]]){ c.strokeStyle=coul; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62); c.lineTo(sg*14,-32); c.lineTo(sg*14+4,-4); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.ellipse(sg*14+12,-4,16,7,0,0,7); c.fill(); }
  c.strokeStyle=VF; c.lineWidth=13; c.beginPath(); c.moveTo(-8,-120); if(haut){ c.lineTo(-52,-160+b); c.lineTo(-58,-212+b); } else c.lineTo(-34,-92); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.12,0,7); c.fill(); c.stroke();
  c.fillStyle=JA; c.beginPath(); c.ellipse(14,-94,15,36,.12,0,7); c.fill();
  if(gilet){ c.fillStyle='#ff922b'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.roundRect(-34,-136,66,66,16); c.fill(); c.stroke(); c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(-30,-98); c.lineTo(29,-98); c.moveTo(4,-132); c.lineTo(4,-74); c.stroke(); }
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(22,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[6,-196],[40,-194]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='chapeau'){ c.fillStyle='#d9b36c'; c.strokeStyle='#8a6d3b'; c.lineWidth=3; c.beginPath(); c.ellipse(22,-208,62,12,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(-10,-210); c.quadraticCurveTo(-6,-250,22,-246); c.quadraticCurveTo(50,-250,54,-210); c.closePath(); c.fill(); c.stroke(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(38,-160,18,.1*Math.PI,.7*Math.PI); c.stroke();
  if(poids){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(66,-136,19,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(60,-143,5,0,7); c.fill(); }
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(10,-120);
  if(haut){ c.lineTo(78,-150+b); c.lineTo(88,-206+b); } else if(lance){ c.lineTo(60,-140); c.lineTo(104,-172); } else if(poids){ c.lineTo(54,-92); c.lineTo(68,-116); } else if(jumelles){ c.lineTo(58,-92); c.lineTo(50,-116); } else c.lineTo(40,-94);
  c.stroke();
  if(jumelles){ c.strokeStyle='#212529'; c.lineWidth=3; for(const d of [0,26]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(26+d,-130,22,32,6); c.fill(); c.stroke(); c.fillStyle='#74c0fc'; c.beginPath(); c.ellipse(37+d,-129,9,5,0,0,7); c.fill(); } }
  c.restore(); }
/* Le STADE : ciel, tribune et public, pelouse et secteur de lancer ; yH = le haut de la pelouse */
function stadeDe09(c,yH=300){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,yH); c.fillStyle='#868e96'; c.beginPath(); c.moveTo(0,yH-150); c.lineTo(1056,yH-190); c.lineTo(1056,yH); c.lineTo(0,yH); c.fill();
  const K=['#ffa94d','#74c0fc','#ff8787','#ffe066','#b2f2bb','#f8f9fa']; for(let j=0;j<4;j++) for(let k=0;k<34;k++){ c.fillStyle=K[(k*7+j*5)%6]; c.beginPath(); c.arc(14+k*32+(j%2)*14,yH-128+j*32-k*.9,9,0,7); c.fill(); }
  c.fillStyle='#e8590c'; c.fillRect(0,yH-8,1056,22); c.fillStyle='#51cf66'; c.fillRect(0,yH+14,1056,720-yH); c.fillStyle='#69db7c'; for(let k=0;k<4;k++) c.fillRect(0,yH+40+k*110,1056,50); }
/* Un FANION planté : (x, y) = le pied, h ; coul */
function fanionDe09(c,x,y,h,coul,T){ c.strokeStyle='#f8f9fa'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x,y); c.lineTo(x,y-h); c.stroke(); c.fillStyle=coul; c.beginPath(); c.moveTo(x+3,y-h); c.lineTo(x+62,y-h+20+Math.sin(T*4)*4); c.lineTo(x+3,y-h+42); c.closePath(); c.fill(); }
/* La BOULE du lancer de poids */
function bouleDe09(c,x,y,r){ c.fillStyle='#495057'; c.strokeStyle='#212529'; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(x-r*.35,y-r*.35,r*.25,0,7); c.fill(); }

FILMS['comparer-decimaux']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.55, '01-question':16.2, '01b-reponse':11.97, '02-commentaire':9.06, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), fin=x=>A[x]+DUR[x];
  /* l'instant d'une LETTRE de choix (« A » et non « a » ni « à ») */
  const lettreT=(clip,l,k=1)=>{ const m=window.CUES['comparer-decimaux'][clip].filter(x=>x[1]===l)[k-1]; if(!m) throw new Error(clip+' : lettre '+l); return A[clip]+m[0]; };
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent=`#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:112px;}`; document.head.append(css);

  const B=CRAIE.blanc, J=CRAIE.jaune, OK=CRAIE.ok, RG='#ff8787', OR='#ffa94d', BL='#74c0fc', U=coulRangND('u'), DI=coulRangND('di'), CE=coulRangND('ce');
  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', lu=(T,a,b)=>T>=a&&T<b?1:0;
  const et=(c,T,t,s,x,y,taille,coul,lueur=0)=>{ if(T>=t) etiquetteME(c,s,x,y,taille,{z:zoom(T,t,.45),coul,lueur}); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */
  const m0=(w,k=1)=>mot('00-accroche',w,k), M0=(l,k=1)=>lettreT('00-accroche',l,k);
  const mq=(w,k=1)=>mot('01-question',w,k), MQ=(l,k=1)=>lettreT('01-question',l,k);
  const mr=(w,k=1)=>mot('01b-reponse',w,k), MR=(l,k=1)=>lettreT('01b-reponse',l,k);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), MC=(l,k=1)=>lettreT('02-commentaire',l,k);
  const panneau=(y0,h)=>{ const c=tab.c; c.fillStyle='#1f3b2c'; c.beginPath(); c.roundRect(30,y0,996,h,24); c.fill(); c.strokeStyle='#f8f9fa'; c.lineWidth=5; c.stroke(); };
  const tReponds=mc('Réponds');
  const finTitre=m0('Ma')-.08, tZoe=m0('Zoé'), tSix0=m0('six');
  const tLance=mq('lancé'), tSixQ=mq('six'), tQui=mq('Qui');
  const tC=MR('C'), tAux=mr('Aux'), tNeuf=mr('neuf'), tPlus=mr('plus'), tHuit=mr('huit'), tSixR=mr('six'), tZero=mr('Zéro'), tZero2=mr('zéro',2);
  const tSept=mc('sept'), tOu=mc('ou'), tSept2=mc('sept',2), tQuel=mc('quel'), rep=tAux-.12;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T<q){ /* l'accroche : Ti Margo prêt à lancer ; la marque de Zoé */
      stadeDe09(c); margoDe09(c,230,670,1.75,T,{poids:true}); c.fillStyle='rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(800,604,40,10,0,0,7); c.fill(); fanionDe09(c,800,600,190,'#e64980',T);
      et(c,T,tZoe,'Zoé',800,120,58,ROSE); et(c,T,tSix0,`6,89${NBSP}m`,800,250,92,ROSE,1); }
    else if(T>=com){ /* à toi */
      stadeDe09(c,230); margoDe09(c,160,395,.95,T,{poids:true}); et(c,T,com+.2,`À toi${NBSP}!`,528,200,58,ORANGE); panneau(410,292);
      ligneDe09(c,T,528,505,112,[{n:'7,05',t:tSept},{w:'m',t:tSept,k:.75},{w:'ou',t:tOu,k:.6,c:J},{n:'7,5',t:tSept2},{w:`m${NBSP}?`,t:tSept2,k:.75}]);
      texteDe09(c,T,tQuel,`quel lancer est le plus long${NBSP}?`,528,645,56,RG); }
    else if(T<rep){ /* la question : Ti Margo lance */
      stadeDe09(c,230); const u=Math.max(0,Math.min(1,(T-tLance)/1.1)), X0=245, Y0=215, X1=860, Y1=372;
      margoDe09(c,140,395,1,T,u<=0?{poids:true}:{lance:u<1?1:0});
      if(u>0) bouleDe09(c,X0+(X1-X0)*u,Y0+(Y1-Y0)*u-260*u*(1-u),26);
      panneau(410,292);
      ecrire(c,'Zoé',280,458,50,'#faa2c1'); ligneDe09(c,T,280,548,112,[{n:'6,89',t:q},{w:'m',t:q,k:.75}],{jour:.22});
      ecrire(c,'Ti Margo',776,458,50,OK); ligneDe09(c,T,776,548,112,[{n:'6,9',t:tSixQ},{w:'m',t:tSixQ,k:.75}],{jour:.22});
      texteDe09(c,T,tQui,`qui a lancé le plus loin${NBSP}?`,528,655,56,RG); }
    else { /* la réponse : virgules alignées */
      const Y=colonneDe09(c,T,190,112,165,[{n:'6,9',t:rep,zo:tZero,ok:tSixR},{n:'6,89',t:rep}],{lueurs:{di:lu(T,tAux,tZero),ce:lu(T,tZero,1e9)}});
      ecrire(c,'Ti Margo',450,Y[0],58,OK,'left'); ecrire(c,'Zoé',450,Y[1],58,'#faa2c1','left');
      margoDe09(c,900,392,1.3,T,{haut:T>=tSixR?1:0});
      ligneDe09(c,T,528,470,104,[{w:'aux dixièmes :',t:tAux,c:DI,k:.58},{w:'9',t:tNeuf,c:DI},{w:'>',t:tPlus,c:J},{w:'8',t:tHuit,c:DI}]);
      ligneDe09(c,T,528,620,98,[{n:'6,90',t:tZero,zo:tZero},{w:'−',t:tZero,c:J},{n:'6,89',t:tZero},{w:'=',t:tZero},{n:'0,01',t:tZero2-.5,c:OK}]); }
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const question={ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
    phrase:[ph('Qui a lancé',tQui,mq('a',2),mq('lancé',2)),ph(`le plus loin${NBSP}?`,mq('le'),mq('plus'),mq('loin'))],pause:pauseQ,
    choix:[['Zoé',MQ('A')-q,mq('Zoé')-q],['égalité',MQ('B')-q,mq('égalité')-q],['moi, Ti Margo',MQ('C')-q,mq('moi',2)-q]],
    tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[ph('six virgule neuf',tSixR,mr('virgule'),mr('neuf',2)),ph('est plus grand',mr('est'),mr('plus',2),mr('grand'))],suite:[] };
  poserMiniature(outils,tQui+1,`Qui a lancé<br>le plus loin${NBSP}?`,ardoiseMini([['6,89 m','#f8f9fa'],['6,9 m','#f8f9fa']],400,250));
  return { clips,FIN,titre:"Le lancer du poids",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.montre();
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
