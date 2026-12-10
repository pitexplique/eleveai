/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 12 : « Les sacs du plâtrier » (micro ce2_add_sous_estimer), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-estimer-paysage.json.
   Bruno, plâtrier : lundi 298 sacs, mardi 405 ; 298 → presque 300, 405 → environ 400 ; 300 + 400 = 700 : environ 700 sacs (une estimation).
   Son apprenti trouve 1 003 : très loin de 700, il s'est trompé. Q1 : 603 et 198, environ combien ? A ≈ 900, B ≈ 600, C ≈ 800 → C.
   Q2 : l'apprenti trouve 412 + 289 = 1 101 ? A c'est juste, B faux : environ 700, C faux : environ 300 → B.
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na12P).
   ============================================================ */

/* Un sac de plâtre : (x, yBas), w */
function sacPlatreNa12PE(c,x,yBas,w){ const h=w*.62; c.fillStyle='#e9d8a6'; c.strokeStyle='#a68a64'; c.lineWidth=3; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,w*.12); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(x-w*.3,yBas-h*.7,w*.6,h*.4,6); c.fill(); c.fillStyle='#1c7ed6'; c.fillRect(x-w*.22,yBas-h*.55,w*.44,h*.1); }
/* Une pile de sacs : (x, yBas), w ; nb rangs */
function pileSacsNa12PE(c,x,yBas,w,rangs=4,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*1.1,-rangs*w*.6-20,w*2.2,rangs*w*.6+30,20); c.fill(); }
  for(let r=0;r<rangs;r++) for(let i=0;i<2;i++) sacPlatreNa12PE(c,(i-.5)*w*1.02+(r%2)*w*.08,-r*w*.58,w);
  c.restore(); }
