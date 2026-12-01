/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 13 : « Les cerises du gâteau » (micro ce1_entier_defi), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-defi-short.json.
   Un gâteau géant couvert de cerises ; indices : entre 100 et 200, 5 dizaines, 0 unité. Bonne réponse B (150).
   À la réponse, le tableau C D U : 1, 5, 0 → 150. Commentaire : avec 3, 9 et 1, le plus petit nombre ? Ceinture blanche.
   ============================================================ */

/* Un indice dans une pastille (centre, largeur) ; ok : coche verte */
/* (x = le bord GAUCHE de la pastille ; la place de la coche est toujours réservée à droite du texte) */
function indiceEx13E(c,txt,x,y,{z=1,ok=0,taille=56}={}){ if(z<=0) return; const k=Math.min(1.12,z), tw=.53*taille*txt.length, w=tw+116;
  c.save(); c.translate(x+w/2,y); c.scale(k,k);
  c.fillStyle='rgba(33,37,41,.82)'; c.strokeStyle='#ffd43b'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-44,w,88,44); c.fill(); c.stroke();
  ecrire(c,txt,-w/2+30+tw/2,3,taille,CRAIE.jaune);
  if(ok>0){ c.save(); c.globalAlpha=Math.min(1,ok); ecrire(c,'✓',w/2-42,2,56,CRAIE.ok); c.restore(); }
  c.restore(); }
/* Le tableau C D U : trois cases (x = le milieu de la case D, y = le milieu des cases) ; ch = [c, d, u] (texte ou '') */
function cduEx13E(c,x,y,ch,{w=120,h=130,taille=96,lu=[0,0,0],cols=[]}={}){ const K=['C','D','U'], CO=['#ff8787','#74c0fc','#69db7c'];
  K.forEach((k,i)=>{ const cx=x+(i-1)*w;
    if(lu[i]>0){ c.fillStyle=`rgba(255,212,59,${.45*lu[i]})`; c.beginPath(); c.roundRect(cx-w/2-6,y-h/2-6,w+12,h+12,16); c.fill(); }
    c.fillStyle='rgba(33,37,41,.85)'; c.strokeStyle=CO[i]; c.lineWidth=5; c.beginPath(); c.roundRect(cx-w/2+4,y-h/2,w-8,h,14); c.fill(); c.stroke();
    ecrire(c,k,cx,y-h/2-30,44,CO[i]);
    if(ch[i]) ecrire(c,ch[i],cx,y+4,taille,cols[i]||CRAIE.blanc); }); }
/* Un biscuit rond avec un chiffre en chocolat (centre, rayon) */
function biscuitChiffreEx13E(c,x,y,r,d,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.arc(0,0,r*1.35,0,7); c.fill(); }
  c.fillStyle='#e8a15c'; c.strokeStyle='#a0522d'; c.lineWidth=5; c.beginPath(); c.arc(0,0,r,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(160,82,45,.4)'; c.lineWidth=3; c.beginPath(); c.arc(0,0,r*.8,0,7); c.stroke();
  ecrire(c,d,0,r*.06,r*1.25,'#5c2d0e'); c.restore(); }

FILMS['defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.17,'01-question':12.595,'01b-reponse':7.165,'02-commentaire':8.885,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDevine0=m0('Devine'), tCerises0=m0('cerises'), tGateau0=m0('gâteau'), tCents0=m0('cents'), tDiz0=m0('dizaines'), tUnite0=m0('unité');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tCentaine=mr('centaine'), tDizR=mr('dizaines'), tZeroR=mr('zéro'), tUniteR=mr('unité'), tCinquanteR=mr('cinquante');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tNeufC=mc('neuf'), tUnC=mc('un'), tPetitC=mc('petit'), tDis=mc('Dis-le'), tToiC=mc('toi');
  const finTitre=tDevine0-.08;

  /* les cerises sur le gâteau : toujours aux mêmes places */
  const CER=[]; for(let i=0;i<26;i++){ CER.push([-200+(i*83)%400+((i*37)%30), -14-((i*53)%70)]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 3, 9, 1 ; le plus petit nombre ? */
      c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720);
      [['3',tTroisC],['9',tNeufC],['1',tUnC]].forEach(([d,t],i)=>{ if(T>=t) biscuitChiffreEx13E(c,250+i*278,330,118,d,{z:zoom(T,t,.45)}); });
      if(T>=tToiC) ecrire(c,'À toi !',528,110,84*zoom(T,tToiC,.4),'#c2255c');
      if(T>=tPetitC){ bandeauE(c,528,600,740,110,entreE(T,tPetitC-.2,tPetitC+.1)); ecrire(c,'le plus petit ?',528,602,70*zoom(T,tPetitC,.4),'#ffd43b'); }
      tab.maj(); return; }

    /* la pâtisserie : le gâteau géant à droite, les indices à gauche */
    c.fillStyle='#fff0f6'; c.fillRect(0,0,1056,720); c.fillStyle='#e9c46a'; c.fillRect(0,640,1056,80);
    if(T>=tGateau0-.4){ const u=zoom(T,tGateau0-.4,.45); if(u>0){ const top=gateauCraie(c,770,620,470,u);
      for(let i=0;i<CER.length;i++) if(T>=tCerises0-.2+i*.03) ceriseCraie(c,770+CER[i][0]*.95,top+CER[i][1]+30,17,1); } }
    if(T>=q&&T<r&&T>=tCombien) rondNombreE(c,'?',790,190,80,{z:zoom(T,tCombien,.5),coul:'#e67700'});
    if(T>=r&&T>=tCinquanteR){ const z=zoom(T,tCinquanteR,.5), k=Math.min(1.15,z); rondNombreE(c,'',790,190,96,{z,coul:CRAIE.ok}); if(z>0){ c.save(); c.translate(790,190); c.scale(k,k); ecrire(c,'150',0,8,90,CRAIE.ok); c.restore(); } }
    const ok=t=>T>=r&&T>=t?entreE(T,t,t+.3):0;
    if(T>=tCents0) indiceEx13E(c,'entre 100 et 200',24,90,{z:zoom(T,tCents0,.45),ok:ok(tCentaine)});
    if(T>=tDiz0) indiceEx13E(c,'5 dizaines',24,200,{z:zoom(T,tDiz0,.45),ok:ok(tDizR)});
    if(T>=tUnite0) indiceEx13E(c,'0 unité',24,310,{z:zoom(T,tUnite0,.45),ok:ok(tUniteR)});
    if(T>=r&&T>=tCentaine){ cduEx13E(c,215,540,[T>=tCentaine?'1':'',T>=tDizR?'5':'',T>=tZeroR?'0':''],{w:124,h:130,lu:[0,0,T>=tZeroR&&T<tUniteR+.6?.8:0]}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cerises ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE(`1${NBSP}centaine, 5${NBSP}dizaines, 0${NBSP}unité${NBSP}:`,[tCentaine,tDizR,tUniteR]);
  const rep2=phraseE(`150${NBSP}cerises${NBSP}!`,[tCinquanteR]);

  poserMiniature(outils,q-.3,'Combien<br>de cerises ?',ardoiseMini([['entre 100 et 200','#ffd43b'],['5 dizaines'],['0 unité']]));
  return { clips,FIN,titre:'Les cerises du gâteau',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['105',tq('A'),tq('cinq')],['150',tq('B'),tq('cinquante')],['50',tq('C'),tq('cinquante',2)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tCinquanteR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
