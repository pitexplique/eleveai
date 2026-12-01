/* ============================================================
   Série Ti Margo, fractions CE1 — SHORT 03 : « La pizza en quatre » (micro ce1_fraction_quart), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-quart-short.json.
   Ma pizza est coupée en quatre parts égales ; j'en mange une. Quelle part ? A un demi, B un tiers, C un quart (bonne réponse) :
   la fraction empilée « 1 sur 4 » sous la part. Commentaire : la pizza avec ses 3 parts restantes, « ? ». Ceinture blanche.
   ============================================================ */

const NB3=' ';
/* Une part de pizza (secteur de a0 sur da) : (x, y) = la pointe ; r = le rayon */
function partPizzaFr3(c,x,y,r,a0,da,{lueur=0}={}){ c.save();
  c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a0,a0+da); c.closePath(); c.fillStyle='#e8a849'; c.fill();
  c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.84,a0,a0+da); c.closePath(); c.fillStyle='#e03131'; c.fill();
  c.beginPath(); c.moveTo(x,y); c.arc(x,y,r*.78,a0,a0+da); c.closePath(); c.fillStyle='#ffe066'; c.fill();
  const n=Math.max(1,Math.round(da/(Math.PI/4))); for(let k=0;k<n;k++){ const am=a0+da*(k+.5)/n;
    for(const rr of [.33,.6]){ c.fillStyle='#c92a2a'; c.beginPath(); c.arc(x+Math.cos(am+(rr<.5?.12:-.1))*r*rr,y+Math.sin(am+(rr<.5?.12:-.1))*r*rr,r*.075,0,7); c.fill(); } }
  c.beginPath(); c.moveTo(x,y); c.arc(x,y,r,a0,a0+da); c.closePath();
  if(lueur>0){ c.strokeStyle=`rgba(255,212,59,${lueur})`; c.lineWidth=r*.12; c.lineJoin='round'; c.stroke(); }
  c.strokeStyle='#7a3e0e'; c.lineWidth=Math.max(5,r*.035); c.lineJoin='round'; c.stroke(); c.restore(); }

FILMS['quart']=function(outils){
  const DUR={'00-accroche':6.4,'01-question':12.485,'01b-reponse':6.805,'02-commentaire':7.305,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa0=m0('Ma'), tPizza0=m0('pizza'), tCoupee0=m0('coupée'), tQuatre0=m0('quatre'), tEgales0=m0('égales'), tMange0=m0('mange');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuelle=mq('Quelle');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tUne=mr('Une'), tQuatreR=mr('quatre'), tQuart=mr('quart'), tMiam=mr('Miam');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tQuartsC=mc('quarts'), tReste=mc('reste-t-il'), tDis=mc('Dis-le');
  const finTitre=tMa0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const Q=Math.PI/2, X=400, Y=330, R=210;

  function table(c){ c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
    c.fillStyle='#ffc9c9'; for(let i=0;i<12;i++) for(let j=0;j<9;j++) if((i+j)%2) c.fillRect(i*90,j*80,90,80); }

  function dessiner(T){ const c=tab.c; tab.effacer(); table(c);
    const coupe=T>=tCoupee0, u=douxE(entreE(T,tMange0-.2,tMange0+.7));
    if(T>=tPizza0){ const k=Math.min(1.15,zz(T,tPizza0));
      for(let i=0;i<4;i++){ if(i===0&&T>=com) continue;
        const e=coupe?douxE(entreE(T,tCoupee0,tCoupee0+.4))*12:0, am=-Q+(i+.5)*Q;
        let x=X+Math.cos(am)*e, y=Y+Math.sin(am)*e;
        if(i===0&&T<com){ x+=(745-x)*u; y+=(390-y)*u; }
        partPizzaFr3(c,x,y,R*k,-Q+i*Q,Q,{lueur:i===0&&T>=r&&T>=tUne?1:0}); }
      if(!coupe){ c.strokeStyle='#7a3e0e'; c.lineWidth=7; c.beginPath(); c.arc(X,Y,R*k,0,7); c.stroke(); } }
    if(T>=tQuatre0&&T<q){ bandeauE(c,528,640,560,100,1); ecrire(c,`4${NB3}parts égales`,528,642,62*zz(T,tQuatre0),CRAIE.ok); }
    if(T>=q&&T<r&&T>=tQuelle) rondNombreE(c,'?',870,560,58,{z:zz(T,tQuelle),coul:'#e8590c'});
    if(T>=r&&T<com&&T>=tQuart){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(780,470,180,230,26); c.fill();
      fractionE(c,1,4,870,585,76,{coul:CRAIE.ok,z:zz(T,tQuart)}); }
    if(T>=r&&T<com&&T>=tQuatreR){ bandeauE(c,400,640,560,100,1); ecrire(c,`1${NB3}part sur 4`,400,642,62*zz(T,tQuatreR),CRAIE.jaune); }
    if(T>=com&&T>=tReste){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.arc(840,330,110,0,7); c.fill(); ecrire(c,'?',840,336,140*zz(T,tReste),'#ffa94d'); }
    if(T>=com&&T>=tQuartsC){ bandeauE(c,400,640,560,100,1); ecrire(c,'combien de quarts ?',400,642,52*zz(T,tQuartsC),'#ffa94d'); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle part de la pizza'),qd('ai-je mangée ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const rep1=[phraseE(`Une part sur 4${NB3}parts égales${NB3}:`,[tUne,mr('part'),mr('sur'),tQuatreR,mr('égales')]),rd.jusque('un')('un quart !')];

  poserMiniature(outils,tMange0+1.2,'Quelle part<br>ai-je mangée ?',ardoiseMini([['un quart ?','#ffd43b'],['un tiers ?','#ffd43b']]));
  return { clips,FIN,titre:'La pizza en quatre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['un demi',tq('A'),tq('demi')],['un tiers',tq('B'),tq('tiers')],['un quart',tq('C'),tq('quart')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep1,suite:[] },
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
      else if(T<com){ T>=tMiam?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
