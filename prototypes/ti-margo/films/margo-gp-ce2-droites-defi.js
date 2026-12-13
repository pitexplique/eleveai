/* ============================================================
   Série Ti Margo, droites, angles et figures planes CE2 (lot 5 de la fin du CE2) — SHORT 66 : « Les plots de l'entraînement » (micro ce2_droite_defi), 13/12/2026.
   Voix (« go » du 13/12) : manim/voix/margo-gp-ce2-droites-defi-short.json.
   Trois plots d'entraînement posés en ligne par le coach : ils ont l'air alignés. Je tends une corde du premier au dernier : elle ne touche pas celui du milieu.
   A alignés, B presque alignés donc alignés, C pas alignés → C (l'écart agrandi à la loupe ; presque, ça ne compte pas).
   À toi : quatre côtés au même trait, aucun petit carré (un losange qui n'est pas un carré) : son nom ? Dessins propres à l'épisode (suffixe Gp66). Ceinture blanche.
   ============================================================ */

/* Le terrain d'entraînement : bandes de pelouse tondue, une ligne blanche au fond, un but au loin */
function terrainGp66E(c){ c.fillStyle='#b2f2bb'; c.fillRect(0,0,1056,200); c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,120);
  for(let k=0;k<8;k++){ c.fillStyle=k%2?'#51cf66':'#40c057'; c.beginPath(); c.moveTo(k*132-60,200); c.lineTo((k+1)*132-60,200); c.lineTo((k+1)*170-200,720); c.lineTo(k*170-200,720); c.closePath(); c.fill(); }
  c.fillStyle='#40c057'; c.fillRect(0,170,1056,30);
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.moveTo(0,215); c.lineTo(1056,215); c.stroke();
  c.lineWidth=7; c.strokeRect(430,120,200,90); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=2; for(let x=440;x<630;x+=16){ c.beginPath(); c.moveTo(x,122); c.lineTo(x,208); c.stroke(); } }
/* Un plot d'entraînement orange (x, y = le milieu de sa base au sol ; s = taille) ; lueur = halo jaune */
function plotGp66E(c,x,y,s=1,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-50,80,110,0,0,7); c.fill(); }
  c.fillStyle='rgba(0,0,0,.22)'; c.beginPath(); c.ellipse(10,4,62,14,0,0,7); c.fill();
  c.fillStyle='#d9480f'; c.beginPath(); c.ellipse(0,0,58,15,0,0,7); c.fill();
  c.fillStyle='#fd7e14'; c.strokeStyle='#d9480f'; c.lineWidth=4; c.beginPath(); c.moveTo(-40,-6); c.lineTo(-8,-140); c.lineTo(8,-140); c.lineTo(40,-6); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.moveTo(-28,-55); c.lineTo(-20,-88); c.lineTo(20,-88); c.lineTo(28,-55); c.closePath(); c.fill();
  c.restore(); }
/* Un ballon de foot */
function ballonGp66E(c,x,y,r=34){ c.fillStyle='#fff'; c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); for(let k=0;k<5;k++){ const a=-Math.PI/2+k*2*Math.PI/5; c[k?'lineTo':'moveTo'](x+Math.cos(a)*r*.36,y+Math.sin(a)*r*.36); } c.closePath(); c.fill();
  for(let k=0;k<5;k++){ const a=-Math.PI/2+k*2*Math.PI/5; c.beginPath(); c.moveTo(x+Math.cos(a)*r*.36,y+Math.sin(a)*r*.36); c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r); c.stroke(); } }
/* La corde tendue au sol de (x1, y) à (x2, y) ; u = déroulée */
function cordeGp66E(c,x1,x2,y,u=1){ if(!(u>0)) return; const X=x1+(x2-x1)*Math.min(1,u); c.lineCap='round';
  c.strokeStyle='#7f5539'; c.lineWidth=10; c.beginPath(); c.moveTo(x1,y); c.lineTo(X,y); c.stroke();
  c.strokeStyle='#f3d9a4'; c.lineWidth=6; c.beginPath(); c.moveTo(x1,y); c.lineTo(X,y); c.stroke();
  c.strokeStyle='#b08968'; c.lineWidth=2; for(let x=x1+8;x<X-4;x+=14){ c.beginPath(); c.moveTo(x,y-3); c.lineTo(x+6,y+3); c.stroke(); } }
