/* ============================================================
   Série Ti Margo, repérage + droites CE1 — SHORT 13 : « Mes deux étoiles » (micro ce1_droite_defi), 04/12/2026.
   Voix (validée le 04/12) : manim/voix/margo-rd-ce1-droite-defi-short.json.
   Deux étoiles sur mon cahier : combien de droites passent par les deux ? Bonne réponse B (une seule) : la règle touche les deux étoiles,
   elle ne peut plus tourner. Commentaire : et par une seule étoile ? Ceinture blanche.
   ============================================================ */

/* La page du cahier : grands carreaux, marge rouge */
function cahierRd13E(c){ c.fillStyle='#c08552'; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(0,0,0,.2)'; c.fillRect(80,32,920,670); c.fillStyle='#fffdf5'; c.fillRect(70,20,920,670);
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let y=60;y<690;y+=34){ c.beginPath(); c.moveTo(70,y); c.lineTo(990,y); c.stroke(); }
  c.strokeStyle='#ffa8a8'; c.lineWidth=3; c.beginPath(); c.moveTo(160,20); c.lineTo(160,690); c.stroke(); }
/* Une étoile jaune dessinée au feutre (x, y = le centre) */
function etoileRd13E(c,x,y,r=40,{lueur=0,z=1}={}){ if(z<=0) return; r*=Math.min(1.2,z); halo_RD(c,x,y,r*1.6,lueur);
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath();
  for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r*.45:r; c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e67700'; c.beginPath(); c.arc(x,y,3.5,0,7); c.fill(); }
/* Une règle transparente posée en biais, BORD par (x1, y1) → (x2, y2) ; rot = un petit angle d'essai (elle « essaie » de tourner autour du milieu) */
function regleRd13E(c,x1,y1,x2,y2,{w=70,cote=1,dep=90,u=1,rot=0,lueurBord=0}={}){ if(u<=0) return; const v=douxE(Math.min(1,u));
  const L=Math.hypot(x2-x1,y2-y1), ux=(x2-x1)/L, uy=(y2-y1)/L, nx=uy*cote, ny=-ux*cote, off=(1-v)*-60, mx=(x1+x2)/2, my=(y1+y2)/2;
  c.save(); c.translate(mx,my); c.rotate(rot); c.translate(-mx,-my); c.globalAlpha=v; c.translate(x1-ux*dep+nx*-off,y1-uy*dep+ny*-off); c.transform(ux,uy,nx,ny,0,0);
  const LL=L+2*dep; c.fillStyle='rgba(255,236,153,.72)'; c.strokeStyle='#e67700'; c.lineWidth=4; c.beginPath(); c.rect(0,0,LL,w); c.fill(); c.stroke();
  c.strokeStyle='rgba(166,92,0,.85)'; c.lineWidth=2.5; for(let k=0;k*16<LL-4;k++){ const h=k%5===0?w*.38:w*.2; c.beginPath(); c.moveTo(4+k*16,0); c.lineTo(4+k*16,h); c.stroke(); }
  if(lueurBord>0){ c.strokeStyle=`rgba(255,212,59,${lueurBord})`; c.lineWidth=9; c.beginPath(); c.moveTo(0,0); c.lineTo(LL,0); c.stroke(); }
  c.restore(); }
/* Une croix rouge (« impossible ») */
function nonRd13E(c,x,y,r=30,z=1){ if(z<=0) return; r*=Math.min(1.2,z); c.fillStyle='#fff'; c.strokeStyle='#e03131'; c.lineWidth=6; c.beginPath(); c.arc(x,y,r*1.3,0,7); c.fill(); c.stroke();
  c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-r*.6,y-r*.6); c.lineTo(x+r*.6,y+r*.6); c.moveTo(x+r*.6,y-r*.6); c.lineTo(x-r*.6,y+r*.6); c.stroke(); }

