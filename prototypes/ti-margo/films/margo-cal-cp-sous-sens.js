/* ============================================================
   Série Ti Margo, calcul CP — SHORT 02 : « Les fleurs du vase » (micro cp_sous_sens), 28/11/2026.
   Voix (validée) : manim/voix/margo-cal-cp-sous-sens-short.json.
   6 fleurs dans mon vase, 2 fanent, je les retire : combien restent ? Bonne réponse A (4) ; 6 − 2 = 4.
   Commentaire : 10 bulles de savon, 3 éclatent. Ceinture blanche.
   ============================================================ */
FILMS['sous-sens']=function(outils){
  const DUR={'00-accroche':7.245,'01-question':12.16,'01b-reponse':7.315,'02-commentaire':10.305,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();

  const m0=w=>mot('00-accroche',w);
  const tDans=m0('Dans'), tSix0=m0('six'), tDeux0=m0('Deux'), tFanent=m0('fanent'), tRetire0=m0('retire');
  const mq=w=>mot('01-question',w), tQCombien=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tA=mr('A'), tRetire=mr('retire'), tSix=mr('Six'), tMoins=mr('moins',2), tDeux=mr('deux'), tQuatre=mr('quatre');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tDix=mc('dix'), tTroisC=mc('Trois'), tEclat=mc('éclatent'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tDans-.08;

  /* une fleur : tige de (bx, by) à la tête (hx, hy) ; fane (0 → 1) : la tête brunit et rapetisse */
  function fleurL(c,bx,by,hx,hy,coul,{fane=0,lueur=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z)*(1-.18*fane);
    c.strokeStyle=fane>.5?'#8d7b3a':'#2f9e44'; c.lineWidth=11; c.lineCap='round';
    c.beginPath(); c.moveTo(bx,by); c.quadraticCurveTo(bx+(hx-bx)*.2,hy+(by-hy)*.45,hx,hy); c.stroke(); c.lineCap='butt';
    lueurCP(c,hx,hy,105,lueur);
    const pc=fane>0?mixL(coul,'#795548',fane):coul;
    c.fillStyle=pc; c.strokeStyle='rgba(0,0,0,.3)'; c.lineWidth=3;
    for(let i=0;i<6;i++){ const a=i*Math.PI/3+(fane*.5); c.beginPath(); c.arc(hx+Math.cos(a)*42*k,hy+Math.sin(a)*42*k,34*k,0,7); c.fill(); c.stroke(); }
    c.fillStyle=fane>.5?'#8d6e63':'#ffd43b'; c.beginPath(); c.arc(hx,hy,28*k,0,7); c.fill(); }
  function mixL(a,b,u){ const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)); const A=h(a),B=h(b); return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*u)).join(',')+')'; }
  function vaseL(c,x,yBas){ c.save(); c.translate(x,yBas); c.scale(1.3,1.3); c.translate(-x,-yBas); c.fillStyle='#4dabf7'; c.strokeStyle='#1864ab'; c.lineWidth=6; c.beginPath();
    c.moveTo(x-70,yBas-250); c.quadraticCurveTo(x-60,yBas-190,x-120,yBas-120); c.quadraticCurveTo(x-140,yBas-20,x-80,yBas);
    c.lineTo(x+80,yBas); c.quadraticCurveTo(x+140,yBas-20,x+120,yBas-120); c.quadraticCurveTo(x+60,yBas-190,x+70,yBas-250); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(255,255,255,.3)'; c.beginPath(); c.ellipse(x-70,yBas-110,16,50,.2,0,7); c.fill(); c.restore(); }

  const VX=480, VY=705;
  const COUL=['#ff6b6b','#cc5de8','#fcc419','#ff922b','#f783ac','#4dabf7'];
  const TETES=[[255,310],[365,215],[470,280],[580,195],[690,275],[790,330]];
  const BASES=TETES.map(([x],k)=>[VX-50+k*20,VY-315]);
  const FANEES=[1,4], RESTE=[0,2,3,5];
  const COUCHEES=[[[690,690],[900,565]],[[760,705],[995,645]]];
  const PENCHE=k=>[TETES[k][0]+(k===1?-90:90),TETES[k][1]+150];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* dix bulles de savon, trois éclatent */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      const B=[0,1,2,3,4].map(i=>[150+i*190,250]).concat([0,1,2,3,4].map(i=>[150+i*190,440]));
      const ECL=[1,6,8];
      B.forEach(([x,y],k)=>{ const t=tDix+k*.08; if(T<t) return; const j=ECL.indexOf(k), te=tEclat+j*.25;
        const yy=y+Math.sin(T*1.5+k)*8;
        if(j>=0&&T>=te){ const u=entreE(T,te,te+.6); if(u<1){ c.strokeStyle=`rgba(208,235,255,${1-u})`; c.lineWidth=5; c.beginPath(); c.arc(x,yy,70+60*u,0,7); c.stroke();
            c.fillStyle=`rgba(208,235,255,${1-u})`; for(let m=0;m<8;m++){ const a=m*.8; c.beginPath(); c.arc(x+Math.cos(a)*(70+80*u),yy+Math.sin(a)*(70+80*u),6,0,7); c.fill(); } } return; }
        const z=zoom(T,t,.4); const g=c.createRadialGradient(x-20,yy-24,6,x,yy,72*z); g.addColorStop(0,'rgba(255,255,255,.75)'); g.addColorStop(.6,'rgba(165,216,255,.25)'); g.addColorStop(1,'rgba(204,93,232,.45)');
        c.fillStyle=g; c.beginPath(); c.arc(x,yy,72*Math.min(1.15,z),0,7); c.fill(); c.strokeStyle='rgba(208,235,255,.9)'; c.lineWidth=4; c.stroke(); });
      if(T>=tDix) rondNombreE(c,'10',300,610,60,{z:zoom(T,tDix,.5)});
      if(T>=tTroisC) rondNombreE(c,'3',560,610,60,{z:zoom(T,tTroisC,.5),coul:CRAIE.faux});
      if(T>=tCombienC) rondNombreE(c,'?',820,610,60,{z:zoom(T,tCombienC,.5),coul:'#ff922b'});
      tab.maj(); return; }

    c.fillStyle='#fff3bf'; c.fillRect(0,0,1056,720); c.fillStyle='#d9a066'; c.fillRect(0,600,1056,120);
    c.fillStyle='#a5d8ff'; c.fillRect(800,60,200,230); c.strokeStyle='#fff'; c.lineWidth=8; c.strokeRect(800,60,200,230); c.beginPath(); c.moveTo(900,60); c.lineTo(900,290); c.moveTo(800,175); c.lineTo(1000,175); c.stroke();
    const enRep=T>=r;
    TETES.forEach(([hx,hy],k)=>{ if(T<tSix0-.1+k*.1&&!(T>=q)) return; const z=T>=q?1:zoom(T,tSix0+k*.1,.4);
      const fan=FANEES.indexOf(k);
      if(fan>=0){ const uf=entreE(T,tFanent-.2,tFanent+.8), ur=entreE(T,tRetire0+fan*.3,tRetire0+fan*.3+.9);
        const P=PENCHE(k), h0=[hx+(P[0]-hx)*douxE(uf),hy+(P[1]-hy)*douxE(uf)], b0=BASES[k];
        const [cb,ch]=COUCHEES[fan], b=sautE(b0,cb,ur,120), h=sautE(h0,ch,ur,120);
        fleurL(c,b[0],b[1],h[0],h[1],COUL[k],{fane:uf,z,lueur:T>=tDeux0&&T<tFanent+.6?.6:0}); return; }
      const lu=enRep&&T>=tQuatre-.1&&T<tQuatre+1.2?.8:0, saut=enRep?Math.max(0,Math.sin(entreE(T,tRetire+RESTE.indexOf(k)*.15,tRetire+RESTE.indexOf(k)*.15+.5)*Math.PI))*30:0;
      fleurL(c,BASES[k][0],BASES[k][1],hx,hy-saut,COUL[k],{z,lueur:lu}); });
    vaseL(c,VX,VY);
    if(!enRep){
      if(T>=tSix0) rondNombreE(c,'6',VX,VY-120,58,{z:zoom(T,tSix0,.5)});
      if(T>=tDeux0) rondNombreE(c,'2',930,450,54,{z:zoom(T,tDeux0,.5),coul:CRAIE.faux});
      if(T>=q&&T>=tQCombien) rondNombreE(c,'?',140,420,70,{z:zoom(T,tQCombien,.5),coul:'#ff922b'}); }
    else {
      if(T>=tSix){ bandeauE(c,528,80,520,130,entreE(T,tSix-.2,tSix+.1)); formuleE(c,T,528,80,['6','−','2','=','4'],[tSix,tMoins,tDeux,tQuatre,tQuatre],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.faux,CRAIE.blanc,CRAIE.ok]); }
      if(T>=tQuatre) rondNombreE(c,'4',VX,VY-120,58,{z:zoom(T,tQuatre,.5),coul:CRAIE.ok}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de fleurs restent dans le vase ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('6 − 2 = 4',[tSix,tMoins,tDeux,tQuatre,tQuatre]);

  poserMiniature(outils,q-.3,'Combien<br>de fleurs ?',ardoiseMini([['6 − 2','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les fleurs du vase',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',tq('A'),tq('quatre')],['8',tq('B'),tq('huit')],['2',tq('C'),tq('deux')]],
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
      else if(T<com){ T>=tQuatre?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