/* Les petits traits du codage, au milieu de A → B, perpendiculaires ; n = 1 ou 2 */
function traitsGp66E(c,A,B,n=1,{coul='#e03131',L=40,ecart=18,lw=8,u=1}={}){ if(!(u>0)) return; const dx=B[0]-A[0], dy=B[1]-A[1], d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d, M=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; const l=L*Math.min(1,u);
  for(let k=0;k<n;k++){ const o=(k-(n-1)/2)*ecart, cx=M[0]+ux*o, cy=M[1]+uy*o; c.beginPath(); c.moveTo(cx-uy*l/2,cy+ux*l/2); c.lineTo(cx+uy*l/2,cy-ux*l/2); c.stroke(); } }
/* La loupe : un rond (cx, cy, R) qui montre agrandi k fois ce qu'il y a autour de (fx, fy) */
function loupeGp66E(c,cx,cy,R,fx,fy,k,dessin,{z=1}={}){ if(z<=0) return; const s=Math.min(1.06,z); R*=s;
  c.strokeStyle='rgba(33,37,41,.55)'; c.lineWidth=4; c.setLineDash([10,8]); c.beginPath(); c.moveTo(fx,fy); c.lineTo(cx,cy); c.stroke(); c.setLineDash([]);
  c.strokeStyle='#495057'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(cx+R*.72,cy+R*.72); c.lineTo(cx+R*1.12,cy+R*1.12); c.stroke();
  c.save(); c.beginPath(); c.arc(cx,cy,R,0,7); c.clip(); c.fillStyle='#51cf66'; c.fillRect(cx-R,cy-R,2*R,2*R);
  c.translate(cx,cy); c.scale(k*s,k*s); c.translate(-fx,-fy); dessin(c); c.restore();
  c.strokeStyle='#343a40'; c.lineWidth=10; c.beginPath(); c.arc(cx,cy,R,0,7); c.stroke(); }

