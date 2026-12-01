/* ============================================================
   Série Ti Margo, problèmes CE1 — SHORT 08 : « Les pages de mon livre » (micro ce1_probleme_reponse), 29/11/2026.
   Voix (validée) : manim/voix/margo-prob-ce1-reponse-short.json.
   Un livre de 60 pages (6 paquets de 10), 20 lues. Bonne réponse C (« Il me reste 40 pages à lire. ») ; 60 − 20 = 40.
   Commentaire : une trousse de 10 crayons, 3 prêtés ; « ? ». Ceinture blanche.
   ============================================================ */

/* Le gros livre ouvert (centre x, y du haut, largeur w), un marque-page rouge */
function livreS8E(c,x,y,w,{z=1,T=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.5; c.save(); c.translate(x,y+h/2); c.scale(k,k);
  c.fillStyle='#1864ab'; c.beginPath(); c.roundRect(-w/2-14,-h/2-10,w+28,h+26,14); c.fill();
  for(const sx of [-1,1]){ c.fillStyle='#fffdf5'; c.strokeStyle='#ced4da'; c.lineWidth=3;
    c.beginPath(); c.moveTo(0,-h/2+6); c.quadraticCurveTo(sx*w*.25,-h/2-14,sx*w/2,-h/2); c.lineTo(sx*w/2,h/2); c.quadraticCurveTo(sx*w*.25,h/2-14,0,h/2+6); c.closePath(); c.fill(); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=4; for(let i=0;i<6;i++){ const yy=-h/2+40+i*(h-70)/5; c.beginPath(); c.moveTo(sx*30,yy); c.lineTo(sx*(w/2-30),yy); c.stroke(); } }
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(w*.3,-h/2-8); c.lineTo(w*.3,-h/2+70+4*Math.sin(T*2)); c.lineTo(w*.3+14,-h/2+58); c.lineTo(w*.3+28,-h/2+70); c.lineTo(w*.3+28,-h/2-8); c.fill();
  c.restore(); }
/* Un paquet de 10 pages (coin haut gauche, w, h) ; lue : vert */
function paquetPagesS8E(c,x,y,w,h,{lue=0,z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x+w/2,y+h/2); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w/2-10,-h/2-10,w+20,h+20,14); c.fill(); }
  c.fillStyle=lue?'#b2f2bb':'#fffdf5'; c.strokeStyle='#868e96'; c.lineWidth=3; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,8); c.fill(); c.stroke();
  c.strokeStyle=lue?'#51cf66':'#ced4da'; c.lineWidth=2; for(let i=1;i<10;i++){ const yy=-h/2+i*h/10; c.beginPath(); c.moveTo(-w/2+6,yy); c.lineTo(w/2-6,yy); c.stroke(); }
  c.restore(); }
/* Une accolade au-dessus (de x0 à x1, y = le bas) */
function accoladeS8E(c,x0,x1,y,coul){ const m=(x0+x1)/2; c.strokeStyle=coul; c.lineWidth=5; c.beginPath();
  c.moveTo(x0,y); c.quadraticCurveTo(x0,y-18,x0+20,y-18); c.lineTo(m-16,y-18); c.quadraticCurveTo(m,y-18,m,y-34); c.quadraticCurveTo(m,y-18,m+16,y-18);
  c.lineTo(x1-20,y-18); c.quadraticCurveTo(x1,y-18,x1,y); c.stroke(); }
/* La trousse ouverte (centre x, yBas, largeur w) */
function trousseS8E(c,x,yBas,w){ c.fillStyle='#7048e8'; c.strokeStyle='#5f3dc4'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,yBas-110,w,110,[10,10,40,40]); c.fill(); c.stroke();
  c.strokeStyle='#ffd43b'; c.lineWidth=6; c.setLineDash([14,10]); c.beginPath(); c.moveTo(x-w/2+20,yBas-90); c.lineTo(x+w/2-20,yBas-90); c.stroke(); c.setLineDash([]); }

