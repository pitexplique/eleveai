/* ============================================================
   Série Ti Margo, problèmes CE2 — SHORT 03 : « Les timbres de papi » (micro ce2_probleme_comparaison), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce2-comparaison-short.json.
   Papi a 120 timbres, c'est 40 de plus que mamie : deux barres (papi 120, mamie ?, l'écart 40). Bonne réponse A (80) ; 120 − 40 = 80.
   Commentaire : un chien de 30 kg, le chat pèse 26 kg de moins ; « ? ». Ceinture blanche.
   ============================================================ */

/* Un album de timbres ouvert (centre x, y du haut ; w), n timbres visibles sur 12 */
function albumS3E(c,x,y,w,n,{lueur=0,coul='#c92a2a'}={}){ const h=w*.6;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.35*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-14,w+28,h+28,18); c.fill(); }
  c.fillStyle=coul; c.beginPath(); c.roundRect(x-w/2-8,y-8,w+16,h+16,12); c.fill();
  c.fillStyle='#fffdf5'; c.fillRect(x-w/2,y,w/2-3,h); c.fillRect(x+3,y,w/2-3,h);
  const T=['#4dabf7','#69db7c','#ffa94d','#f783ac','#9775fa','#ffd43b'];
  for(let i=0;i<12;i++){ if(i>=n) continue; const page=i<6?-1:1, j=i%6, px=x+page*w/4+((j%3)-1)*w*.13, py=y+h*.28+Math.floor(j/3)*h*.42;
    c.fillStyle='#fff'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.fillRect(px-w*.05,py-w*.065,w*.1,w*.13); c.strokeRect(px-w*.05,py-w*.065,w*.1,w*.13);
    c.fillStyle=T[(i*5)%6]; c.fillRect(px-w*.035,py-w*.05,w*.07,w*.1); } }
/* Le chien (assis de face, simple) */
function chienS3E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#c08550'; c.beginPath(); c.ellipse(0,-60,52,62,0,0,7); c.fill(); c.beginPath(); c.arc(0,-140,44,0,7); c.fill();
  c.fillStyle='#8a5a2b'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*42,-140,14,32,sx*.3,0,7); c.fill(); }
  c.fillStyle='#fff3e0'; c.beginPath(); c.ellipse(0,-122,22,16,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(0,-130,7,0,7); c.fill(); for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*16,-152,5,0,7); c.fill(); }
  c.fillStyle='#c08550'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*24,-6,16,10,0,0,7); c.fill(); } c.restore(); }
function partS3E(c,x0,L,y,h,txt,coul,{taille=70,qLueur=0,tiret=0}={}){ c.fillStyle=coul; c.strokeStyle=CRAIE.blanc; c.lineWidth=6; if(tiret) c.setLineDash([14,10]);
  c.beginPath(); c.roundRect(x0,y,L,h,8); c.fill(); c.stroke(); c.setLineDash([]);
  if(txt!=null){ const qq=txt==='?'; if(qq&&qLueur>0){ c.fillStyle=`rgba(255,212,59,${.35*qLueur})`; c.beginPath(); c.arc(x0+L/2,y+h/2,h*.6,0,7); c.fill(); }
    ecrire(c,txt,x0+L/2,y+h/2+taille*.05,taille,qq?CRAIE.jaune:CRAIE.blanc); } }

FILMS['comparaison']=function(outils){
  const DUR={'00-accroche':6.33,'01-question':12.83,'01b-reponse':9.47,'02-commentaire':11.735,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tPapi0=m0('Papi'), tCent0=m0('cent'), tQuarante0=m0('quarante'), tPlus0=m0('plus'), tMamie0=m0('mamie');
  const tMamieQ=mot('01-question','mamie');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tPapi=mr('papi'), tMamie=mr('Mamie'), tMoinsDit=mr('moins'), tCent=mr('Cent'), tMoins=mr('moins',2), tQuarante=mr('quarante'), tQV=mr('quatre-vingts');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tChien=mc('chien'), tTrenteC=mc('trente'), tChat=mc('chat'), tVSC=mc('vingt-six'), tMoinsC=mc('moins'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tPapi0-.08;
  const brille=T=>.6+.4*Math.sin(T*4);
  const BX=128, BW=800, LM=BW*80/120;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le chien 30 kg, le chat ? */
      if(T>=tChien){ balanceE(c,290,680,1.4,{ecran:T>=tTrenteC?'30 kg':''}); chienS3E(c,290,416,1.4); }
      if(T>=tChat){ balanceE(c,770,680,1.4,{ecran:'?',coulEcran:CRAIE.jaune}); chatE(c,770,416,1.6,{T}); }
      if(T>=tVSC){ bandeauE(c,528,70,620,100,1); ecrire(c,'26 kg de moins',528,74,70*Math.min(1,zoom(T,tVSC,.4)),'#ffa8a8'); }
      if(T>=tCombienC) rondNombreE(c,'?',990,120,46,{z:zoom(T,tCombienC,.5)});
      tab.maj(); return; }

    const qv=T>=r&&T>=tQV;
    /* les deux albums */
    if(T>=tPapi0){ albumS3E(c,280,40,380,12,{lueur:T>=r&&T>=tPapi&&T<tMamie?.7:0}); ecrire(c,'papi',280,300,52,CRAIE.blanc); }
    if(T>=tMamie0){ albumS3E(c,776,40,380,qv?8:0,{coul:'#7048e8',lueur:T>=r&&T>=tMamie&&T<tCent?.7:0}); ecrire(c,'mamie',776,300,52,CRAIE.blanc);
      if(!qv) ecrire(c,'?',776,160,130,'#e8590c'); }
    /* les barres : papi 120 ; mamie ? ; l'écart 40 */
    if(T>=tCent0) partS3E(c,BX,BW,350,100,'120','rgba(201,42,42,.4)');
    if(T>=tMamie0){ partS3E(c,BX,LM,490,100,qv?'80':'?','rgba(112,72,232,.4)',{qLueur:(T>=tMamieQ&&T<r)||(T>=r&&T<tQV)?brille(T):0});
      partS3E(c,BX+LM,BW-LM,490,100,null,'rgba(255,255,255,.05)',{tiret:1}); }
    if(T>=tQuarante0){ const z=Math.min(1,zoom(T,tQuarante0,.4)); c.strokeStyle='#ffa94d'; c.lineWidth=5; c.beginPath(); c.moveTo(BX+LM,610); c.lineTo(BX+LM,628); c.lineTo(BX+BW,628); c.lineTo(BX+BW,610); c.stroke();
      ecrire(c,T>=tPlus0?'40 de plus':'40',BX+LM+(BW-LM)/2,672,56*z,'#ffa94d'); }
    if(T>=r&&T>=tCent){ bandeauE(c,528,180,620,120,entreE(T,tCent-.2,tCent+.1));
      formuleE(c,T,528,180,['120','−','40','=','80'],[tCent,tMoins,tQuarante,tQV,tQV],92,[CRAIE.blanc,CRAIE.blanc,'#ffa94d',CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de timbres a mamie ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('120 − 40 = 80',[tCent,tMoins,tQuarante,tQV,tQV]);

  poserMiniature(outils,q-.3,'De plus,<br>de moins',ardoiseMini([['papi : 120','#ffd43b'],['40 de plus'],['mamie : ?']]));
  return { clips,FIN,titre:'Les timbres de papi',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['80',tq('A'),tq('quatre-vingts')],['160',tq('B'),tq('soixante')],['40',tq('C'),tq('quarante')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tQV?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
