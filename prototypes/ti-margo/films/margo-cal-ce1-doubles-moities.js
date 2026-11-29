/* ============================================================
   Série Ti Margo, calcul CE1 — SHORT 09 : « Les chaussettes du tiroir » (micro ce1_calcul_doubles_moities), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-doubles-moities-short.json.
   Neuf paires de chaussettes. Combien de chaussettes ? Bonne réponse B (18) : une paire, c'est deux ; le double de 9 = 18.
   Commentaire : la moitié de 26 (deux parts égales : 1 barre et 3 cubes chacune). Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur : les mots (« double », « moitié ») ne se touchent plus */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
FILMS['doubles-moities']=function(outils){
  const DUR={'00-accroche':4.87,'01-question':11.84,'01b-reponse':7.815,'02-commentaire':6.59,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans=m0('Dans'), tTiroir=m0('tiroir'), tNeuf0=m0('neuf'), tPaires0=m0('paires');
  const mq=(w,n=1)=>mot('01-question',w,n), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tPaire=mr('paire'), tDeux=mr('deux'), tDouble=mr('double'), tDe=mr('de'), tNeuf=mr('neuf'), t18=mr('dix-huit');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tMoitie=mc('moitié'), tDeC=mc('de'), t26=mc('vingt-six'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* le tiroir ouvert : 3 rangées de 3 paires */
  const PX=[240,528,816], PY=[330,480,630], COUL=['#e03131','#1c7ed6','#2f9e44','#f08c00','#ae3ec9','#0c8599','#e64980','#fab005','#5c7cfa'];
  function tiroir(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    c.fillStyle='#8a5a2b'; c.beginPath(); c.roundRect(70,150,916,560,24); c.fill();
    c.fillStyle='#f3e3c8'; c.beginPath(); c.roundRect(96,176,864,520,14); c.fill();
    c.fillStyle='#6b4423'; c.beginPath(); c.roundRect(438,124,180,32,12); c.fill();
    const rep=T>=r;
    for(let k=0;k<9;k++){ const x=PX[k%3], y=PY[Math.floor(k/3)], t=tNeuf0+k*.07; if(T<t) continue;
      const z=T>=tPaires0+.8?1:zoom(T,t,.4);
      const lu=(k===0&&((T>=tQCombien&&T<r)||(rep&&T>=tPaire&&T<tDouble)))?.9:(rep&&T>=tNeuf&&T<t18+1?.6:0);
      chaussetteE(c,x-38,y-62,1.0,COUL[k],{z,lueur:lu}); chaussetteE(c,x+38,y-62,1.0,COUL[k],{z,lueur:lu});
    }
    if(rep&&T>=tDeux&&T<t18) rondNombreE(c,'2',PX[0]+148,PY[0]-70,44,{z:zoom(T,tDeux,.5),coul:CRAIE.jaune}); }

  /* commentaire : 26 en deux parts égales */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    if(T>=t26){ costumeE(c,150,600,34,1,3,{zb:()=>zoom(T,t26,.4),zu:i=>zoom(T,t26+.1+i*.08,.4)});
      costumeE(c,640,600,34,1,3,{zb:()=>zoom(T,t26+.35,.4),zu:i=>zoom(T,t26+.45+i*.08,.4)});
      rondNombreE(c,'26',528,190,52,{z:zoom(T,t26,.5)}); }
    if(T>=t26+.8){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.setLineDash([16,12]); c.beginPath(); c.moveTo(528,260); c.lineTo(528,640); c.stroke(); c.setLineDash([]); }
    bandeauE(c,528,80,900,110,entreE(T,tMoitie-.2,tMoitie+.1));
    formuleM(c,T,528,80,['moitié','de','26','=','?'],[tMoitie,tDeC,t26,t26+.4,t26+.4],84,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    tiroir(c,T);
    if(T<r){ if(T>=tNeuf0){ bandeauE(c,528,70,420,104,entreE(T,tNeuf0-.2,tNeuf0+.1)); ecrire(c,'9 paires',528,70,80*zoom(T,tNeuf0,.4),CRAIE.blanc); } }
    else if(T<tDouble){ bandeauE(c,528,70,560,104,entreE(T,tPaire-.2,tPaire+.1)); if(T>=tPaire) formuleM(c,T,528,70,['1','paire','=','2'],[tPaire,tPaire,tDeux,tDeux],78,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
    else { bandeauE(c,528,70,720,104,1);
      formuleM(c,T,528,70,['double','de','9','=','18'],[tDouble,tDe,tNeuf,t18,t18],78,[CRAIE.jaune,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de chaussettes en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];

  poserMiniature(outils,q+1.4,'9 paires :<br>combien de<br>chaussettes ?',ardoiseMini([['double','#ffd43b'],['de 9 = ?']],390));
  return { clips,FIN,titre:'Les chaussettes du tiroir',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['11',tq('A'),tq('onze')],['18',tq('B'),tq('dix-huit')],['9',tq('C'),tq('neuf')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('double de 9 = 18',[tDouble,tDe,tNeuf,t18,t18])],suite:[] },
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
      else if(T<com){ T>=t18?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
