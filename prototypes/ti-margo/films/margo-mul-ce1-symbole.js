/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 02 : « Les fenêtres de l'immeuble » (micro ce1_multiplication_symbole), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-symbole-short.json.
   Un immeuble de six étages, deux fenêtres à chaque étage. Quel calcul ? Bonne réponse A (6 × 2) : 6 × 2 = 12.
   Commentaire : 7 + 7 + 7 = ? × ? (trois rangées de sept billes). Dès l'épisode 02 : « × » écrit, la voix dit « fois ». Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot : chaque morceau prend au moins sa vraie largeur */
function formuleMs2(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)+(s.length>1&&/^[0-9?]+$/.test(s)?taille*.12:0)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

FILMS['symbole']=function(outils){
  const DUR={'00-accroche':6.565,'01-question':13.575,'01b-reponse':7.065,'02-commentaire':8.28,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tImm=m0("L'immeuble"), tSix0=m0('six'), tEtages0=m0('étages'), tChaque0=m0('chaque'), tDeux0=m0('deux'), tFen0=m0('fenêtres');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tDeuxR=mr('Deux'), tFenR=mr('fenêtres'), tSixR=mr('six'), tFoisR=mr('fois'), tSix=mr('Six',2), tFois=mr('fois',2), tDeux=mr('deux',2), tDouze=mr('douze');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tS7=[1,2,3].map(n=>mc('sept',n)), tPc=[mc('plus'),mc('plus',2)], tSigne=mc('signe'), tFoisC=mc('fois'), tDis=mc('Dis-le');
  const finTitre=tImm-.08;

  /* l'immeuble : 6 étages de 2 fenêtres, du bas vers le haut */
  const IX=570, IW=500, SOL=690, EH=92, NE=6;
  const yEt=k=>SOL-(k+1)*EH;       /* le haut de l'étage k (0 = le rez-de-chaussée) */
  const tEt=k=>tImm+.1+k*.12;
  const tLu=k=>tDeuxR+k*((tFoisR+.25-tDeuxR)/NE);   /* les étages s'allument un à un : « deux fenêtres, six fois » */
  function ville(c){ c.fillStyle='#1b2a4a'; c.fillRect(0,0,1056,720);
    c.fillStyle='rgba(255,255,255,.75)'; for(let k=0;k<22;k++){ c.beginPath(); c.arc((k*173)%1056,30+(k*97)%240,2.5,0,7); c.fill(); }
    c.fillStyle='#2b3a5a'; c.fillRect(0,SOL,1056,30); c.fillStyle='#495057'; c.fillRect(0,SOL+30,1056,10); }
  function immeuble(c,T){ const enRep=T>=r;
    for(let k=0;k<NE;k++){ const t=tEt(k); if(T<t) continue; const z=enRep?1:zoom(T,t,.3), y=yEt(k);
      c.save(); c.translate(IX,y+EH); c.scale(1,Math.min(1,z)); c.translate(-IX,-(y+EH));
      const lu=enRep&&T>=tLu(k)&&T<tDouze+.6?1:0;
      c.fillStyle=k%2?'#e9b384':'#dfa673'; c.strokeStyle='#7a4a2a'; c.lineWidth=4; c.fillRect(IX-IW/2,y,IW,EH); c.strokeRect(IX-IW/2,y,IW,EH);
      if(lu){ c.strokeStyle='rgba(255,212,59,.95)'; c.lineWidth=10; c.strokeRect(IX-IW/2-8,y+4,IW+16,EH-8); }
      [-1,1].forEach(sx=>{ const wx=IX+sx*120, on=T>=tDeux0+k*.08;
        c.fillStyle=on?(lu?'#fff3bf':'#ffd43b'):'#343a40'; c.strokeStyle='#f8f9fa'; c.lineWidth=5;
        c.beginPath(); c.roundRect(wx-80,y+16,160,EH-32,6); c.fill(); c.stroke();
        c.strokeStyle='rgba(122,74,42,.8)'; c.lineWidth=4; c.beginPath(); c.moveTo(wx,y+16); c.lineTo(wx,y+EH-16); c.stroke(); });
      c.restore();
      if(T>=tDeux0+k*.08) rondNombreE(c,'2',IX+IW/2+60,y+EH/2,38,{z:zoom(T,tDeux0+k*.08,.5),coul:lu?CRAIE.ok:CRAIE.jaune}); }
    if(T>=tEt(NE-1)){ c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(IX-IW/2-16,yEt(NE-1)-20,IW+32,22,6); c.fill(); c.stroke(); }
    /* la porte d'entrée */
    if(T>=tEt(0)){ c.fillStyle='#8a5a2b'; c.fillRect(IX-30,SOL-56,60,56); } }

  /* commentaire : trois rangées de sept billes */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    const COUL=['#ff6b6b','#4dabf7','#51cf66'];
    for(let j=0;j<3;j++){ if(T<tS7[j]) continue;
      for(let i=0;i<7;i++){ const t=tS7[j]+i*.04; billeE(c,144+i*128,410+j*120,52,COUL[j],T>=t?zoom(T,t,.35):0); } }
    bandeauE(c,528,90,600,120,entreE(T,tS7[0]-.2,tS7[0]+.1));
    formuleMs2(c,T,528,90,['7','+','7','+','7'],[tS7[0],tPc[0],tS7[1],tPc[1],tS7[2]],96,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
    if(T>=tSigne){ bandeauE(c,528,232,460,110,entreE(T,tSigne-.2,tSigne+.1));
      formuleMs2(c,T,528,232,['=','?','×','?'],[tSigne,tSigne,tFoisC,tFoisC],92,[CRAIE.blanc,CRAIE.jaune,CRAIE.jaune,CRAIE.jaune]); } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    ville(c); immeuble(c,T);
    if(T<r){
      if(T>=tSix0){ bandeauE(c,150,400,262,96,entreE(T,tSix0-.2,tSix0+.1)); formuleMs2(c,T,150,400,['6','étages'],[tSix0,tEtages0],58,[CRAIE.blanc,CRAIE.blanc]); }
      if(T>=tDeux0){ bandeauE(c,IX,58,470,100,entreE(T,tDeux0-.2,tDeux0+.1)); formuleMs2(c,T,IX,58,['2','fenêtres'],[tDeux0,tFen0],70,[CRAIE.jaune,CRAIE.jaune]); }
      if(T>=tQuel) ecrire(c,'?',985,250,130*zoom(T,tQuel,.5),CRAIE.jaune);
    } else {
      if(T<tSix){ bandeauE(c,528,58,660,100,entreE(T,tDeuxR-.2,tDeuxR+.1));
        formuleMs2(c,T,528,58,['2','fenêtres,','6','fois'],[tDeuxR,tFenR,tSixR,tFoisR],64,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc]); }
      else { bandeauE(c,528,58,560,104,1);
        formuleMs2(c,T,528,58,['6','×','2','=','12'],[tSix,tFois,tDeux,tDouze,tDouze],86,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
      { bandeauE(c,150,400,262,96,1); formuleMs2(c,T,150,400,['6','étages'],[r,r],58,[CRAIE.blanc,CRAIE.blanc]); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel calcul pour toutes les fenêtres ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 × 2 = 12',[tSix,tFois,tDeux,tDouze,tDouze]);

  poserMiniature(outils,q-.3,'6 étages,<br>2 fenêtres :<br>quel calcul ?',ardoiseMini([['6 × 2','#ffd43b'],['ou 6 + 2 ?']]));
  return { clips,FIN,titre:"Les fenêtres de l'immeuble",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['6 × 2',tq('A'),tq('deux')],['6 + 2',tq('B'),tq('deux',2)],['6 × 6',tq('C'),tq('six',4)]],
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
      else if(T<com){ T>=tDouze?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
