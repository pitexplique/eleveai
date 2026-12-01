/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 02 : « La pomme coupée » (micro ce1_fraction_demi), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-demi-short.json.
   Je coupe ma pomme en deux parts égales et j'en donne une à ma copine. Quelle part a-t-elle ? A un demi (bonne réponse),
   B un quart, C la pomme entière. Réponse : la fraction empilée « 1 sur 2 » sous sa moitié.
   Commentaire : une pomme entière, « ? demis ». Ceinture blanche.
   ============================================================ */

const NB2=' ';
/* Une moitié de pomme vue en coupe : (x, y) = le milieu du trait de coupe ; cote = -1 (moitié gauche) ou 1 (droite) ; r = le rayon */
function demiPommeFr2E(c,x,y,r,cote,{z=1,lueur=0}={}){ if(z<=0) return; const R=r*Math.min(1.15,z), a0=cote>0?-Math.PI/2:Math.PI/2;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.arc(x,y,R*1.25,a0,a0+Math.PI); c.closePath(); c.fill(); }
  c.fillStyle='#fff3bf'; c.strokeStyle='#e03131'; c.lineWidth=Math.max(6,R*.09); c.beginPath(); c.arc(x,y,R,a0,a0+Math.PI); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#ffd8a8'; c.lineWidth=R*.05; c.beginPath(); c.ellipse(x,y,R*.28,R*.46,0,a0,a0+Math.PI); c.stroke();
  c.fillStyle='#5c3a1a'; for(const v of [-.18,.18]){ c.beginPath(); c.ellipse(x+cote*R*.12,y+v*R,R*.05,R*.09,cote*.4,0,7); c.fill(); }
  if(cote<0){ c.strokeStyle='#8a5a2b'; c.lineWidth=R*.06; c.lineCap='round'; c.beginPath(); c.moveTo(x-R*.02,y-R); c.lineTo(x-R*.1,y-R*1.25); c.stroke(); c.lineCap='butt'; } }

FILMS['demi']=function(outils){
  const DUR={'00-accroche':6.695,'01-question':12.58,'01b-reponse':4.825,'02-commentaire':7.45,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tJe0=m0('Je'), tPomme0=m0('pomme'), tDeux0=m0('deux'), tEgales0=m0('égales'), tDonne0=m0('donne'), tCopine0=m0('copine');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDeuxR=mr('Deux'), tDemiR=mr('demi');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDemisC=mc('demis'), tPommeC=mc('pomme'), tDis=mc('Dis-le');
  const finTitre=tJe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  function table(c){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,720); c.fillStyle='#c08550'; c.fillRect(0,520,1056,200); c.fillStyle='#8a5a2b'; c.fillRect(0,520,1056,14); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* une pomme entière : combien de demis ? */
      table(c);
      pommeE(c,420,330,170,zz(T,com));
      if(T>=tDemisC){ bandeauE(c,840,330,300,150,1); ecrire(c,`?${NB2}demis`,840,332,74*zz(T,tDemisC),'#ffa94d'); }
      tab.maj(); return; }

    /* la pomme, coupée en deux parts égales ; une moitié va à ma copine */
    table(c);
    const coupe=T>=tDeux0, u=douxE(entreE(T,tDonne0-.2,tDonne0+.8));
    if(T>=finTitre&&!coupe) pommeE(c,420,330,150,zz(T,finTitre));
    if(coupe){ const e=douxE(entreE(T,tDeux0,tDeux0+.5))*40;
      demiPommeFr2E(c,420-e,330,170,-1);
      demiPommeFr2E(c,420+e+220*u,330+40*u,170*(1-.15*u),1,{lueur:T>=r&&T>=tDemiR?1:0});
      if(T<q&&T>=tEgales0){ bandeauE(c,420,90,520,100,1); ecrire(c,`2${NB2}parts égales`,420,92,62*zz(T,tEgales0),CRAIE.ok); } }
    if(T>=tCopine0-.3) enfantE(c,895,715,1.9,{k:1,T});
    if(T>=q&&T<r&&T>=tQuelle) rondNombreE(c,'?',950,120,60,{z:zz(T,tQuelle),coul:'#e8590c'});
    if(T>=r&&T>=tDeuxR){ bandeauE(c,420,90,520,100,1); ecrire(c,`2${NB2}parts égales`,420,92,62,CRAIE.ok); }
    if(T>=r&&T>=tDemiR){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(860,20,180,230,26); c.fill();
      fractionE(c,1,2,950,135,74,{coul:CRAIE.ok,z:zz(T,tDemiR)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle part de la pomme a-t-elle ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !'); const rep1=[rd(`Deux parts égales${NB2}:`),rd('chacune est un demi.')];

  poserMiniature(outils,tDonne0+1,'Quelle part<br>de la pomme ?',ardoiseMini([['un demi ?','#ffd43b'],['un quart ?','#ffd43b']]));
  return { clips,FIN,titre:'La pomme coupée',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un demi',tq('A'),tq('demi')],['un quart',tq('B'),tq('quart')],['la pomme entière',tq('C'),tq('entière')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep1,suite:[] },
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
      else if(T<com){ T>=tDemiR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