FILMS['droites-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.135,'01-question':18.66,'01b-reponse':9.11,'02-commentaire':10.24,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAvant0=m0('Avant'), tTrois0=m0('trois'), tPlots0=m0('plots'), tCoach0=m0('coach'), tLigne0=m0('ligne'), tAl0=m0('alignés');
  const mq=(w,k=1)=>mot('01-question',w,k), tCordeQ=mq('corde'), tDernierQ=mq('plot'), tToucheQ=mq('touche'), tMilieuQ=mq('milieu');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tCordeR=mr('corde'), tToucheR=mr('touche'), tMilieuR=mr('milieu'), tAlR=mr('alignés'), tPresqueR=mr('Presque'), tCompteR=mr('compte');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tFigureC=mc('figure'), tQuatreC=mc('quatre'), tTraitC=mc('trait'), tAucunC=mc('aucun'), tCarreC=mc('carré'), tCommentC=mc('Comment'), tReponds=mc('Réponds');
  const finTitre=tAvant0-.3;
  const ORANGE='#e67700', ROSE='#c2255c', VERT='#2b8a3e', ROUGE='#c92a2a', BLEU='#1864ab';
  /* les trois plots : celui du milieu 30 px PLUS LOIN (l'œil croit qu'ils sont alignés) ; la corde au sol, de la base du 1er à la base du 3e */
  const PL=[[190,540],[528,500],[866,540]], YC=PL[0][1];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : quatre côtés au même trait, aucun petit carré */
      c.fillStyle='#fffdf5'; c.fillRect(0,0,1056,720);
      const L=[[528,200],[830,390],[528,580],[226,390]];
      figureFA(c,L,{coul:'rgba(165,216,255,.45)',trait:BLEU,lw:10,u:entreE(T,tFigureC-.2,tFigureC+.7),ombre:false});
      if(T>=tTraitC) for(let i=0;i<4;i++) traitsGp66E(c,L[i],L[(i+1)%4],1,{u:entreE(T,tTraitC+i*.12,tTraitC+i*.12+.3)});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,62,56,{z:zoom(T,tToiC,.45),coul:ROSE});
      if(T>=tQuatreC) etiquetteME(c,'4 côtés',175,175,50,{z:zoom(T,tQuatreC,.45),coul:BLEU});
      if(T>=tTraitC) etiquetteME(c,'même trait',875,175,50,{z:zoom(T,tTraitC,.45),coul:ROUGE});
      if(T>=tAucunC) etiquetteME(c,'aucun petit carré',528,665,50,{z:zoom(T,tAucunC,.45),coul:ORANGE});
      if(T>=tCommentC) rondNombreE(c,'?',528,390,60,{z:zoom(T,tCommentC,.5),coul:ROSE,fond:'#fff'});
      tab.maj(); return; }

    terrainGp66E(c);
    if(T>=q){ /* la corde du premier au dernier plot ; elle passe devant celui du milieu, sans le toucher */
      const enR=T>=r;
      const scene=c2=>{ PL.forEach(([x,y],i)=>plotGp66E(c2,x,y,1.1,{lueur:enR?(i===1&&T>=tMilieuR&&T<tAlR+.8?1:0):(i===1&&T>=tMilieuQ?.5+.5*Math.sin(T*4):0)}));
        cordeGp66E(c2,PL[0][0],PL[2][0],YC,enR?1:entreE(T,tCordeQ,tDernierQ+.2)); };
      scene(c);
      if(!enR){ if(T>=tToucheQ) rondNombreE(c,'?',528,640,50,{z:zoom(T,tToucheQ,.5),coul:ORANGE}); tab.maj(); return; }
      const yb=PL[1][1]+15*1.1;   /* le bas de la base du plot du milieu */
      if(T>=tToucheR) loupeGp66E(c,800,205,135,PL[1][0]+30,(yb+YC)/2,3.2,c2=>{ scene(c2);
          c2.strokeStyle='#c92a2a'; c2.fillStyle='#c92a2a'; c2.lineWidth=2.4; const x=PL[1][0]+30, y1=yb+1, y2=YC-5; c2.beginPath(); c2.moveTo(x,y1); c2.lineTo(x,y2); c2.stroke();
          for(const [y,sg] of [[y1,1],[y2,-1]]){ c2.beginPath(); c2.moveTo(x,y); c2.lineTo(x-4,y+sg*5); c2.lineTo(x+4,y+sg*5); c2.closePath(); c2.fill(); } },{z:zoom(T,tToucheR,.5)});
      if(T>=tAlR) etiquetteME(c,`pas alignés${NBSP}!`,270,190,60,{z:zoom(T,tAlR,.45),coul:ROUGE,lueur:1});
      if(T>=tPresqueR) etiquetteME(c,'presque, ça ne compte pas',528,660,48,{z:zoom(T,tPresqueR,.45),coul:ORANGE});
      tab.maj(); return; }

    /* l'accroche : les trois plots posés en ligne par le coach ; mon ballon */
    PL.forEach(([x,y],i)=>{ if(T>=tTrois0-.3+i*.15) plotGp66E(c,x,y,1.1*Math.min(1,zoom(T,tTrois0-.3+i*.15,.45)),{lueur:T>=tPlots0&&T<tCoach0?1:0}); });
    ballonGp66E(c,110,655,38);
    if(T>=tPlots0) etiquetteME(c,"plots d'entraînement",528,300,52,{z:zoom(T,tPlots0,.45),coul:BLEU});
    if(T>=tLigne0) etiquetteME(c,'en ligne',528,640,52,{z:zoom(T,tLigne0,.45),coul:VERT});
    if(T>=tAl0) etiquetteME(c,`alignés${NBSP}?`,830,190,56,{z:zoom(T,tAl0,.45),coul:ROSE,lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); qd.jusque('Elle'); const phraseQ=[qd('Elle ne touche pas'),qd('celui du milieu.'),qd('Les trois plots'),qd(`sont${NBSP}:`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse C${NBSP}!`);
  rd.jusque('ils'); const rep=[rd('ils ne sont'),rd(`pas alignés${NBSP}!`)];

  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#51cf66"/>`+
    [[60,190],[165,168],[270,190]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="34" ry="9" fill="#d9480f"/><path d="M${x-24} ${y-4}L${x-5} ${y-86}H${x+5}L${x+24} ${y-4}Z" fill="#fd7e14" stroke="#d9480f" stroke-width="3"/>`).join('')+
    `<path d="M60 194H270" stroke="#f3d9a4" stroke-width="7" stroke-linecap="round"/></svg>`;
  poserMiniature(outils,q-.3,'La corde<br>touche&nbsp;?',miniC);
  return { clips,FIN,titre:"Les plots de l'entraînement",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['alignés',tq('A'),tq('alignés')],['presque alignés,<br>donc alignés',tq('B'),tq('alignés',3)],['pas alignés',tq('C'),tq('alignés',4)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tAlR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