/* BRUNO, le plâtrier : combinaison blanche tachée, casquette, la lisseuse contre le mur (à droite) ; lisse (−1 → 1) */
function brunoNa12PE(c,x,yBas,s=1,{lisse=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#e0ac69';
  c.fillStyle='#f8f9fa'; c.strokeStyle='#ced4da'; c.lineWidth=3; c.beginPath(); c.roundRect(-44,-200,38,200,8); c.roundRect(6,-200,38,200,8); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(-56,-420,112,240,26); c.fill(); c.stroke();
  c.fillStyle='rgba(173,181,189,.6)'; for(const [a,b,r] of [[-20,-300,12],[24,-360,9],[-30,-120,10],[20,-60,8]]){ c.beginPath(); c.arc(a,b,r,0,7); c.fill(); }
  const dy=lisse*50; c.strokeStyle='#f8f9fa'; c.lineWidth=26; c.lineCap='round'; c.beginPath(); c.moveTo(40,-390); c.lineTo(110,-330+dy); c.stroke();
  c.fillStyle='#868e96'; c.beginPath(); c.roundRect(116,-400+dy,22,140,6); c.fill(); c.fillStyle='#8a5a2b'; c.fillRect(96,-340+dy,24,20);
  c.strokeStyle='#f8f9fa'; c.lineWidth=24; c.beginPath(); c.moveTo(-40,-390); c.lineTo(-70,-290); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-13,-452,26,36); c.beginPath(); c.arc(0,-484,42,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(0,-500,44,Math.PI,2*Math.PI); c.fill(); c.fillRect(0,-504,60,10);
  c.fillStyle='rgba(255,255,255,.75)'; c.beginPath(); c.arc(-20,-470,8,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-14,-484,6,0,7); c.arc(16,-484,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-468,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Le chantier : briques à gauche, mur lissé à droite, sol de béton */
function chantierNa12PE(c,T=0){ c.fillStyle='#ffe8cc'; c.fillRect(-120,-60,1300,820);
  c.fillStyle='#c0603a'; c.fillRect(-120,40,700,560); c.strokeStyle='#8a3c20'; c.lineWidth=3; for(let r=0;r<12;r++){ c.beginPath(); c.moveTo(-120,40+r*48); c.lineTo(580,40+r*48); c.stroke(); for(let k=0;k<8;k++){ const xx=-120+k*100+(r%2)*50; c.beginPath(); c.moveTo(xx,40+r*48); c.lineTo(xx,88+r*48); c.stroke(); } }
  c.fillStyle='#f1f3f5'; c.fillRect(580,40,600,560); c.fillStyle='#adb5bd'; c.fillRect(-120,600,1300,160); }
/* Le carnet de l'apprenti : (x, y) coin haut gauche, w, h */
function carnetNa12PE(c,x,y,w,h){ c.fillStyle='#fffdf3'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let yy=y+60;yy<y+h-10;yy+=50){ c.beginPath(); c.moveTo(x+16,yy); c.lineTo(x+w-16,yy); c.stroke(); }
  c.fillStyle='#868e96'; for(let k=0;k<6;k++){ c.beginPath(); c.arc(x+26+k*(w-52)/5,y,8,0,7); c.fill(); } }

/* Un trait rouge qui barre un nombre sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreNa12PE(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.75,y+w*.12); c.lineTo(x-w*.75+w*1.5*Math.min(1,u),y+w*.12-w*.24*Math.min(1,u)); c.stroke(); }

FILMS['estimer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12,'01-presque':7.61,'02-estimer':10.95,'03-controler':10.9,'04-question':18.83,'04b-reponse':12.05,
    '05-question':20.57,'05b-reponse':11.38,'06-appris':10.25,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-presque':1.2,'02-estimer':1.2,'03-controler':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,pr,es,co,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:50px!important;min-height:84px;line-height:1.05;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);
  const ENV=v=>`environ${NBSP}${v}`;

  const m0=(w,k=1)=>mot('00-accroche',w,k), tBruno0=m0('Bruno'), tPlatrier0=m0('plâtrier'), tLisses0=m0('lisses'), tLundi0=m0('Lundi'), t298=m0('deux'), tMardi0=m0('mardi'), t405=m0('quatre');
  const m1=(w,k=1)=>mot('01-presque',w,k), t298b=m1('Deux'), tPresque1=m1('presque'), t300=m1('trois'), t405b=m1('Quatre'), tEnv1=m1('environ'), t400=m1('quatre',2);
  const m2=(w,k=1)=>mot('02-estimer',w,k), t300c=m2('Trois'), tPlus2=m2('plus'), t400c=m2('quatre'), t700=m2('sept'), t700b=m2('sept',2), tSacs2=m2('sacs'), tEstim2=m2('estimation'), tPres2=m2('près');
  const m3=(w,k=1)=>mot('03-controler',w,k), tApp3=m3('apprenti'), t1003=m3('mille'), tLoin3=m3('loin'), t700d=m3('sept'), tTrompe3=m3('trompé'), tErreurs3=m3('erreurs');
  const mq1=(w,k=1)=>mot('04-question',w,k), tMerQ=mq1('Mercredi'), t603Q=mq1('six'), tJeuQ=mq1('jeudi'), t198Q=mq1('cent',2), tEnvQ=mq1('Environ');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tC1=mr1('C'), t603R=mr1('Six'), t600R=mr1('six',2), t198R=mr1('Cent',2), t200R=mr1('deux'), t600S=mr1('Six',3), tPlusR=mr1('plus'), t200S=mr1('deux',2), t800R=mr1('huit');
  const mq2=(w,k=1)=>mot('05-question',w,k), tAppQ2=mq2("L'apprenti"), t412Q=mq2('quatre'), tPlusQ2=mq2('plus'), t289Q=mq2('deux'), t1101Q=mq2('mille'), tPenses=mq2('penses-tu');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tB2=mr2('B'), t400R2=mr2('quatre'), tPlusR2=mr2('plus'), t300R2=mr2('trois'), t700R2=mr2('sept'), t1101R=mr2('Mille'), tLoinR2=mr2('loin'), tRefaire=mr2('refaire');
  const mA=(w,k=1)=>mot('06-appris',w,k), tRempA=mA('remplace'), tCompA=mA('compare'), tErrA=mA('erreur');
  const finTitre=tBruno0-.08;

  /* une ligne « 298 → environ 300 » : (xg, y) ; taille */
  const versRond=(c,T,t1,t2,a,b,xg,y,taille,mot2='environ')=>{ if(T<t1) return; ecrire(c,a,xg,y,taille*zoom(T,t1,.4),CRAIE.blanc,'left');
    if(T>=t2){ const w=a.length*taille*.6; ecrire(c,'→',xg+w+taille*.55,y,taille*.9,CRAIE.jaune); ecrire(c,`${mot2}${NBSP}${b}`,xg+w+taille*1.15,y,taille*zoom(T,t2,.4),CRAIE.ok,'left'); } };

  function lecon(c,T){
    if(T<es){ /* presque 300, environ 400 */
      pileSacsNa12PE(c,960,330,110,3); pileSacsNa12PE(c,960,660,110,4);
      versRond(c,T,t298b,t300,'298','300',20,200,84,'presque'); versRond(c,T,t405b,t400,'405','400',20,500,84);
      return; }
    if(T<co){ /* 300 + 400 = 700 : une estimation */
      formuleE(c,T,528,180,['300','+','400','=','700'],[t300c,tPlus2,t400c,t700,t700],110);
      if(T>=t700b) etiquetteME(c,`${ENV('700')} sacs`,528,370,70,{z:zoom(T,tSacs2,.45),coul:'#2b8a3e',lueur:1});
      if(T>=tEstim2) etiquetteME(c,'une estimation',300,540,56,{z:zoom(T,tEstim2,.45),coul:'#e67700'});
      if(T>=tPres2) etiquetteME(c,'tout près',780,540,56,{z:zoom(T,tPres2,.45),coul:'#1c7ed6'});
      return; }
    /* le carnet de l'apprenti : 298 + 405 = 1 003, très loin de 700 */
    if(T>=tApp3){ carnetNa12PE(c,-40,90,740,300); formuleE(c,T,330,240,['298','+','405','=',`1${NBSP}003`],[tApp3,tApp3,tApp3,t1003,t1003],72,['#212529','#e67700','#212529','#212529','#c92a2a']); }
    if(T>=t700d) etiquetteME(c,ENV('700'),330,480,64,{z:zoom(T,t700d,.45),coul:'#2b8a3e',lueur:1});
    if(T>=tLoin3) etiquetteME(c,`très loin${NBSP}!`,820,480,60,{z:zoom(T,tLoin3,.45),coul:'#c92a2a'});
    if(T>=tTrompe3) barreNa12PE(c,540,240,130,entreE(T,tTrompe3-.2,tTrompe3+.5));
    if(T>=tErreurs3) etiquetteME(c,'repérer les erreurs',528,620,60,{z:zoom(T,tErreurs3,.45),coul:'#e67700',lueur:1});
  }

  function question1(c,T){ const enR=T>=r1;
    if(!enR){ if(T>=tMerQ){ pileSacsNa12PE(c,120,650,120,4,{z:zoom(T,tMerQ,.4)}); if(T>=t603Q) etiquetteME(c,'603',130,250,64,{z:zoom(T,t603Q,.45),coul:'#c92a2a'}); }
      if(T>=tJeuQ){ pileSacsNa12PE(c,380,650,120,2,{z:zoom(T,tJeuQ,.4)}); if(T>=t198Q) etiquetteME(c,'198',390,370,64,{z:zoom(T,t198Q,.45),coul:'#c92a2a'}); }
      if(T>=tEnvQ) etiquetteME(c,`environ combien${NBSP}?`,256,90,50,{z:zoom(T,tEnvQ,.45),coul:'#c2255c'});
      return; }
    versRond(c,T,t603R,t600R,'603','600',-30,150,58); versRond(c,T,t198R,t200R,'198','200',-30,320,58);
    if(T>=t600S) formuleE(c,T,200,520,['600','+','200','≈','800'],[t600S,tPlusR,t200S,t800R,t800R],64);
  }

  function question2(c,T){ const enR=T>=r2;
    carnetNa12PE(c,-60,50,560,270);
    formuleE(c,T,215,140,['412','+','289'],enR?[0,0,0]:[t412Q,tPlusQ2,t289Q],76,['#212529','#e67700','#212529']);
    if(enR||T>=t1101Q) formuleE(c,T,215,245,['=',`1${NBSP}101`],enR?[0,0]:[t1101Q,t1101Q],76,['#212529','#c92a2a']);
    if(!enR){ if(T>=tPenses) ecrire(c,'?',220,420,130*(.92+.08*Math.sin(T*4))*zoom(T,tPenses,.5),CRAIE.jaune); return; }
    versRond(c,T,t400R2-.2,t400R2,'412','400',-30,390,56); versRond(c,T,t300R2-.2,t300R2,'289','300',-30,480,56);
    if(T>=t700R2) etiquetteME(c,`≈${NBSP}700`,68,590,58,{z:zoom(T,t700R2,.45),coul:'#2b8a3e',lueur:1});
    if(T>=t1101R) barreNa12PE(c,257,245,150,entreE(T,t1101R,t1101R+.5));
    if(T>=tLoinR2) etiquetteME(c,'bien trop loin',348,590,44,{z:zoom(T,tLoinR2,.45),coul:'#c92a2a'});
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tRempA){ ecrire(c,'je remplace par un nombre rond',0,210,60*zoom(T,tRempA,.4),'#74c0fc','left'); ecrire(c,'tout proche',0,295,60,'#74c0fc','left'); }
      if(T>=tCompA) ecrire(c,`j'estime, puis je compare`,0,440,60*zoom(T,tCompA,.4),CRAIE.ok,'left');
      if(T>=tErrA) ecrire(c,`trop loin${NBSP}: une erreur`,0,580,60*zoom(T,tErrA,.4),CRAIE.faux,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=pr){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : le chantier ; Bruno lisse le mur ; les deux piles */
    chantierNa12PE(c,T); brunoNa12PE(c,780,700,1.1,{lisse:Math.sin(T*2.5)});
    if(T>=tBruno0&&T<tLundi0) etiquetteME(c,'Bruno',300,110,60,{z:zoom(T,tBruno0,.45),coul:'#1c7ed6'});
    if(T>=tPlatrier0&&T<tLundi0) etiquetteME(c,'plâtrier',300,220,54,{z:zoom(T,tPlatrier0,.45),coul:'#2b8a3e'});
    if(T>=tLundi0){ pileSacsNa12PE(c,140,690,110,4,{z:zoom(T,tLundi0,.4)}); etiquetteME(c,T>=t298?`lundi${NBSP}: 298`:'lundi',140,200,52,{z:zoom(T,tLundi0,.45),coul:'#c92a2a'}); }
    if(T>=tMardi0){ pileSacsNa12PE(c,440,690,110,5,{z:zoom(T,tMardi0,.4)}); etiquetteME(c,T>=t405?`mardi${NBSP}: 405`:'mardi',440,110,52,{z:zoom(T,tMardi0,.45),coul:'#c92a2a'}); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Environ'); const phrase1=[qa('Environ combien'),qa(`en tout${NBSP}?`)]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque("Qu'en"); const phrase2=[qb(`Qu'en penses-tu${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[[ENV('900'),tqa('A'),tqa('neuf')],[ENV('600'),tqa('B'),tqa('six',2)],[ENV('800'),tqa('C'),tqa('huit')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE(ENV('800'),[t800R])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[`c'est juste`,tqb('A'),tqb('juste')],[`faux${NBSP}: c'est<br>${ENV('700')}`,tqb('B'),tqb('sept')],[`faux${NBSP}: c'est<br>${ENV('300')}`,tqb('C'),tqb('trois')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE(ENV('700'),[t700R2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,tSacs2+.6,'Estimer<br>un résultat');
  return { clips,FIN,titre:'Les sacs du plâtrier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,pr,es,co,q1,r1,q2,r2,ap,f],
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
