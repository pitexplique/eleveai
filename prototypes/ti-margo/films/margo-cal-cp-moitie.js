/* ============================================================
   Série Ti Margo, calcul CP — SHORT 13 : « Les ballons des jumeaux » (micro cp_calcul_moitie), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-moitie-short.json.
   Deux jumeaux, 12 ballons attachés ensemble ; chacun en veut autant. Bonne réponse B (6) : 6 + 6 = 12, la moitié de 12, 6.
   Commentaire : 2 barres de dix : la moitié de 20 ? Ceinture blanche.
   ============================================================ */

/* Un ballon sans ficelle (la ficelle est tirée à part, jusqu'à la main ou au nœud) */
function ballonE_moi(c,x,y,r,coul,z=1,lueur=0){ if(z<=0) return; r*=Math.min(1.2,z);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,r*1.6,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=2; c.beginPath(); c.ellipse(x,y,r,r*1.2,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-r*.18,y+r*1.32); c.lineTo(x+r*.18,y+r*1.32); c.lineTo(x,y+r*1.15); c.fill();
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x-r*.38,y-r*.42,r*.2,r*.32,-.4,0,7); c.fill(); }
const COUL_moi=['#ff6b6b','#4dabf7','#fcc419','#51cf66','#cc5de8','#ff922b'];

FILMS['moitie']=function(outils){
  const DUR={'00-accroche':5.75,'01-question':12.245,'01b-reponse':7.135,'02-commentaire':6.465,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tLes=m0('Les'), tJumeaux=m0('jumeaux'), tDouze0=m0('douze'), tChacun0=m0('Chacun'), tAutant=m0('autant');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tSix=mr('Six'), tPlus=mr('plus'), tSix2=mr('six',2), tDouze=mr('douze'), tMoitie=mr('moitié'), tDouze2=mr('douze',2), tSix3=mr('six',3);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tMoitieC=mc('moitié'), tVingt=mc('vingt'), tDis=mc('Dis-le');
  const finTitre=tLes-.08;

  /* les deux jumeaux ; leurs mains (bras levés) ; les 12 ballons : en grappe au milieu, puis 6 au-dessus de chacun */
  const EX=[230,826], YB=630, S=1.6, R=40;
  const MAIN=[[EX[0]+105,YB-286],[EX[1]-105,YB-286]], NOEUD=[528,470];
  const GRAPPE=[...Array(12)].map((_,i)=>{ const lig=Math.floor(i/4), col=i%4; return [528+(col-1.5)*92+(lig===1?0:0),175+lig*88]; });
  /* les colonnes 0-1 vont à gauche, 2-3 à droite */
  const COTE=GRAPPE.map((_,i)=>i%4<2?0:1);
  const PLACE=GRAPPE.map((_,i)=>{ const k=COTE[i], rang=[...Array(i+1).keys()].filter(j=>COTE[j]===k).length-1;
    return [EX[k]+(rang%3-1)*84,170+Math.floor(rang/3)*80]; });
  const mel=(a,b,p)=>a+(b-a)*p;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 2 barres de dix : la moitié de 20 ? */
      c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
      costumeE(c,430,650,48,2,0,{zb:i=>zoom(T,com+.4+i*.15,.4)});
      if(T>=com+.6) rondNombreE(c,'20',640,420,50,{z:zoom(T,com+.6,.5)});
      if(T>=tMoitieC){ bandeauE(c,528,90,700,120,entreE(T,tMoitieC-.2,tMoitieC+.1)); ecrire(c,'moitié de 20 ?',528,92,88*zoom(T,tMoitieC,.4),CRAIE.jaune); }
      tab.maj(); return; }
    /* le ciel et l'herbe */
    c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,720); c.fillStyle='#69db7c'; c.fillRect(0,540,1056,180);
    const enRep=T>=r;
    const pG=enRep?douxE(Math.min(1,Math.max(0,(T-tSix+.3)/1))):0, pD=enRep?douxE(Math.min(1,Math.max(0,(T-tSix2+.3)/1))):0;
    const luM=enRep&&T>=tMoitie&&T<tSix3+.7?.6:0;
    /* les ficelles, puis les ballons */
    c.strokeStyle='#495057'; c.lineWidth=3;
    GRAPPE.forEach(([gx,gy],i)=>{ const k=COTE[i], p=k?pD:pG, [px,py]=PLACE[i];
      const x=mel(gx,px,p), y=mel(gy,py,p), [hx,hy]=p>=.98?MAIN[k]:[mel(NOEUD[0],MAIN[k][0],p),mel(NOEUD[1],MAIN[k][1],p)];
      if(T<tDouze0-.6&&!enRep) return;
      c.beginPath(); c.moveTo(x,y+R*1.3); c.quadraticCurveTo((x+hx)/2+10,(y+hy)/2,hx,hy); c.stroke(); });
    if(!enRep&&T>=tDouze0-.6) rubanE(c,NOEUD[0],NOEUD[1],'#e64980',1.2);
    GRAPPE.forEach(([gx,gy],i)=>{ const k=COTE[i], p=k?pD:pG, [px,py]=PLACE[i];
      const t=tDouze0-.6+i*.06; if(T<t&&!enRep) return;
      const x=mel(gx,px,p)+Math.sin(T*1.6+i)*3, y=mel(gy,py,p)+Math.cos(T*1.3+i)*3;
      const luG=enRep&&((k===0&&T>=tSix&&T<tSix+.9)||(k===1&&T>=tSix2&&T<tSix2+.9))?.7:luM;
      ballonE_moi(c,x,y,R,COUL_moi[Math.floor(i/2)%6],enRep?1:zoom(T,t,.4),luG); });
    /* les jumeaux */
    const luA=(T>=tChacun0&&T<tAutant+.8)?.5:0;
    enfantE(c,EX[0],YB,S,{k:0,bras:pG,T:0,lueur:luA});
    enfantE(c,EX[1],YB,S,{k:0,bras:pD,T:0,lueur:luA});
    if(!enRep){
      if(T>=tDouze0) rondNombreE(c,'12',528,540,46,{z:zoom(T,tDouze0,.5)});
      if(T>=tQCombien){ rondNombreE(c,'?',EX[0],235,48,{z:zoom(T,tQCombien,.5)}); rondNombreE(c,'?',EX[1],235,48,{z:zoom(T,tQCombien+.2,.5)}); }
    } else {
      if(T>=tSix) rondNombreE(c,'6',50,230,40,{z:zoom(T,tSix,.5)});
      if(T>=tSix2) rondNombreE(c,'6',1006,230,40,{z:zoom(T,tSix2,.5)});
      if(T>=tSix){ bandeauE(c,528,70,560,110,entreE(T,tSix-.2,tSix+.1)); formuleE(c,T,528,70,['6','+','6','=','12'],[tSix,tPlus,tSix2,tDouze,tDouze],90); }
      if(T>=tMoitie){ bandeauE(c,528,672,700,90,entreE(T,tMoitie-.2,tMoitie+.1)); formuleE(c,T,528,672,['moitié de 12','=','6'],[tMoitie,tSix3,tSix3],66,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de ballons pour chacun ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 + 6 = 12',[tSix,tPlus,tSix2,tDouze,tDouze]);

  poserMiniature(outils,q-.3,'La moitié<br>de 12 ?',ardoiseMini([['12 ballons','#ffd43b'],['? + ?']]));
  return { clips,FIN,titre:'Les ballons des jumeaux',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['10',tq('A'),tq('dix')],['6',tq('B'),tq('six')],['24',tq('C'),tq('vingt-quatre')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tSix3?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
