/* ============================================================
   Série Ti Margo, calcul CP — SHORT 09 : « Le manège » (micro cp_add_sous_defi), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-add-sous-defi-short.json.
   Sur le manège, 6 enfants ; 2 descendent, 5 montent. Combien ? Bonne réponse A (9) : 6 − 2 = 4 ; 4 + 5 = 9.
   Commentaire : 20 + 3 = 23 ; 23 − 3 = ? (2 barres de dix et 3 cubes). Ceinture blanche.
   ============================================================ */

/* Le manège : le toit rayé (en haut), le mât, le plancher rond (yP = le dessus du plancher) */
function manegeToitE_asd(c,T){ const x=528;
  c.fillStyle='#fcc419'; c.fillRect(x-10,150,20,420);
  const n=10, w=960, y=150;
  for(let i=0;i<n;i++){ c.fillStyle=i%2?'#f8f9fa':'#e03131'; c.beginPath(); c.moveTo(x,20); c.lineTo(x-w/2+i*w/n,y); c.lineTo(x-w/2+(i+1)*w/n,y); c.closePath(); c.fill(); }
  for(let i=0;i<n;i++){ c.fillStyle=i%2?'#e03131':'#f8f9fa'; c.beginPath(); c.arc(x-w/2+(i+.5)*w/n,y,w/n/2,0,Math.PI); c.fill(); }
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,20,16,0,7); c.fill();
  for(let i=0;i<=n;i++){ const b=.5+.5*Math.sin(T*5+i); c.fillStyle=`rgba(255,236,153,${.5+.5*b})`; c.beginPath(); c.arc(x-w/2+i*w/n,y+4,7,0,7); c.fill(); } }
function manegePlancherE_asd(c,yP){ c.fillStyle='#862e9c'; c.beginPath(); c.ellipse(528,yP+26,500,44,0,0,7); c.fill();
  c.fillStyle='#be4bdb'; c.beginPath(); c.ellipse(528,yP,500,40,0,0,7); c.fill(); c.strokeStyle='#fcc419'; c.lineWidth=5; c.stroke(); }

