/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 07 : « Mon anniversaire » (micro ce1_duree_calendrier), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-calendrier-short.json.
   Aujourd'hui, c'est mercredi ; mon anniversaire, c'est samedi (un gâteau dessiné sur la case).
   Bonne réponse A (3 jours) : jeudi 1, vendredi 2, samedi 3 — les cases s'éclairent au mot.
   Commentaire : quel mois vient juste après décembre ? (la ronde des mois, « ? » à la place de janvier). Ceinture blanche.
   ============================================================ */

/* La chambre : un mur jaune pâle à rayures, une plinthe, un parquet */
function chambreDo7E(c){ c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(255,212,59,.18)'; for(let x=0;x<1056;x+=64) c.fillRect(x,0,30,620);
  c.fillStyle='#c08552'; c.fillRect(0,620,1056,100); c.fillStyle='#8a5a2b'; c.fillRect(0,612,1056,10);
  c.strokeStyle='rgba(138,90,43,.45)'; c.lineWidth=3; for(let x=0;x<1056;x+=132){ c.beginPath(); c.moveTo(x,622); c.lineTo(x,720); c.stroke(); } }
/* Un gâteau d'anniversaire : deux étages roses, une bougie allumée ; (x, y) = le milieu du bas ; s = largeur */
function gateauDo7E(c,x,y,s,{T=0,z=1}={}){ if(z<=0) return; const k=Math.min(1.15,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#dee2e6'; c.beginPath(); c.ellipse(0,0,s*.62,s*.1,0,0,7); c.fill();
  c.fillStyle='#f783ac'; c.strokeStyle='#c2255c'; c.lineWidth=3; c.beginPath(); c.roundRect(-s*.5,-s*.36,s,s*.36,8); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-s*.5,-s*.3); for(let i=0;i<=8;i++) c.lineTo(-s*.5+i*s/8,-s*(i%2?.22:.3)); c.lineTo(s*.5,-s*.36); c.lineTo(-s*.5,-s*.36); c.closePath(); c.fill();
  c.fillStyle='#faa2c1'; c.strokeStyle='#c2255c'; c.beginPath(); c.roundRect(-s*.32,-s*.6,s*.64,s*.25,8); c.fill(); c.stroke();
  c.fillStyle='#e03131'; for(const dx of [-.2,0,.2]){ c.beginPath(); c.arc(dx*s,-s*.6,s*.05,0,7); c.fill(); }
  c.fillStyle='#74c0fc'; c.fillRect(-s*.035,-s*.84,s*.07,s*.24);
  const fl=1+.12*Math.sin(T*9); c.fillStyle='#ffd43b'; c.beginPath(); c.ellipse(0,-s*.9,s*.05*fl,s*.09*fl,0,0,7); c.fill();
  c.fillStyle='#ff922b'; c.beginPath(); c.ellipse(0,-s*.88,s*.025,s*.045,0,0,7); c.fill();
  c.restore(); }
/* La semaine EN COLONNE (noms en grand) : 7 lignes, centres y0 + i*pas ; case de x1 à x2 ;
   vis(i) → zoom ; lueurs {i} ; entoure {i: 0→1} ; dessins {i: (c, xDroite, y)} ; sous {i: texte rouge à gauche de la case} */
function semaineColDo7E(c,x1,x2,y0,pas,{vis=()=>1,lueurs={},entoure={},dessins={},sous={}}={}){
  const N=['lundi','mardi','mercredi','jeudi','vendredi','samedi','dimanche'], h=pas*.84;
  N.forEach((nm,i)=>{ const v=vis(i); if(v<=0) return; const y=y0+i*pas, cx=(x1+x2)/2, l=Math.min(1,lueurs[i]||0), we=i>=5;
    c.save(); c.translate(cx,y); const s=Math.min(1.08,v); c.scale(s,s);
    c.fillStyle=l>0?`rgba(255,212,59,${.35+.6*l})`:(we?'#e7f5ff':'#fff'); c.strokeStyle='#868e96'; c.lineWidth=4;
    c.beginPath(); c.roundRect(x1-cx,-h/2,x2-x1,h,14); c.fill(); c.stroke();
    ecrire(c,nm,-(x2-x1)*.12,2,Math.round(h*.62),'#212529');
    if(dessins[i]) dessins[i](c,(x2-x1)/2-h*.62,h*.42);
    if(sous[i]) ecrire(c,sous[i],x1-cx-50,2,Math.round(h*.8),'#c92a2a');
    const e=Math.min(1,entoure[i]||0); if(e>0){ c.strokeStyle='#e03131'; c.lineWidth=7; c.beginPath(); c.ellipse(0,0,(x2-x1)*.56,h*.7,0,-Math.PI/2,-Math.PI/2+2*Math.PI*e); c.stroke(); }
    c.restore(); }); }
/* La ronde des douze mois : une étiquette par mois sur une ellipse ; lueur sur un mois, « ? » à la place d'un autre */
function rondeMoisDo7E(c,x,y,rx,ry,{lueur=-1,cache=-1,zq=1,T=0}={}){
  const M=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
  c.strokeStyle='rgba(73,80,87,.35)'; c.lineWidth=5; c.setLineDash([12,12]); c.beginPath(); c.ellipse(x,y,rx,ry,0,0,7); c.stroke(); c.setLineDash([]);
  M.forEach((m,i)=>{ const a=-Math.PI/2+i*Math.PI/6, px=x+Math.cos(a)*rx, py=y+Math.sin(a)*ry;
    if(i===cache){ if(zq>0) rondNombreE(c,'?',px,py,54,{z:zq,coul:'#e67700'}); return; }
    etiquetteME(c,m,px,py,i===lueur?50:42,{lueur:i===lueur?1:0,coul:i===lueur?'#c92a2a':'#212529'}); }); }

