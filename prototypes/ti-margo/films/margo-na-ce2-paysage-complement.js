/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — PAYSAGE 11 : « Le sel de la paludière » (micro ce2_add_sous_complement), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-complement-paysage.json.
   Agathe, paludière : un sac de 1 000 kg, déjà 650 : 650 + … = 1 000 ; les sauts + 50 (650 → 700), + 300 (700 → 1 000) : 350 ; le chemin inverse 1 000 − 650 = 350.
   Q1 : 480 + … = 1 000 ? A 620, B 520, C 1 480 → B (+ 20, + 500). Q2 : … − 250 = 480 ? A 230, B 830, C 730 → C (480 + 250).
   Questions et réponses à x < 512. Ceinture blanche. Dessins propres à l'épisode (suffixe Na11P).
   ============================================================ */

/* La FRISE (droite vide, pas à l'échelle) : de x0 à x1 sur y ; reperes = [{x, txt, t}] ; sauts = [{xa, xb, txt, t, coul}] */
function friseNa11PE(c,T,x0,x1,y,{reperes=[],sauts=[],taille=46,coul=CRAIE.blanc}={}){
  c.strokeStyle=coul; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(x0-25,y); c.lineTo(x1+25,y); c.stroke();
  for(const r of reperes){ if(T<r.t) continue; c.strokeStyle=coul; c.lineWidth=5; c.beginPath(); c.moveTo(r.x,y-22); c.lineTo(r.x,y+22); c.stroke();
    ecrire(c,r.txt,r.x,y+30+taille*.6,taille*zoom(T,r.t,.4),CRAIE.jaune); }
  for(const s of sauts){ if(T<s.t) continue; const u=douxE(entreE(T,s.t,s.t+.6)), h=Math.min(170,50+(s.xb-s.xa)*.3), col=s.coul||'#ff922b';
    c.strokeStyle=col; c.lineWidth=7; c.beginPath(); const N=30; for(let k=0;k<=N*u;k++){ const p=k/N, xx=s.xa+(s.xb-s.xa)*p, yy=y-6-4*h*p*(1-p); k?c.lineTo(xx,yy):c.moveTo(xx,yy); } c.stroke();
    if(u>=1){ c.fillStyle=col; c.beginPath(); c.moveTo(s.xb,y-6); c.lineTo(s.xb-20,y-30); c.lineTo(s.xb+4,y-34); c.closePath(); c.fill();
      ecrire(c,s.txt,(s.xa+s.xb)/2,y-6-h-taille*.55,taille*1.05*zoom(T,s.t+.6,.4),col); } } }
/* Le grand sac de sel : (x, yBas) ; w, h ; remp = la part remplie (0 → 1) ; lueur = le haut vide s'éclaire ; txt = l'étiquette */
function sacNa11PE(c,x,yBas,w,h,remp,{lueur=0,txt='',z=1}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#f1f3f5'; c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,14); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.strokeStyle='#1c7ed6'; c.lineWidth=8; c.beginPath(); c.moveTo(sx*w*.35,-h); c.quadraticCurveTo(sx*w*.35,-h-46,sx*w*.15,-h-46); c.stroke(); }
  const hr=h*remp; c.fillStyle='#fff'; c.fillRect(-w/2+6,-hr,w-12,hr-6); c.strokeStyle='#dee2e6'; c.lineWidth=2;
  for(let i=0;i<Math.floor(hr/26);i++){ c.beginPath(); c.moveTo(-w/2+10,-14-i*26); c.lineTo(w/2-10,-14-i*26); c.stroke(); }
  c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(-w/2+6,-hr); for(let i=0;i<=8;i++) c.lineTo(-w/2+6+i*(w-12)/8,-hr-(i%2?14:0)); c.lineTo(w/2-6,-hr); c.fill();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.fillRect(-w/2+6,-h+6,w-12,h-hr-10); c.strokeStyle=`rgba(230,119,0,${lueur})`; c.lineWidth=6; c.setLineDash([12,9]); c.strokeRect(-w/2+6,-h+6,w-12,h-hr-10); c.setLineDash([]); }
  if(txt){ c.fillStyle='#fff9db'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.roundRect(-w*.46,-h*.34,w*.92,h*.27,10); c.fill(); c.stroke(); ecrire(c,txt,0,-h*.205,Math.min(h*.17,w*.2),'#212529'); }
  c.restore(); }