FILMS['reponse']=function(outils){
  const DUR={'00-accroche':8.755,'01-question':14.995,'01b-reponse':9.325,'02-commentaire':9.7,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{font-size:36px!important;line-height:1.1;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tMon=m0('Mon'), tLivre=m0('livre'), tSoixante0=m0('soixante'), tVingt0=m0('vingt'), tCombien0=m0('Combien');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tSoixante=mr('Soixante'), tMoins=mr('moins'), tVingt=mr('vingt'), tQuarante=mr('quarante'), tPhrase=mr('phrase'), tUnite=mr("l'unité"), tPages=mr('pages');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTrousse=mc('trousse'), tDixC=mc('dix'), tPretes=mc('prêtes'), tTroisC=mc('trois'), tDis=mc('Dis');
  const finTitre=tMon-.08;
  const brille=T=>.6+.4*Math.sin(T*4);

  /* les 6 paquets de 10 pages : x 128 → 928, y 440 → 540 */
  const PX=k=>128+k*136, PW=120, PY=448, PH=96;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* la trousse : 10 crayons, 3 prêtés */
      const COUL=['#e03131','#f08c00','#fcc419','#2f9e44','#1c7ed6','#7048e8','#e64980','#0ca678','#495057','#a61e4d'];
      trousseS8E(c,450,600,600);
      for(let k=0;k<10;k++){ const t=tTrousse+k*.06; if(T<t) continue; const pre=k>=7, u=pre?douxE(entreE(T,tPretes,tPretes+.9)):0;
        crayonE(c,234+k*62+u*(210+(k-7)*10),pre?560-u*20:560,300,COUL[k],34,T>=tDis?1:zoom(T,t,.35),pre&&T>=tTroisC&&T<tTroisC+1.2?.7:0); }
      if(T>=tDixC) rondNombreE(c,'10',450,90,54,{z:zoom(T,tDixC,.5)});
      if(T>=tTroisC) rondNombreE(c,'3',930,150,48,{z:zoom(T,tTroisC,.5),coul:'#ffa8a8'});
      if(T>=tDis) rondNombreE(c,'?',140,150,48,{z:zoom(T,tDis,.5)});
      tab.maj(); return; }

    /* un fauteuil, le gros livre */
    c.save(); c.translate(10,-90); c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(60,150,170,250,[60,60,10,10]); c.fill(); c.fillStyle='#a51d1d'; c.beginPath(); c.roundRect(40,280,210,90,26); c.fill();
    c.fillStyle='#5c3d0a'; c.fillRect(64,370,18,40); c.fillRect(208,370,18,40); c.restore();
    if(T>=tLivre-.2) livreS8E(c,600,118,500,{z:zoom(T,tLivre-.2,.45),T});
    const quarante=T>=r&&T>=tQuarante;
    for(let k=0;k<6;k++){ const t=tSoixante0+k*.08; if(T<t) continue; const lue=k<2&&T>=tVingt0;
      paquetPagesS8E(c,PX(k),PY,PW,PH,{lue,z:T>=q?1:zoom(T,t,.4),lueur:(lue&&T<tCombien0)||(!lue&&((T>=tCombien0&&T<q)||(quarante&&T<tPhrase)))?.6:0}); }
    if(T>=tSoixante0&&(T<r||T<tSoixante)) ecrire(c,'60 pages',600,58,62*zoom(T,tSoixante0,.4),CRAIE.jaune);
    if(T>=tVingt0){ accoladeS8E(c,PX(0),PX(1)+PW,PY-8,'#8ce99a'); ecrire(c,'20 lues',(PX(0)+PX(1)+PW)/2,PY-62,44*zoom(T,tVingt0,.4),'#8ce99a'); }
    if(T>=tCombien0){ accoladeS8E(c,PX(2),PX(5)+PW,PY-8,CRAIE.jaune); ecrire(c,quarante?'40':'?',(PX(2)+PX(5)+PW)/2,PY-62,56*zoom(T,quarante?tQuarante:tCombien0,.4),quarante?CRAIE.ok:CRAIE.jaune); }
    if(T>=r&&T>=tSoixante){ bandeauE(c,600,62,560,110,entreE(T,tSoixante-.2,tSoixante+.1));
      formuleE(c,T,600,62,['60','−','20','=','40'],[tSoixante,tMoins,tVingt,tQuarante,tQuarante],90,[CRAIE.blanc,CRAIE.blanc,'#8ce99a',CRAIE.blanc,CRAIE.ok]); }
    if(T>=r&&T>=tPhrase){ const z=zoom(T,tPhrase,.4); ecrire(c,'Il me reste 40 pages à lire.',528,640,58*z,CRAIE.blanc);
      if(T>=tPages){ c.strokeStyle=CRAIE.jaune; c.lineWidth=6; c.beginPath(); c.moveTo(560,680); c.lineTo(712,680); c.stroke(); }
      else if(T>=tUnite) { c.fillStyle='rgba(255,212,59,.25)'; c.beginPath(); c.roundRect(552,600,168,80,12); c.fill(); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quelle est la bonne réponse ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('60 − 20 = 40',[tSoixante,tMoins,tVingt,tQuarante,tQuarante]);

  poserMiniature(outils,q-.3,'Une phrase<br>avec l\'unité',ardoiseMini([['60 pages','#ffd43b'],['20 lues'],['Il me reste … ?']]));
  return { clips,FIN,titre:'Les pages de mon livre',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['Il me reste 40 livres.',tq('A'),tq('livres')],["J'ai lu 40 pages.",tq('B'),tq('pages')],['Il me reste 40 pages à lire.',tq('C'),tq('lire')]],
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
      else if(T<com){ T>=tQuarante?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
