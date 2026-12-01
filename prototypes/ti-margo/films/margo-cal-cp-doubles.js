/* ============================================================
   Série Ti Margo, calcul CP — SHORT 12 : « Les billes dans mes mains » (micro cp_calcul_doubles), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-doubles-short.json.
   Dans chaque main, 7 billes : le double de 7. Combien en tout ? Bonne réponse C (14) : 7 + 7 = 14.
   Commentaire : 5 barres de dix et 5 barres de dix : le double de 50 ? Ceinture blanche.
   ============================================================ */

/* Une main ouverte vue de dessus, paume vers le haut (x, y = le centre de la paume ; s = l'échelle ; dir = 1 main droite, −1 main gauche) */
function paumeE_dbl(c,x,y,s,dir=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(dir*s,s);
  if(lueur>0) lueurCP(c,0,-20,200,lueur);
  const peau='#f1c27d', bord='#a0612b';
  c.fillStyle=peau; c.strokeStyle=bord; c.lineWidth=4;
  [[-95,-120,-.18],[-35,-150,-.05],[30,-148,.06],[88,-118,.2]].forEach(([dx,dy,a])=>{ c.save(); c.translate(dx,dy); c.rotate(a); c.beginPath(); c.roundRect(-24,-70,48,140,24); c.fill(); c.stroke(); c.restore(); });
  c.save(); c.translate(-150,20); c.rotate(-.9); c.beginPath(); c.roundRect(-26,-70,52,130,26); c.fill(); c.stroke(); c.restore();
  c.beginPath(); c.ellipse(0,20,135,120,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#f4a261'; c.globalAlpha=.25; c.beginPath(); c.ellipse(0,30,95,80,0,0,7); c.fill(); c.globalAlpha=1;
  c.fillStyle='#4dabf7'; c.fillRect(-120,120,240,90); c.restore(); }
/* 7 billes en tas dans une paume : 3 + 3 + 1 */
const BILLES_dbl=[[-58,-12],[0,-22],[58,-12],[-58,46],[0,36],[58,46],[0,92]];

FILMS['doubles']=function(outils){
  const DUR={'00-accroche':6.195,'01-question':10.785,'01b-reponse':7.85,'02-commentaire':6.81,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tMain=m0('main'), tSept0=m0('sept'), tDouble0=m0('double');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tSept=mr('Sept'), tPlus=mr('plus'), tSept2=mr('sept',2), tQuatorze=mr('quatorze'), tDouble=mr('double'), tSept3=mr('sept',3), tQuatorze2=mr('quatorze',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDoubleC=mc('double'), tCinquante=mc('cinquante'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  const MG=[290,430], MD=[766,430], COUL=['#ff6b6b','#4dabf7','#fcc419','#51cf66','#cc5de8','#ff922b','#f783ac'];
  function dessiner(T){ const c=tab.c; tab.effacer();
    c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    if(T>=com){ /* 5 barres de dix, et encore 5 barres de dix */
      costumeE(c,70,600,40,5,0,{zb:i=>zoom(T,com+.4+i*.12,.4)});
      costumeE(c,600,600,40,5,0,{zb:i=>zoom(T,com+.9+i*.12,.4)});
      if(T>=com+.6){ rondNombreE(c,'50',225,650,46,{z:zoom(T,com+.6,.5)}); rondNombreE(c,'50',755,650,46,{z:zoom(T,com+1.1,.5)}); }
      if(T>=tCinquante-.2){ bandeauE(c,528,90,700,120,entreE(T,tCinquante-.2,tCinquante+.1)); ecrire(c,'double de 50 ?',528,92,92*zoom(T,tCinquante,.4),CRAIE.jaune); }
      tab.maj(); return; }
    const enRep=T>=r;
    const lu=(T>=tDouble0&&T<tDouble0+1.2)||(enRep&&T>=tDouble&&T<tQuatorze2+.6)?.5:0;
    [[MG,-1,tSept0,tSept],[MD,1,tSept0+.3,tSept2]].forEach(([[x,y],d,t0,tr],k)=>{
      paumeE_dbl(c,x,y,1.1,d,{lueur:enRep&&T>=tr&&T<tr+.8?.6:lu});
      BILLES_dbl.forEach(([bx,by],i)=>{ const t=t0+i*.08; if(T<t&&!enRep) return; billeE(c,x+bx*1.25,y+by*1.2,35,COUL[i],enRep?1:zoom(T,t,.4)); });
      if(T>=t0) rondNombreE(c,'7',k?976:80,470,46,{z:zoom(T,t0,.5)}); });
    if(!enRep){ if(T>=tQCombien) ecrire(c,'?',528,330,150*zoom(T,tQCombien,.5),CRAIE.jaune); }
    else {
      if(T>=tSept){ bandeauE(c,528,70,560,110,entreE(T,tSept-.2,tSept+.1)); formuleE(c,T,528,70,['7','+','7','=','14'],[tSept,tPlus,tSept2,tQuatorze,tQuatorze],90); }
      if(T>=tDouble){ bandeauE(c,528,665,760,100,entreE(T,tDouble-.2,tDouble+.1)); formuleE(c,T,528,665,['double de 7','=','14'],[tDouble,tQuatorze2,tQuatorze2],72,[CRAIE.jaune,CRAIE.blanc,CRAIE.ok]); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de billes en tout ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('7 + 7 = 14',[tSept,tPlus,tSept2,tQuatorze,tQuatorze]);

  poserMiniature(outils,q-.3,'Le double<br>de 7 ?',ardoiseMini([['7 + 7','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les billes dans mes mains',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['7',tq('A'),tq('sept')],['15',tq('B'),tq('quinze')],['14',tq('C'),tq('quatorze')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tQuatorze2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
