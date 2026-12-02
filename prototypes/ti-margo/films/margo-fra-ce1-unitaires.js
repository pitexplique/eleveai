/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 05 : « La galette en six » (micro ce1_fraction_unitaires), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-unitaires-short.json.
   Mamie coupe une galette en six parts égales et m'en donne une. Quelle part ? A un cinquième, B un huitième, C un sixième (bonne réponse) :
   la fraction empilée « 1 sur 6 » sous ma part. Commentaire : une pizza en 10 parts égales : comment s'appelle une part ? Ceinture blanche.
   ============================================================ */

const NB5=' ';
/* Une part de galette (secteur de a0 sur da) : (x, y) = la pointe ; lueur */
function partGaletteFr5(c,x,y,r,a0,da,{lueur=0}={}){ const tout=da>=6.28, chemin=()=>{ c.beginPath(); if(tout) c.arc(x,y,r,0,7); else { c.moveTo(x,y); c.arc(x,y,r,a0,a0+da); c.closePath(); } }; chemin();
  c.fillStyle='#f4c26b'; c.fill(); c.save(); c.clip(); c.strokeStyle='rgba(166,100,30,.55)'; c.lineWidth=4;
  for(let k=-6;k<=6;k++){ c.beginPath(); c.moveTo(x+k*r*.22-r,y-r); c.lineTo(x+k*r*.22+r,y+r); c.stroke(); c.beginPath(); c.moveTo(x+k*r*.22+r,y-r); c.lineTo(x+k*r*.22-r,y+r); c.stroke(); }
  c.restore(); chemin();
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${lueur})`; c.lineWidth=r*.1; c.lineJoin='round'; c.stroke(); }
  c.strokeStyle='#8a4a12'; c.lineWidth=Math.max(5,r*.035); c.lineJoin='round'; c.stroke(); }
/* Les garnitures d'une part de pizza (pour disquePartsE) */
function garniPizzaFr5(c,cx,cy,R,a0,da){ c.save(); c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R*.84,a0,a0+da); c.closePath(); c.fillStyle='#e03131'; c.fill();
  c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R*.78,a0,a0+da); c.closePath(); c.fillStyle='#ffe066'; c.fill(); c.restore();
  const am=a0+da/2; c.fillStyle='#c92a2a'; c.beginPath(); c.arc(cx+Math.cos(am)*R*.55,cy+Math.sin(am)*R*.55,R*.07,0,7); c.fill();
  c.beginPath(); c.moveTo(cx,cy); c.arc(cx,cy,R,a0,a0+da); c.closePath(); }

FILMS['unitaires']=function(outils){
  const DUR={'00-accroche':6.38,'01-question':12.86,'01b-reponse':5.755,'02-commentaire':9.67,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMamie0=m0('Mamie'), tGalette0=m0('galette'), tSix0=m0('six'), tEgales0=m0('égales'), tDonne0=m0('donne');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tSixR=mr('Six'), tMoi=mr('moi'), tSixieme=mr('sixième');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tPizzaC=mc('pizza'), tDixC=mc('dix'), tComment=mc('Comment'), tDis=mc('Dis-le');
  const finTitre=tMamie0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const S=Math.PI/3, X=430, Y=285, R=180;

  function cuisine(c){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); c.fillStyle='#c08550'; c.fillRect(0,540,1056,180); c.fillStyle='#8a5a2b'; c.fillRect(0,540,1056,14); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* une pizza en 10 parts égales : comment s'appelle une part ? */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      disquePartsE(c,400,330,230,10,0,{fond:'#e8a849',bord:'#7a3e0e',z:zz(T,com),garniture:garniPizzaFr5});
      if(T>=tDixC){ bandeauE(c,820,250,360,190,1); ecrire(c,'10',820,200,80*zz(T,tDixC),CRAIE.jaune); ecrire(c,'parts égales',820,290,46,CRAIE.blanc); }
      if(T>=tComment){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.arc(820,520,95,0,7); c.fill(); ecrire(c,'?',820,526,130*zz(T,tComment),'#ffa94d'); }
      tab.maj(); return; }

    cuisine(c);
    if(T>=tMamie0-.3) dameE(c,910,705,1.35,{tend:T>=tDonne0?1:0,T,robe:'#9c36b5'});
    if(T>=tDonne0||T>=q) assietteCraie(c,X,640,300);
    if(T>=finTitre){ const k=Math.min(1.15,zz(T,finTitre)), coupe=T>=tSix0, e=coupe?douxE(entreE(T,tSix0,tSix0+.4))*10:0, u=douxE(entreE(T,tDonne0-.2,tDonne0+.7));
      if(!coupe) partGaletteFr5(c,X,Y,R*k,0,2*Math.PI);
      else for(let i=0;i<6;i++){ const am=-Math.PI/2+(i+.5)*S; let x=X+Math.cos(am)*e, y=Y+Math.sin(am)*e;
        if(i===0){ x+=(X-45-x)*u; y+=(690-y)*u; }
        partGaletteFr5(c,x,y,R*k,-Math.PI/2+i*S,S,{lueur:i===0&&T>=r&&T>=tMoi?1:0}); } }
    if(T>=tEgales0&&T<q){ bandeauE(c,X,60,560,96,1); ecrire(c,`6${NB5}parts égales`,X,62,58*Math.min(1,zz(T,tEgales0)),CRAIE.ok); }
    if(T>=q&&T<r&&T>=tQuelle) rondNombreE(c,'?',700,520,56,{z:zz(T,tQuelle),coul:'#e8590c'});
    if(T>=r&&T>=tSixR){ bandeauE(c,X,60,560,96,1); ecrire(c,`6${NB5}parts égales`,X,62,58,CRAIE.ok); }
    if(T>=r&&T>=tSixieme){ c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(640,180,180,230,26); c.fill();
      fractionE(c,1,6,730,295,76,{coul:CRAIE.ok,z:zz(T,tSixieme)}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle part de la galette ai-je ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep1=[phraseE(`6${NB5}parts égales,`,[tSixR,mr('égales')]),phraseE(`une pour moi${NB5}:`,[mr('une'),mr('pour'),tMoi]),rd.jusque('un')('un sixième.')];

  poserMiniature(outils,tDonne0+1,'Quelle part<br>de la galette ?',ardoiseMini([['un sixième ?','#ffd43b'],['un huitième ?','#ffd43b']]));
  return { clips,FIN,titre:'La galette en six',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un cinquième',tq('A'),tq('cinquième')],['un huitième',tq('B'),tq('huitième')],['un sixième',tq('C'),tq('sixième')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep1,suite:[] },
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
      else if(T<com){ T>=tSixieme?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
