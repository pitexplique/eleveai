/* ============================================================
   Série Ti Margo, repérage + droites CE1 (lot 5) — SHORT 04 : « Ma maison de cubes » (micro ce1_espace_assemblages), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-assemblages-short.json.
   Le modèle de ma sœur : trois cubes en rang, et un cube posé sur celui de gauche. 3 + 1 = 4 → bonne réponse A.
   Commentaire : une tour de trois étages de deux cubes. Ceinture blanche.
   ============================================================ */

/* La chambre : mur vert pâle, tapis rond */
function tapisRd4E(c){ c.fillStyle='#ebfbee'; c.fillRect(0,0,1056,720); c.fillStyle='#c08552'; c.fillRect(0,540,1056,180);
  c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(528,640,460,70,0,0,7); c.fill(); c.strokeStyle='#fa5252'; c.lineWidth=6; c.beginPath(); c.ellipse(528,640,420,58,0,0,7); c.stroke(); }

FILMS['assemblages']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':4.89,'01-question':11.89,'01b-reponse':7.585,'02-commentaire':10.52,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];
  const apres=(clip,m,t0)=>{ for(let n=1;n<30;n++){ const t=mot(clip,m,n); if(t>t0) return t; } throw new Error(clip+' : '+m); };

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCopier0=m0('copier'), tMaison0=m0('maison'), tSoeur0=m0('sœur');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tTroisR=mr('Trois'), tBasR=mr('bas'), tPlusR=mr('plus'), tUnR=mr('un'), tHautR=mr('haut'), tQuatreR=mr('quatre'), tOublieR=mr("n'oublie"), tHaut2R=mr('haut',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTourC=mc('tour'), tTroisC=mc('trois'), tDeuxC=mc('deux'), tCombienC=mc('Combien'), tDis=mc('Dis-le');
  const finTitre=tCopier0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6';
  const M=[[0,0,'#e03131'],[1,0,'#fab005'],[2,0,'#1c7ed6'],[0,1,'#40c057']];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la tour de trois étages de deux cubes */
      tapisRd4E(c);
      const tour=[]; for(let j=0;j<3;j++) for(let i=0;i<2;i++) tour.push([i,j,['#e03131','#fab005','#40c057'][j]]);
      cubesRD(c,120,640,120,tour,{z:zoom(T,com,.4)});
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,180,70,68*zoom(T,tToiC,.4),ROSE);
      if(T>=tTroisC) etiquetteME(c,'3 étages',730,220,64,{z:zoom(T,tTroisC,.45),coul:BLEU});
      if(T>=tDeuxC){ etiquetteME(c,'2 cubes',730,360,56,{z:zoom(T,tDeuxC,.45)}); etiquetteME(c,'à chaque étage',730,440,56,{z:zoom(T,tDeuxC,.45)}); }
      if(T>=tCombienC) rondNombreE(c,'?',930,300,62,{z:zoom(T,tCombienC,.5),coul:ORANGE});
      tab.maj(); return; }

    tapisRd4E(c); const enR=T>=r;
    const gros=T>=q, s=150, x0=300;
    const lue=M.map(([i,j])=>enR?(j===0&&T>=tTroisR&&T<tPlusR?1:(j===1&&T>=tUnR&&T<tQuatreR?1:(j===1&&T>=tHaut2R?1:0))):0);
    cubesRD(c,x0,640,s,M,{lueurs:lue,z:gros?1:zoom(T,tMaison0-.2,.4)});
    if(!gros&&T>=tSoeur0) etiquetteME(c,'le modèle',820,150,56,{z:zoom(T,tSoeur0,.45),coul:BLEU});
    if(gros&&!enR&&T>=tCombienQ) rondNombreE(c,'?',900,140,62,{z:zoom(T,tCombienQ,.5),coul:ORANGE});
    if(enR){ if(T>=tBasR) ecrire(c,'3',x0-55,640-s*.5,72*zoom(T,tBasR,.4),ROSE);
      const parts=[[tTroisR,'3'],[tPlusR,'+'],[tUnR,'1'],[tQuatreR,'='],[tQuatreR,'4']]; let x=560;
      c.font='800 80px "Segoe UI"'; parts.forEach(([t,s2])=>{ const w=c.measureText(s2).width; if(T>=t) ecrire(c,s2,x+w/2,160,80*zoom(T,t,.4),s2==='4'?ROSE:'#212529'); x+=w+16; });
      if(T>=tHautR){ flecheRD(c,x0+s*.5+170,640-1.5*s-70,x0+s*.5+75,640-1.5*s-25,{u:entreE(T,tHautR,tHautR+.3),coul:ROSE,lw:10}); ecrire(c,'1',x0+s*.5+200,640-1.5*s-90,64*zoom(T,tHautR,.4),ROSE); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de cubes'),qd('me faut-il ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd('Trois en bas,'),rd('plus un en haut :'),rd('quatre cubes.'),rd("Je n'oublie pas"),rd('celui du haut !')];

  const miniC=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#ebfbee"/>`+
    [[30,170,'#e03131'],[110,170,'#fab005'],[190,170,'#1c7ed6'],[30,90,'#40c057']].map(([x,y,c])=>`<rect x="${x}" y="${y}" width="80" height="80" fill="${c}" stroke="#343a40" stroke-width="4"/>`).join('')+
    `<text x="270" y="130" font-family="Segoe UI" font-weight="900" font-size="90" fill="#e8590c" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de cubes&nbsp;?',miniC);
  return { clips,FIN,titre:'Ma maison de cubes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['4',apres('01-question','A',tCombienQ)-q,tq('quatre')],['3',tq('B'),tq('trois')],['5',tq('C'),tq('cinq')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tQuatreR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
