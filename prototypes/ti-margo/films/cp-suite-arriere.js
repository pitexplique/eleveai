/* ============================================================
   Série Suites CP — SHORT 02 : « La balle dans l'escalier » (micro cp_suite_compter_arriere). Outils : cp-commun.js + cp-suite.js (+ cp-entier.js).
   Voix : manim/voix/cp-suite-arriere-short.json (validée le 28/11). Boing ! La balle descend les marches 52, 51, 50. Encore une marche :
   quel numéro ? A (49) : on descend à la dizaine d'avant. Commentaire : compte à rebours de 23 jusqu'à 18. Ceinture blanche. Rebours 8 s.
   ⭐ La question se joue SUR l'ardoise : l'escalier reste visible, la balle IMMOBILE sur la marche 50 ; la carte est à droite sous l'ardoise.
   ============================================================ */
FILMS['arriere']=function(outils){
  const DUR={'00-accroche':8.94,'01-question':14.63,'01b-reponse':6.54,'02-commentaire':7.74,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes();
  carteCoteE(); finCourteS();

  const tBoing=mot('00-accroche','Boing'), tBalle=mot('00-accroche','balle'), tEsc=mot('00-accroche',"l'escalier");
  const tN=[mot('00-accroche','Cinquante-deux'),mot('00-accroche','cinquante'),mot('00-accroche','cinquante',2)];
  const tMarche=mot('01-question','marche'), tBas=mot('01-question','bas'), tQuel=mot('01-question','Quel'), tNum=mot('01-question','numéro');
  const tMoins=mot('01b-reponse','moins'), t50r=mot('01b-reponse','cinquante'), t49r=mot('01b-reponse','quarante-neuf'), tBoing2=mot('01b-reponse','Boing');
  const t23=mot('02-commentaire','vingt-trois'), t18=mot('02-commentaire','dix-huit'), tDis=mot('02-commentaire','Dis-le'), tRep=mot('02-commentaire','réponds');
  const finTitre=tBoing-.08;

  /* 4 marches qui descendent de gauche à droite ; le numéro est peint sur le devant de chaque marche */
  const MX=[150,380,610,840], MY=[200,320,440,560], MW=230, NUM=['52','51','50','49'];
  function marcheS(c,i,s,z,lueur,coul){ if(z<=0) return; const x0=MX[i]-MW/2, y0=MY[i];
    c.fillStyle='#c08550'; c.fillRect(x0,y0,MW,700-y0); c.fillStyle='#e0a96d'; c.fillRect(x0,y0,MW,22);
    c.strokeStyle='#7f4f24'; c.lineWidth=4; c.strokeRect(x0,y0,MW,700-y0);
    if(s) caseS(c,s,MX[i],y0+82,124,z,{lueur,coul,trou:s==='?'}); }
  /* la balle rouge, posée sur la marche i (son bas touche la marche) */
  const RB=54, poseB=i=>[MX[i]+10,MY[i]-RB];
  function balleS(c,x,y,ecr=0){ c.save(); c.translate(x,y); c.scale(1+.18*ecr,1-.18*ecr);
    c.fillStyle='#fa5252'; c.beginPath(); c.arc(0,0,RB,0,7); c.fill();
    c.strokeStyle='#fff'; c.lineWidth=5; c.beginPath(); c.arc(0,0,RB*.7,-2.4,-.8); c.stroke();
    c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(-RB*.35,-RB*.4,RB*.18,0,7); c.fill(); c.restore(); }
  /* la balle : en haut à « balle », puis un saut par nombre dit (52 → 51 → 50), puis 50 → 49 à la réponse */
  const sauts=[[0,1,tN[1]],[1,2,tN[2]],[2,3,t49r]];
  function posBalle(T){ let i=0, p=poseB(0), ecr=0;
    if(T<tN[0]){ const u=entreE(T,tBoing,tBoing+.7); return [p[0],p[1]-90*Math.sin(Math.PI*u),0]; } /* « Boing » sur place */
    for(const [a,b,t] of sauts){ if(T>=t-.45&&T<t){ const s=sautE(poseB(a),poseB(b),entreE(T,t-.45,t),120); return [s[0],s[1],0]; } if(T>=t) i=b; }
    p=poseB(i); const tl=i===0?tN[0]:sauts[i-1][2]; ecr=Math.max(0,1-(T-tl)/.25); return [p[0],p[1]+ecr*8,ecr]; }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : de 23 jusqu'à 18, à rebours */
      const xs=[110,277,444,611,778,945];
      if(T>=t23) caseS(c,'23',xs[0],380,140,zoom(T,t23,.5));
      for(let i=1;i<5;i++) if(T>=t23+.5+i*.12) caseS(c,'',xs[i],380,140,zoom(T,t23+.5+i*.12,.4),{trou:true});
      if(T>=t18) caseS(c,'18',xs[5],380,140,zoom(T,t18,.5),{coul:'#2b8a3e'});
      for(let i=0;i<5;i++){ const t=t18+.3+i*.15; if(T>=t) arcS(c,xs[i],xs[i+1],298,'−1',entreE(T,t,t+.35),CRAIE.ret,48); }
      if(T>=tDis) for(const [x,y] of [[200,600],[528,630],[860,600]]) etincelle(c,x,y,18+7*Math.sin(T*6+x));
      tab.maj(); return; }
    for(let i=0;i<3;i++) if(T>=tEsc-.2+i*.1){ const lu=T>=q&&T<r?0:pulseS(T,tN[i],tN[i]+.8); marcheS(c,i,T>=tN[i]?NUM[i]:'',1,lu); }
    if(T>=tMarche){ const z=zoom(T,tMarche,.45); const s=T>=t49r?'49':(T>=tNum?'?':'');
      aGrandS(c,MX[3],MY[3]+40,z,()=>marcheS(c,3,s,1,T>=t49r?pulseS(T,t49r,t49r+2):(T>=tBas&&T<tNum?pulseS(T,tBas,tNum):0),T>=t49r?'#2b8a3e':'#343a40')); }
    /* les « −1 » de chaque saut */
    sauts.forEach(([a,b,t])=>{ if(T>=t-.1) ecrire(c,'−1',(MX[a]+MX[b])/2+20,MY[a]-50,64*zoom(T,t-.1,.4),CRAIE.ret); });
    if(T>=tBalle){ const [x,y,e]=posBalle(T); aGrandS(c,x,y,zoom(T,tBalle,.4),()=>balleS(c,x,y,e)); }
    if(T>=tBoing2&&T<com) for(const [x,y] of [[960,300],[700,560]]) etincelle(c,x,y,16+6*Math.sin(T*6+x));
    tab.maj(); }

  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const lA=lettreS(A,'01-question','A'), lB=lettreS(A,'01-question','B'), lC=lettreS(A,'01-question','C'), lR=lettreS(A,'01b-reponse','A').t;

  poserMiniature(outils,tN[2]+.9,'52, 51, 50…<br>et après ?'+PARI,ardoiseMini([['52 51 50','#ffd43b'],['?','#8ce99a']]));
  return { clips,FIN,titre:"La balle dans l'escalier",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:lR-r,
      phrase:[phraseE('Quel numéro ?',[tQuel,tNum,tNum])],pause:pauseQ,
      choix:[['49',lA.t-q,lA.apres-q],['40',lB.t-q,lB.apres-q],['59',lC.t-q,lC.apres-q]],
      tete:[[r+.1,'Réponse '],[lR,'A !']],reponse:[phraseE('50 − 1 = 49',[tMoins,t50r,t50r,t49r,t49r])],suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<com) tiMargoCoteE();
      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.fier();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com) g.fier();
      else if(T<f){ T<tRep?g.montre():g.pouce(); }
      else { T-f<2.35?g.ouvre():g.fier(); }
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