/* Un petit tas de sel : (x, yBas), w */
function tasSelNa11PE(c,x,yBas,w){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(x-w/2,yBas); c.quadraticCurveTo(x,yBas-w*.9,x+w/2,yBas); c.closePath(); c.fill(); c.strokeStyle='#ced4da'; c.lineWidth=3; c.stroke(); }
/* AGATHE, la paludière : chapeau de paille, tablier, le las (grand râteau de bois) ; tire (0 → 1) */
function agatheNa11PE(c,x,yBas,s=1,{tire=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#c68642';
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-40,-190,34,190,8); c.roundRect(6,-190,34,190,8); c.fill();
  c.fillStyle='#e9ecef'; c.beginPath(); c.roundRect(-54,-410,108,230,26); c.fill(); c.fillStyle='#4dabf7'; c.beginPath(); c.roundRect(-44,-330,88,180,12); c.fill();
  const dx=tire*60; c.strokeStyle='#c08550'; c.lineWidth=10; c.beginPath(); c.moveTo(-60+dx,-360); c.lineTo(-330+dx,-40); c.stroke();
  c.lineWidth=14; c.beginPath(); c.moveTo(-390+dx,-20); c.lineTo(-270+dx,-60); c.stroke();
  c.strokeStyle=PEAU; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(-40,-390); c.lineTo(-110+dx*.6,-300); c.moveTo(40,-390); c.lineTo(-40+dx*.6,-330); c.stroke();
  c.fillStyle=PEAU; c.fillRect(-13,-444,26,36); c.beginPath(); c.arc(0,-476,42,0,7); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(0,-506,86,20,0,0,7); c.fill(); c.beginPath(); c.arc(0,-512,44,Math.PI,2*Math.PI); c.fill(); c.fillStyle='#e03131'; c.fillRect(-44,-520,88,10);
  c.fillStyle='#212529'; c.beginPath(); c.arc(-15,-476,6,0,7); c.arc(15,-476,6,0,7); c.fill();
  c.strokeStyle='#5c2d12'; c.lineWidth=4; c.beginPath(); c.arc(0,-460,12,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Les bassins de sel au soleil */
function bassinsNa11PE(c,T=0){ c.fillStyle='#fff3bf'; c.fillRect(-120,-60,1300,820); c.fillStyle='rgba(255,212,59,.9)'; c.beginPath(); c.arc(960,90,60,0,7); c.fill();
  c.fillStyle='#d8c3a5'; c.fillRect(-120,260,1300,520);
  for(let r=0;r<3;r++) for(let i=0;i<4;i++){ c.fillStyle=['#a5d8ff','#d0ebff','#c5f6fa'][(r+i)%3]; c.fillRect(-90+i*310,290+r*140,280,110); c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=3; c.beginPath(); c.moveTo(-60+i*310,340+r*140+Math.sin(T+i)*6); c.lineTo(80+i*310,340+r*140+Math.sin(T+i)*6); c.stroke(); } }

FILMS['complement']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':12.225,'01-trou':6.9,'02-sauts':13.065,'03-inverse':6.535,'04-question':18.725,'04b-reponse':11.62,
    '05-question':20.495,'05b-reponse':11.1,'06-appris':9.57,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-trou':1.2,'02-sauts':1.2,'03-inverse':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,tr,sa,inv,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:64px!important;}'; document.head.append(css);
  const n=s=>s.replace(' ',NBSP), MIL=n('1 000');

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAgathe0=m0('Agathe'), tPalu0=m0('paludière'), tSel0=m0('sel'), tSac0=m0('sac'), t1000a=m0('mille'), t650a=m0('six');
  const m1=(w,k=1)=>mot('01-trou',w,k), tManque1=m1('manque-t-il'), t650b=m1('Six'), tPlus1=m1('plus'), tComb1=m1('combien'), tEgale1=m1('égale'), t1000b=m1('mille');
  const m2=(w,k=1)=>mot('02-sauts',w,k), tSauts2=m2('sauts'), tSix2=m2('six'), tSept2a=m2('sept'), t50a=m2('cinquante',2), tSept2b=m2('sept',2), tMille2=m2('mille'), t300a=m2('trois'),
    t50b=m2('Cinquante',3), tPlus2=m2('plus'), t300b=m2('trois',2), tManque2=m2('manque'), t350=m2('trois',3), tKilos2=m2('kilos');
  const m3=(w,k=1)=>mot('03-inverse',w,k), tInv3=m3('inverse'), tMille3=m3('mille'), tMoins3=m3('moins'), tSix3=m3('six'), t350c=m3('trois');
  const mq1=(w,k=1)=>mot('04-question',w,k), tAutreQ=mq1('autre'), t480Q=mq1('quatre'), tManqueQ=mq1('manque-t-il'), t1000Q=mq1('mille');
  const mr1=(w,k=1)=>mot('04b-reponse',w,k), tB1=mr1('B'), t480R=mr1('quatre'), t500a=mr1('cinq'), t20a=mr1('vingt'), t500b=mr1('cinq',2), t1000R=mr1('mille'), t500c=mr1('cinq',3),
    t20b=mr1('Vingt',2), tPlusR1=mr1('plus'), t500d=mr1('cinq',4), t520=mr1('cinq',5), tKilosR1=mr1('kilos');
  const mq2=(w,k=1)=>mot('05-question',w,k), tVenduQ2=mq2('vendu'), t250Q=mq2('deux'), tResteQ2=mq2('reste'), t480Q2=mq2('quatre'), tDepartQ2=mq2('départ');
  const mr2=(w,k=1)=>mot('05b-reponse',w,k), tC2=mr2('C'), tInvR2=mr2('inverse'), tResteR2=mr2('reste'), tPlusR2a=mr2('plus'), tVenduR2=mr2('vendu'), t480R2=mr2('Quatre'), tPlusR2b=mr2('plus',2), t250R2=mr2('deux'), t730=mr2('sept'), tKilosR2=mr2('kilos');
  const mA=(w,k=1)=>mot('06-appris',w,k), tSautsA=mA('sauts'), tCacheA=mA('caché');
  const finTitre=tAgathe0-.08;

  function lecon(c,T){
    if(T<inv){ /* 650 + … = 1 000 ; le haut vide du sac ; les sauts */
      const fini=T>=t350;
      formuleE(c,T,400,110,['650','+',fini?'350':'…','=',MIL],[t650b,tPlus1,tComb1,tEgale1,t1000b],96,[CRAIE.blanc,CRAIE.jaune,fini?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      if(T<sa){ sacNa11PE(c,880,670,260,440,.65,{lueur:T>=tManque1?.6+.4*Math.sin(T*5):0,txt:`${MIL}${NBSP}kg`});
        if(T>=tManque1) etiquetteME(c,`il manque${NBSP}?`,880,150,54,{z:zoom(T,tManque1,.45),coul:'#e67700'}); return; }
      friseNa11PE(c,T,120,950,440,{taille:58,reperes:[{x:120,txt:'650',t:tSix2},{x:330,txt:'700',t:tSept2a},{x:950,txt:MIL,t:tMille2}],
        sauts:[{xa:120,xb:330,txt:'+ 50',t:t50a-.3},{xa:330,xb:950,txt:'+ 300',t:t300a-.3,coul:'#4dabf7'}]});
      if(T>=t50b) formuleE(c,T,230,615,['50','+','300','=','350'],[t50b,tPlus2,t300b,t350,t350],76);
      if(T>=tManque2) etiquetteME(c,`il manque 350${NBSP}kg`,830,615,50,{z:zoom(T,tKilos2,.45),coul:'#2b8a3e',lueur:1});
      return; }
    /* le chemin inverse : 1 000 − 650 = 350 */
    if(T>=tInv3) etiquetteME(c,'le chemin inverse',528,140,52,{z:zoom(T,tInv3,.45),coul:'#e67700',lueur:1});
    formuleE(c,T,528,330,[MIL,'−','650','=','350'],[tMille3,tMoins3,tSix3,t350c,t350c],100);
    sacNa11PE(c,260,690,160,200,.65,{txt:''}); ecrire(c,'→',528,580,90,CRAIE.jaune); sacNa11PE(c,800,690,160,200,1,{txt:''});
  }

  function question1(c,T){ const enR=T>=r1;
    if(!enR){ if(T>=tAutreQ) sacNa11PE(c,130,470,230,360,.48,{txt:T>=t480Q?`480${NBSP}kg`:'',z:zoom(T,tAutreQ,.4),lueur:T>=tManqueQ?.5+.4*Math.sin(T*5):0});
      if(T>=tManqueQ) etiquetteME(c,`il manque${NBSP}?`,375,185,46,{z:zoom(T,tManqueQ,.45),coul:'#e67700'});
      if(T>=t1000Q) formuleE(c,T,215,610,['480','+','…','=',MIL],[t1000Q,t1000Q,t1000Q,t1000Q,t1000Q],70,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
      return; }
    formuleE(c,T,215,90,['480','+',T>=t520?'520':'…','=',MIL],[0,0,0,0,0],68,[CRAIE.blanc,CRAIE.jaune,T>=t520?CRAIE.ok:CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]);
    friseNa11PE(c,T,0,400,410,{taille:58,reperes:[{x:0,txt:'480',t:t480R},{x:130,txt:'500',t:t500a},{x:400,txt:MIL,t:t1000R}],
      sauts:[{xa:0,xb:130,txt:'+ 20',t:t20a-.3},{xa:130,xb:400,txt:'+ 500',t:t500c-.3,coul:'#4dabf7'}]});
    if(T>=t20b) formuleE(c,T,215,610,['20','+','500','=','520'],[t20b,tPlusR1,t500d,t520,t520],76);
  }

  function question2(c,T){ const enR=T>=r2;
    if(!enR){ formuleE(c,T,215,90,['…','−','250','=','480'],[tDepartQ2,t250Q,t250Q,t480Q2,t480Q2],76,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
      if(T>=tVenduQ2){ sacNa11PE(c,70,680,225,320,.8,{txt:T>=t250Q?`250${NBSP}kg`:'',z:zoom(T,tVenduQ2,.4)}); etiquetteME(c,'vendu',70,245,56,{z:zoom(T,tVenduQ2,.45),coul:'#c92a2a'}); }
      if(T>=tResteQ2){ sacNa11PE(c,350,680,225,320,.8,{txt:T>=t480Q2?`480${NBSP}kg`:'',z:zoom(T,tResteQ2,.4)}); etiquetteME(c,'il reste',350,245,56,{z:zoom(T,tResteQ2,.45),coul:'#1864ab'}); }
      return; }
    /* le chemin inverse : le sel vendu revient */
    if(T>=tInvR2) etiquetteME(c,'chemin inverse',215,70,54,{z:zoom(T,tInvR2,.45),coul:'#e67700'});
    const p=douxE(entreE(T,tVenduR2,t480R2));
    if(p<1){ sacNa11PE(c,360-140*p,505,200,270,.8,{txt:`480${NBSP}kg`}); sacNa11PE(c,70+150*p,505,200,270,.8,{txt:`250${NBSP}kg`}); }
    else sacNa11PE(c,215,505,250,310,1,{txt:T>=t730?`730${NBSP}kg`:''});
    if(T>=tResteR2&&p<1) etiquetteME(c,'ce qui reste',215,548,48,{z:zoom(T,tResteR2,.45),coul:'#1864ab'});
    if(T>=tVenduR2&&p<1) etiquetteME(c,'+'+NBSP+'ce qui est vendu',215,150,46,{z:zoom(T,tVenduR2,.45),coul:'#c92a2a'});
    if(T>=t480R2) formuleE(c,T,215,635,['480','+','250','=','730'],[t480R2,tPlusR2b,t250R2,t730,t730],72);
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tSautsA){ ecrire(c,`je fais des sauts`,0,105,56*zoom(T,tSautsA,.4),'#74c0fc','left'); ecrire(c,`jusqu'au nombre rond`,0,172,56*zoom(T,tSautsA,.4),'#74c0fc','left');
        friseNa11PE(c,T,100,860,505,{taille:60,reperes:[{x:100,txt:'650',t:0},{x:300,txt:'700',t:0},{x:860,txt:MIL,t:0}],sauts:[{xa:100,xb:300,txt:'+ 50',t:0},{xa:300,xb:860,txt:'+ 300',t:0,coul:'#4dabf7'}]}); }
      if(T>=tCacheA) ecrire(c,`nombre caché${NBSP}: le chemin inverse`,0,650,50*zoom(T,tCacheA,.4),CRAIE.ret,'left');
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=tr){ lecon(c,T); tab.maj(); return; }
    /* l'accroche : les bassins de sel ; Agathe ratisse ; le grand sac */
    bassinsNa11PE(c,T);
    for(const [x,w] of [[-40,90],[60,70],[150,100]]) tasSelNa11PE(c,x,640,w);
    agatheNa11PE(c,560,700,1,{tire:.5+.5*Math.sin(T*2.2)});
    if(T>=tSac0) sacNa11PE(c,900,690,250,420,.65,{txt:T>=t650a?`650${NBSP}kg`:'',z:zoom(T,tSac0,.4)});
    if(T>=t1000a) etiquetteME(c,`${MIL}${NBSP}kg`,900,190,52,{z:zoom(T,t1000a,.45),coul:'#1c7ed6'});
    if(T>=tAgathe0&&T<tSac0) etiquetteME(c,'Agathe',200,90,54,{z:zoom(T,tAgathe0,.45),coul:'#1c7ed6'});
    if(T>=tPalu0&&T<tSac0) etiquetteME(c,'paludière',200,190,48,{z:zoom(T,tPalu0,.45),coul:'#2b8a3e'});
    if(T>=tSel0&&T<tSac0) etiquetteME(c,'le sel',60,470,44,{z:zoom(T,tSel0,.45),coul:'#495057'});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa(`Question${NBSP}!`); qa.jusque('Combien'); const phrase1=[qa('Combien en manque‑t‑il'),qa('pour arriver'),phraseE(`à ${MIL}${NBSP}?`,[t1000Q-.15,t1000Q])]; qa.jusque('Mets'); const pause1=[qa(`Mets pause, et choisis${NBSP}!`)];
  qb(`Question${NBSP}!`); qb.jusque('Combien'); const phrase2=[qb('Combien en avait‑elle'),qb(`au départ${NBSP}?`)]; qb.jusque('Mets'); const pause2=[qb(`Mets pause, et choisis${NBSP}!`)];
  const tqa=(w,k=1)=>mot('04-question',w,k)-q1, tqb=(w,k=1)=>mot('05-question',w,k)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['620',tqa('A'),tqa('six')],['520',tqa('B'),tqa('cinq')],[n('1 480'),tqa('C'),tqa('mille',2)]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:[phraseE(`520 kilos`,[t520,tKilosR1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['230',tqb('A'),tqb('deux',2)],['830',tqb('B'),tqb('huit')],['730',tqb('C'),tqb('sept')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE(`730 kilos`,[t730,tKilosR2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,12,50,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,t350+.8,'Compléter<br>jusqu\'à 1&nbsp;000');
  return { clips,FIN,titre:'Le sel de la paludière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,tr,sa,inv,q1,r1,q2,r2,ap,f],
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
      else if(T<q1) (T>=t350&&T<inv)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
