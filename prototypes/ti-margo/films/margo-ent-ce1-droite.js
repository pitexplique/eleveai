/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 12 : « Les sauts de la grenouille » (micro ce1_entier_droite), 30/11/2026.
   Voix (validée le 30/11) : manim/voix/margo-ent-ce1-droite-short.json.
   Ma grenouille saute sur les nénuphars, de dix en dix ; elle part de 0 et fait 4 sauts. Bonne réponse A (40).
   À la réponse, elle saute : 10, 20, 30, 40. Plouf ! Commentaire : de 100 en 100, 6 sauts depuis 0 → ? Ceinture blanche.
   ============================================================ */

/* Un nénuphar vu de biais (centre, demi-largeur) ; lueur : halo doré */
function nenupharEx12E(c,x,y,r,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*lueur})`; c.beginPath(); c.ellipse(0,0,r*1.25,r*.5,0,0,7); c.fill(); }
  c.fillStyle='#40c057'; c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,r,r*.36,0,.25,Math.PI*2-.05); c.lineTo(0,0); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='rgba(43,138,62,.6)'; c.lineWidth=3; for(const a of [1.2,2.2,3.4,4.5]){ c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*r*.8,Math.sin(a)*r*.3); c.stroke(); }
  c.restore(); }

FILMS['droite']=function(outils){
  const DUR={'00-accroche':8.65,'01-question':11.755,'01b-reponse':7.94,'02-commentaire':9.325,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMa0=m0('Ma'), tGren0=m0('grenouille'), tNenu0=m0('nénuphars'), tDix0=m0('dix',2), tZero0=m0('zéro'), tQuatre0=m0('quatre'), tSauts0=m0('sauts');
  const mq=(w,n=1)=>mot('01-question',w,n), tOu=mq('Où');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tDixR=mr('Dix'), tVingtR=mr('vingt'), tTrenteR=mr('trente'), tQuaranteR=mr('quarante'), tQuatreR=mr('Quatre'), tDixR2=mr('dix',2), tQuaranteR2=mr('quarante',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCentC=mc('cent',2), tZeroC=mc('zéro'), tOuC=mc('où'), tSixC=mc('six'), tSautsC=mc('sauts'), tDis=mc('Dis-le');
  const finTitre=tMa0-.08;

  const NX=k=>110+k*167, NY=430, NR=74;
  const SAUTS=[tDixR,tVingtR,tTrenteR,tQuaranteR];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : de 100 en 100, 6 sauts depuis 0 */
      c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
      const X=k=>90+k*146, y=400;
      c.strokeStyle=CRAIE.blanc; c.lineWidth=7; c.beginPath(); c.moveTo(60,y); c.lineTo(1010,y); c.stroke();
      c.fillStyle=CRAIE.blanc; c.beginPath(); c.moveTo(1030,y); c.lineTo(1004,y-14); c.lineTo(1004,y+14); c.closePath(); c.fill();
      for(let k=0;k<=6;k++){ c.lineWidth=6; c.beginPath(); c.moveTo(X(k),y-24); c.lineTo(X(k),y+24); c.stroke(); }
      if(T>=tCentC) ecrire(c,'de 100 en 100',528,110,70*zoom(T,tCentC,.4),'#74c0fc');
      if(T>=tZeroC) ecrire(c,'0',X(0),y+70,64*zoom(T,tZeroC,.4),CRAIE.blanc);
      if(T>=tSautsC) for(let k=0;k<6;k++) arcSautE(c,[X(k),y-30],[X(k+1),y-30],entreE(T,tSautsC+k*.18,tSautsC+k*.18+.3),90,CRAIE.jaune);
      if(T>=tSixC) ecrire(c,'6 sauts',528,250,64*zoom(T,tSixC,.4),CRAIE.jaune);
      if(T>=tOuC) rondNombreE(c,'?',X(6),y+95,64,{z:zoom(T,tOuC,.5)});
      tab.maj(); return; }

    /* la mare, les nénuphars alignés, la grenouille */
    c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,300); etangE(c,T,300);
    for(let k=0;k<6;k++) if(T>=tNenu0+k*.12) nenupharEx12E(c,NX(k),NY,NR,{z:zoom(T,tNenu0+k*.12,.4),lueur:T>=r&&k===4&&T>=tQuaranteR?.9:0});
    if(T>=tZero0) ecrire(c,'0',NX(0),NY+100,80*zoom(T,tZero0,.4),CRAIE.blanc);
    if(T>=tDix0&&T<r) ecrire(c,'de 10 en 10',528,110,68*zoom(T,tDix0,.4),'#2b8a3e');
    if(T>=tSauts0&&T<r){ bandeauE(c,528,200,420,90,1); ecrire(c,'4 sauts',528,202,64*zoom(T,tQuatre0,.4),CRAIE.jaune); }
    /* la grenouille : sur 0, puis 4 sauts à la réponse */
    let pos=[NX(0),NY+6];
    if(T>=r){ for(let k=0;k<4;k++){ const t0=SAUTS[k]-.45; if(T>=t0){ const u=entreE(T,t0,SAUTS[k]); pos=sautE([NX(k),NY+6],[NX(k+1),NY+6],u,150);
        arcSautE(c,[NX(k),NY-40],[NX(k+1),NY-40],u,110,CRAIE.jaune); } }
      SAUTS.forEach((t,k)=>{ if(T>=t) ecrire(c,String(10*(k+1)),NX(k+1),NY+100,80*zoom(T,t,.4),k===3?'#ffd43b':CRAIE.blanc); });
      if(T>=tQuaranteR+.1&&T<tQuaranteR+.9){ const u=entreE(T,tQuaranteR,tQuaranteR+.9); ploufE(c,NX(4),NY+10,u); } }
    grenouilleE(c,pos[0],pos[1],1.7);
    if(T>=q&&T<r&&T>=tOu) ecrire(c,'?',880,200,140*zoom(T,tOu,.5),'#e67700');
    if(T>=r&&T>=tQuatreR){ bandeauE(c,528,180,780,104,entreE(T,tQuatreR-.2,tQuatreR+.1));
      ecrire(c,'4 sauts de 10',410,182,56*zoom(T,tQuatreR,.4),CRAIE.blanc); if(T>=tQuaranteR2) ecrire(c,'→ 40',790,182,66*zoom(T,tQuaranteR2,.4),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où arrive-t-elle ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('10, 20, 30, 40.',[tDixR,tVingtR,tTrenteR,tQuaranteR]);
  const rep2=phraseE('4 sauts de 10 : 40 !',[tQuatreR,mr('sauts'),mr('de'),tDixR2,tDixR2,tQuaranteR2,tQuaranteR2]);

  poserMiniature(outils,q-.3,'Les sauts de<br>la grenouille',ardoiseMini([['de 10 en 10','#ffd43b'],['4 sauts'],['où ?']]));
  return { clips,FIN,titre:'Les sauts de la grenouille',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['40',tq('A'),tq('quarante')],['4',tq('B'),tq('quatre')],['14',tq('C'),tq('quatorze')]],
      tete:[[r+.1,'Réponse '],[tA,'A !']],reponse:[rep1,rep2],suite:[] },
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
      else if(T<com){ T>=tQuaranteR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
