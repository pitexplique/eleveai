/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 27 : « Les rollers » (micro ce2_calcul_multiplier_4_8), 11/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-4-8-short.json.
   Ti Margo au club de roller : une paire de rollers a 8 roues. Neuf paires : combien de roues ? A 72, B 17, C 36 → A.
   Réponse : je double trois fois : 9 → 18 → 36 → 72 roues ; « 36 » barré : un double oublié. Commentaire : 13 × 4 = ?
   Dessins propres à l'épisode (suffixe Md27). Ceinture blanche.
   ============================================================ */

/* Une ligne de morceaux écrits chacun à son instant : parts = [[texte, t, couleur]] ; centrée en cx, réduite si plus large que maxW */
function ligneMd27E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push(x+w/2); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un roller vu de côté : (x, yBas) le bas des roues, w la longueur ; lueurs = nombre de roues éclairées (0 → 4) */
function rollerMd27E(c,x,yBas,w,coul='#1c7ed6',{lueurs=0,num0=0}={}){ const r=w*.11, yR=yBas-r;
  /* la chaussure */
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=Math.max(2,w*.012);
  c.beginPath(); c.moveTo(x-w*.46,yR-r*1.4); c.lineTo(x-w*.46,yR-w*.62); c.quadraticCurveTo(x-w*.4,yR-w*.72,x-w*.14,yR-w*.7); c.lineTo(x-w*.1,yR-w*.36);
  c.quadraticCurveTo(x+w*.4,yR-w*.36,x+w*.48,yR-r*1.8); c.lineTo(x+w*.48,yR-r*1.4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-w*.42,yR-w*.6,w*.26,w*.1,w*.03); c.fill();
  c.strokeStyle='#f8f9fa'; c.lineWidth=Math.max(3,w*.02); for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(x-w*.1+k*w*.1,yR-w*.36); c.lineTo(x-w*.04+k*w*.1,yR-w*.48); c.stroke(); }
  /* la platine et les 4 roues */
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(x-w*.47,yR-r*1.5,w*.94,r*.7,r*.3); c.fill();
  for(let i=0;i<4;i++){ const cx=x-w*.36+i*w*.24;
    if(i<lueurs){ c.fillStyle='rgba(255,212,59,.75)'; c.beginPath(); c.arc(cx,yR,r*1.45,0,7); c.fill(); }
    c.fillStyle='#212529'; c.beginPath(); c.arc(cx,yR,r,0,7); c.fill(); c.fillStyle=i<lueurs?'#ffd43b':'#ffa94d'; c.beginPath(); c.arc(cx,yR,r*.5,0,7); c.fill();
    if(num0&&i<lueurs) ecrire(c,String(num0+i),cx,yR-r*2.6,Math.max(40,r*1.5),'#212529'); } }
/* Une paire de rollers : (x, yBas) le centre en bas, w la longueur d'un roller */
function paireMd27E(c,x,yBas,w,coul,{z=1,lueurs=0,num=false}={}){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  rollerMd27E(c,-w*.52,0,w,coul,{lueurs:Math.min(4,lueurs),num0:num?1:0}); rollerMd27E(c,w*.52,0,w,coul,{lueurs:Math.max(0,lueurs-4),num0:num?5:0}); c.restore(); }
/* La piste : ciel, barrière, piste grise et ses lignes */
function pisteMd27E(c){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#adb5bd'; c.fillRect(-200,250,1456,900);
  c.fillStyle='#e03131'; c.fillRect(-200,232,1456,22); c.fillStyle='#f8f9fa'; for(let x=-200;x<1260;x+=80) c.fillRect(x,232,40,22);
  c.strokeStyle='#f8f9fa'; c.lineWidth=6; c.setLineDash([40,30]); [470,690].forEach(y=>{ c.beginPath(); c.moveTo(-200,y); c.lineTo(1260,y); c.stroke(); }); c.setLineDash([]); }