FILMS['calendrier']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.015,'01-question':13.49,'01b-reponse':9.345,'02-commentaire':7.25,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAuj0=m0('Aujourd\'hui'), tMer0=m0('mercredi'), tAnniv0=m0('anniversaire'), tSam0=m0('samedi');
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tJeu=mr('Jeudi'), tUn=mr('un'), tVen=mr('Vendredi'), tDeux=mr('deux'), tSam=mr('Samedi'), tTrois=mr('trois'), tEnc=mr('Encore'), tTrois2=mr('trois',2), tDodos=mr('dodos');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tQuelC=mc('quel'), tDecC=mc('décembre'), tDis=mc('Dis-le');
  const finTitre=tAuj0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : quel mois vient juste après décembre ? */
      c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,528,58,66*zoom(T,tToiC,.4),ROSE);
      rondeMoisDo7E(c,528,405,390,262,{lueur:T>=tDecC?11:-1,cache:0,zq:T>=tQuelC?zoom(T,tQuelC,.5):0,T});
      if(T>=tDecC){ /* une flèche de décembre vers le « ? » */
        const u=douxE(entreE(T,tDecC+.2,tDecC+.9)); if(u>0){ const a0=-Math.PI/2-Math.PI/6+.18, a1=-Math.PI/2-.2;
          c.strokeStyle=ORANGE; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.ellipse(528,405,320,195,0,a0,a0+(a1-a0)*u); c.stroke();
          if(u>=1){ const ex=528+Math.cos(a1)*320, ey=405+Math.sin(a1)*195; c.fillStyle=ORANGE; c.beginPath(); c.moveTo(ex+20,ey); c.lineTo(ex-6,ey-14); c.lineTo(ex-6,ey+14); c.closePath(); c.fill(); } } }
      tab.maj(); return; }

    chambreDo7E(c);
    const enR=T>=r;
    const lu={}, sous={};
    if(enR){ if(T>=tJeu) lu[3]=1; if(T>=tVen) lu[4]=1; if(T>=tSam) lu[5]=1;
      if(T>=tUn) sous[3]='1'; if(T>=tDeux) sous[4]='2'; if(T>=tTrois) sous[5]='3'; }
    const ent={}; if(T>=tMer0) ent[2]=entreE(T,tMer0,tMer0+.7);
    const dess={}; if(T>=tSam0) dess[5]=(c,x,y)=>gateauDo7E(c,x,y-4,86,{T,z:zoom(T,tSam0,.5)});
    if(T>=finTitre) semaineColDo7E(c,200,640,74,94,{vis:i=>zoom(T,finTitre+i*.08,.4),lueurs:lu,entoure:ent,dessins:dess,sous});
    /* les mots à droite des cases */
    if(T>=tAuj0) etiquetteME(c,'aujourd\'hui',860,74+2*94,46,{z:zoom(T,tAuj0,.45),coul:'#1c7ed6'});
    if(T>=tAnniv0) etiquetteME(c,'mon anniversaire',845,74+5*94,38,{z:zoom(T,tAnniv0,.45),coul:ROSE});
    if(T>=q&&!enR&&T>=tCombienQ) rondNombreE(c,'?',860,370,60,{z:zoom(T,tCombienQ,.5),coul:ORANGE});
    if(enR&&T>=tEnc) etiquetteME(c,`encore 3 dodos${NBSP}!`,845,370,42,{z:zoom(T,tTrois2,.45),coul:ROSE,lueur:T>=tDodos?1:0});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Dans combien de jours'),qd('est mon anniversaire ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rd=dit('01b-reponse'); rd('Réponse A !');
  const rep=[rd('Jeudi, un.'),rd('Vendredi, deux.'),rd('Samedi, trois.'),rd('Encore trois dodos !')];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#fff9db" stroke="#8a5a2b" stroke-width="12"/>`+
    [['mer',0],['jeu',1],['ven',2],['sam',3]].map(([n,i])=>`<rect x="${22+i*74}" y="60" width="66" height="130" rx="10" fill="${i===3?'#ffe3ec':'#fff'}" stroke="#868e96" stroke-width="3"/>`+
      `<text x="${55+i*74}" y="92" font-family="Segoe UI" font-weight="800" font-size="24" fill="#212529" text-anchor="middle">${n}</text>`).join('')+
    `<ellipse cx="55" cy="125" rx="40" ry="72" fill="none" stroke="#e03131" stroke-width="5"/>`+
    `<rect x="250" y="130" width="44" height="30" rx="5" fill="#f783ac"/><rect x="268" y="110" width="8" height="20" fill="#74c0fc"/><ellipse cx="272" cy="104" rx="5" ry="8" fill="#ffd43b"/></svg>`;
  poserMiniature(outils,q-.3,'Dans combien<br>de jours&nbsp;?',miniC);
  return { clips,FIN,titre:'Mon anniversaire',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`3${NBSP}jours`,tq('A'),tq('jours',2)],[`4${NBSP}jours`,tq('B'),tq('jours',3)],[`2${NBSP}jours`,tq('C'),tq('jours',4)]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tSam?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