FILMS['add-sous-defi']=function(outils){
  const DUR={'00-accroche':7.715,'01-question':12.17,'01b-reponse':7.165,'02-commentaire':9.875,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tSur=m0('Sur'), tSix0=m0('six'), tDeux0=m0('Deux'), tDesc=m0('descendent'), tCinq0=m0('Cinq'), tMontent=m0('montent');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tSix=mr('Six'), tMoins=mr('moins'), tDeux=mr('deux'), tQuatre=mr('quatre'), tQuatre2=mr('Quatre',2), tPlus=mr('plus'), tCinq=mr('cinq'), tNeuf=mr('neuf');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tVingt=mc('vingt'), tPlusC=mc('plus'), tTroisC=mc('trois'), tEgale=mc('égale'), tVT=mc('vingt-trois'),
    tCombienC=mc('Combien'), tVT2=mc('vingt-trois',2), tMoinsC=mc('moins'), tTroisC2=mc('trois',2), tDis=mc('Dis-le');
  const finTitre=tSur-.08;

  /* 9 places sur le plancher ; 6 enfants au début (places 0 à 5) ; 0 et 1 descendent ; 5 arrivent sur 0, 1, 6, 7, 8 */
  const YP=590, PL=i=>130+i*99.5;
  const DEBUT=[0,1,2,3,4,5], PARTENT=[0,1], RESTENT=[2,3,4,5], ARRIVENT=[0,1,6,7,8];
  const tPart=j=>tDesc+j*.35, tArr=j=>tMontent+j*.3;
  function enfant(c,x,y,k,{lueur=0,z=1,bras=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,y); const s=Math.min(1.12,z); c.scale(s,s); enfantE(c,0,0,1.1,{k,lueur,T,bras}); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 20 + 3 = 23 ; 23 − 3 = ? */
      c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      if(T>=tVingt) costumeE(c,330,560,32,2,0,{zb:i=>zoom(T,tVingt+i*.15,.4)});
      if(T>=tTroisC) costumeE(c,530,560,32,0,3,{zu:i=>zoom(T,tTroisC+i*.12,.4)});
      if(T>=tVingt) formuleE(c,T,528,110,['20','+','3','=','23'],[tVingt,tPlusC,tTroisC,tEgale,tVT],100);
      if(T>=tVT2){ bandeauE(c,528,640,560,120,entreE(T,tVT2-.2,tVT2+.1)); formuleE(c,T,528,640,['23','−','3','=','?'],[tVT2,tMoinsC,tTroisC2,tTroisC2+.3,tTroisC2+.5],100,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
      tab.maj(); return; }

    c.fillStyle='#1c3d5a'; c.fillRect(0,0,1056,720); c.fillStyle='#2b8a3e'; c.fillRect(0,640,1056,80);
    manegeToitE_asd(c,T); manegePlancherE_asd(c,YP);
    const enRep=T>=r;
    /* les enfants restés (et ceux qui partent, avant leur saut) */
    DEBUT.forEach((p,k)=>{ const t=tSix0+k*.1; if(T<t&&!enRep) return;
      const j=PARTENT.indexOf(p);
      if(j>=0&&T>=tPart(j)){ /* il saute du plancher et reste en bas, à gauche */
        const u=entreE(T,tPart(j),tPart(j)+.6), [x,y]=sautE([PL(p),YP],[-70-j*90,712],u,120);
        enfant(c,x,y,k,{T,z:1}); return; }
      const lu=enRep&&T>=tSix&&T<tQuatre2?(RESTENT.includes(p)?.75:0):0;
      enfant(c,PL(p),YP,k,{lueur:lu,T,z:enRep?1:zoom(T,t,.4)}); });
    /* les 5 qui arrivent par la droite et montent */
    ARRIVENT.forEach((p,j)=>{ const t=tArr(j); if(T<t-1&&!enRep) return;
      const u=enRep?1:entreE(T,t-1,t+.4), [x,y]=sautE([1110,712],[PL(p),YP],u,140);
      const lu=enRep&&T>=tCinq&&T<tNeuf+.8?.75:0;
      enfant(c,x,y,j+2,{lueur:lu,T,bras:u>=1&&T<tArr(4)+1?.6:0}); });
    /* les nombres : 6, − 2, + 5 */
    if(!enRep){
      if(T>=tSix0) rondNombreE(c,'6',528,250,60,{z:zoom(T,tSix0,.5)});
      if(T>=tDeux0) ecrire(c,'− 2',150,260,96*zoom(T,tDeux0,.4),CRAIE.faux);
      if(T>=tCinq0) ecrire(c,'+ 5',906,260,96*zoom(T,tCinq0,.4),CRAIE.ok);
    } else {
      bandeauE(c,528,262,540,110,entreE(T,tSix-.2,tSix+.1)); if(T>=tSix&&T<tQuatre2) formuleE(c,T,528,262,['6','−','2','=','4'],[tSix,tMoins,tDeux,tQuatre,tQuatre],92);
      if(T>=tQuatre2){ bandeauE(c,528,262,540,110,1); formuleE(c,T,528,262,['4','+','5','=','9'],[tQuatre2,tPlus,tCinq,tNeuf,tNeuf],92); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd("Combien d'enfants sur le manège ?")];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 − 2 = 4 ; 4 + 5 = 9',[tSix,tMoins,tDeux,tQuatre,tQuatre,tQuatre,tQuatre2,tPlus,tCinq,tNeuf,tNeuf]);

  poserMiniature(outils,q-.3,'6, − 2,<br>+ 5 ?',ardoiseMini([['6 − 2 + 5','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Le manège',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['9',tq('A'),tq('neuf')],['13',tq('B'),tq('treize')],['4',tq('C'),tq('quatre')]],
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
      else if(T<com){ T>=tNeuf?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