FILMS['fois-4-8']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.235,'01-question':12.765,'01b-reponse':10.24,'02-commentaire':5.615,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAu0=m0('Au'), tClub0=m0('club'), tPaire0=m0('paire'), tHuit0=m0('huit'), tRoues0=m0('roues');
  const mq=(w,k=1)=>mot('01-question',w,k), tNeufQ=mq('Neuf'), tPairesQ=mq('paires'), tCombienQ=mq('combien'), tRouesQ=mq('roues');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), tJeR=mr('Je'), tDoubleR=mr('double'), tFoisR=mr('fois'), t18R=mr('dix-huit'), t36R=mr('trente-six'), t72R=mr('soixante-douze'),
    tRouesR=mr('roues'), t36R2=mr('trente-six',2), tOublieR=mr('oublié'), tDoubleR2=mr('double',2);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t13C=mc('treize'), tFoisC=mc('fois'), t4C=mc('quatre'), tReponds=mc('Réponds');
  const finTitre=tAu0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;
  const COULS=['#1c7ed6','#e03131','#2b8a3e','#ae3ec9','#f08c00','#0c8599','#c2255c','#5f3dc4','#e8590c'];

  /* le bandeau du haut, OPAQUE */
  function bandeau(c,txt,taille=70){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(118,25,820,120,60); c.fill(); ecrire(c,txt,528,85,taille,BL); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 13 × 4 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneMd27E(c,T,528,360,[['13',t13C,BL],['×',tFoisC,JA],['4',t4C,BL],['=',t4C+.3,BL],['?',t4C+.3,JA]],120);
      tab.maj(); return; }

    pisteMd27E(c);
    const enR=T>=r;
    if(T<q){ /* l'accroche : une paire de rollers, 8 roues */
      if(T>=tPaire0) bandeau(c,T>=tHuit0?`1 paire${NBSP}: 8 roues`:'1 paire');
      const n=T>=tHuit0?Math.min(8,Math.floor((T-tHuit0)/.12)+1):0;
      paireMd27E(c,528,560,330,'#1c7ed6',{z:T>=tClub0?zoom(T,tClub0,.4):0,lueurs:n,num:true});
      tab.maj(); return; }
    /* la question : 9 paires en 3 rangées de 3 */
    if(T>=tNeufQ) bandeau(c,enR&&T>=t72R?`9 paires${NBSP}: 72 roues`:(T>=tCombienQ?`9 paires${NBSP}: ? roues`:'9 paires'));
    if(!enR){
      for(let i=0;i<9;i++){ const t=tNeufQ+i*.09; if(T<t) continue;
        paireMd27E(c,215+(i%3)*313,335+Math.floor(i/3)*168,140,COULS[i],{z:zoom(T,t,.4)}); }
      tab.maj(); return; }
    /* la réponse : tableau OPAQUE, je double trois fois */
    c.fillStyle='#212529'; c.beginPath(); c.roundRect(88,180,880,520,28); c.fill();
    if(T>=tDoubleR) etiquetteME(c,'je double 3 fois',528,265,58,{z:zoom(T,tDoubleR,.45),coul:'#e67700'});
    const X=ligneMd27E(c,T,528,440,[['9',r+.1,BL],['→',t18R,JA],['18',t18R,BL],['→',t36R,JA],['36',t36R,BL],['→',t72R,JA],['72',t72R,OK]],104,730);
    [[1,t18R],[3,t36R],[5,t72R]].forEach(([i,t])=>{ if(T>=t) ecrire(c,'× 2',X[i],362,52*Math.min(1.05,zoom(T,t,.4)),JA); });
    if(T>=t36R2){ ecrire(c,'36',300,600,84*Math.min(1.06,zoom(T,t36R2,.4)),CRAIE.faux);
      const u=entreE(T,tDoubleR2,tDoubleR2+.5); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(245,600); c.lineTo(245+110*u,600); c.stroke(); }
      if(T>=tDoubleR2) etiquetteME(c,'un double oublié',640,600,54,{z:zoom(T,tDoubleR2,.45),coul:'#c92a2a'}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(`9 paires de rollers${NBSP}:`,[tNeufQ,tPairesQ,mq('de'),mq('rollers')]),phraseE(`combien de roues${NBSP}?`,[tCombienQ,mq('de',2),tRouesQ])];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`72${NBSP}roues`,[t72R])];

  poserMiniature(outils,q-.3,'9 paires<br>de rollers&nbsp;?',ardoiseMini([['1 paire : 8 roues','#ffd43b'],['9 paires'],['= ? roues']]));
  return { clips,FIN,titre:'Les rollers',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['72',tq('A'),tq('soixante-douze')],['17',tq('B'),tq('dix-sept')],['36',tq('C'),tq('trente-six')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=t72R&&T<t36R2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