FILMS['droite-defi']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':8.36,'01-question':13.425,'01b-reponse':7.835,'02-commentaire':8.575,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tSur0=m0('Sur'), tEt0=m0('étoiles'), tDroite0=m0('droite'), tDeux0=m0('deux',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tComb=mq('Combien'), tEtQ=mq('étoiles');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tRegle=mr('règle'), tEtR=mr('étoiles'), tElle=mr('elle'), tTourner=mr('tourner'), tUne=mr('Une'), tDroiteR=mr('droite');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tEtC=mc('étoile'), tComC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tSur0-.3;
  const ORANGE='#e67700', ROSE='#c2255c';
  const E1=[330,470], E2=[770,250];

  function dessiner(T){ const c=tab.c; tab.effacer(); cahierRd13E(c);
    if(T>=com){ /* à toi : une seule étoile */
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,560,100,64*zoom(T,tToiC,.4),ROSE);
      etoileRd13E(c,560,400,56,{z:T>=tEtC-.2?zoom(T,tEtC-.2,.5):0,lueur:T>=tEtC?.7:0});
      if(T>=tComC) rondNombreE(c,'?',820,250,56,{z:zoom(T,tComC,.5),coul:ORANGE});
      tab.maj(); return; }

    if(T>=r){ /* la règle touche les deux étoiles : elle ne peut plus tourner */
      const essai=T>=tElle&&T<tUne?Math.sin((T-tElle)*14)*.035*(1-entreE(T,tTourner+.4,tUne)):0;
      if(T>=tUne) segmentRD(c,...E1,...E2,{u:douxE(entreE(T,tUne,tDroiteR+.2)),coul:'#1c7ed6',lw:7,droite:true,deb:140});
      regleRd13E(c,...E1,...E2,{u:entreE(T,tRegle,tEtR),cote:-1,rot:essai,lueurBord:T>=tEtR&&T<tElle?1:0});
      etoileRd13E(c,...E1,46,{lueur:T>=tEtR&&T<tElle?1:0}); etoileRd13E(c,...E2,46,{lueur:T>=tEtR&&T<tElle?1:0});
      if(T>=tTourner&&T<tUne) nonRd13E(c,880,520,34,zoom(T,tTourner,.5));
      if(T>=tDroiteR) etiquetteME(c,'une seule droite',330,150,62,{z:zoom(T,tDroiteR,.45),coul:ROSE,lueur:1});
      tab.maj(); return; }

    if(T>=q){ /* les deux étoiles en grand */
      etoileRd13E(c,...E1,56,{lueur:T>=tEtQ&&T<tEtQ+1?1:0}); etoileRd13E(c,...E2,56,{lueur:T>=tEtQ&&T<tEtQ+1?1:0});
      if(T>=tComb) rondNombreE(c,'?',330,200,58,{z:zoom(T,tComb,.5),coul:ORANGE});
      tab.maj(); return; }

    /* mon cahier : deux étoiles, ma règle à côté */
    etoileRd13E(c,...E1,48,{z:T>=tEt0-.3?zoom(T,tEt0-.3,.5):0,lueur:T>=tDeux0?1:0}); etoileRd13E(c,...E2,48,{z:T>=tEt0-.15?zoom(T,tEt0-.15,.5):0,lueur:T>=tDeux0?1:0});
    regleRd13E(c,260,640,900,640,{w:60,cote:1,dep:20});
    if(T>=tDroite0) rondNombreE(c,'?',870,470,50,{z:zoom(T,tDroite0,.5),coul:ORANGE});
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Combien de droites'),qd('différentes'),qd('passent par mes'),qd(`deux étoiles${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  const rd=dit('01b-reponse'); rd('Réponse B !');
  const rep=[rd('Ma règle touche'),rd(`les deux étoiles${NBSP}:`),rd('elle ne peut'),rd('plus tourner.'),rd(`Une seule droite${NBSP}!`)];

  const st=(x,y,r)=>{ let p=''; for(let k=0;k<10;k++){ const a=-Math.PI/2+k*Math.PI/5, rr=k%2?r*.45:r; p+=(k?'L':'M')+(x+Math.cos(a)*rr).toFixed(1)+' '+(y+Math.sin(a)*rr).toFixed(1); } return `<path d="${p}Z" fill="#fcc419" stroke="#e67700" stroke-width="3"/>`; };
  const miniC=`<svg width="330" height="230" viewBox="0 0 330 230"><rect width="330" height="230" rx="20" fill="#fffdf5"/><line x1="10" y1="200" x2="320" y2="30" stroke="#1c7ed6" stroke-width="6"/>${st(80,172,30)}${st(250,79,30)}</svg>`;
  poserMiniature(outils,q-.3,'Combien<br>de droites&nbsp;?',miniC);
  return { clips,FIN,titre:'Mes deux étoiles',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['beaucoup',tq('A'),tq('beaucoup')],['une seule',tq('B'),tq('seule')],['deux',tq('C'),tq('deux',2)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=tUne?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
