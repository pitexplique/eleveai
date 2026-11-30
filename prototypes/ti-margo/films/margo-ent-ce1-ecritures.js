/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 05 : « Le message de mamie » (micro ce1_entier_representations), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-ecritures-short.json.
   Mamie a laissé un mot sur la table, à côté d'un bocal de billes : « 300 + 5 ». Bonne réponse B (305).
   Réponse : 3 plaques de cent et 5 cubes ; le tableau c d u : 3, 0, 5 (pas de dizaine : un zéro au milieu) ; « 300 + 5 = 305 ».
   Commentaire : 20 barres de dix ; « 20 dizaines = ? ». Ceinture blanche.
   ============================================================ */

/* Un nombre à trois chiffres sous ses colonnes « c d u » (recopié de cduE_dc) : (x, y) = le chiffre des dizaines ; lu = lueurs ; z = zoom par chiffre */
function cduEc5E(c,x,y,n,{taille=110,lu={},zc={},coul={}}={}){ const s=String(n).padStart(3,' '), K=['c','d','u'], col=taille*.82;
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.4*l})`; c.beginPath(); c.roundRect(cx-col*.45,y-taille*1.2,col*.9,taille*1.8,16); c.fill(); }
    ecrire(c,k,cx,y-taille*.85,taille*.4,[CRAIE.r2,CRAIE.r1,CRAIE.r0][i]);
    const z=zc[k]??1; if(s[i]!==' '&&z>0) ecrire(c,s[i],cx,y,taille*Math.min(1.1,z),coul[k]||CRAIE.blanc); }); }
/* Le bocal de billes : (x, yBas) = le milieu du bas ; w, h */
function bocalEc5E(c,x,yBas,w,h,T){ const COUL=['#ff6b6b','#4dabf7','#ffd43b','#69db7c','#da77f2','#ffa94d'];
  c.save(); c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,w*.18); c.clip();
  c.fillStyle='rgba(208,235,255,.55)'; c.fillRect(x-w/2,yBas-h,w,h);
  let k=0; for(let row=0;row<11;row++) for(let i=0;i<7;i++,k++){ const bx=x-w/2+w*.09+i*w*.135+(row%2)*w*.065, by=yBas-18-row*h*.072;
    c.fillStyle=COUL[(k*5)%6]; c.beginPath(); c.arc(bx,by,w*.06,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(bx-w*.02,by-w*.02,w*.018,0,7); c.fill(); }
  c.restore();
  c.strokeStyle='#74c0fc'; c.lineWidth=6; c.beginPath(); c.roundRect(x-w/2,yBas-h,w,h,w*.18); c.stroke();
  c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x-w*.42,yBas-h-34,w*.84,38,10); c.fill();
  c.fillStyle='rgba(255,255,255,.45)'; c.fillRect(x-w*.38,yBas-h+20,w*.08,h*.7); }
/* Le petit mot de mamie : une feuille un peu penchée ; (x, y) = le centre */
function motMamieEc5E(c,x,y,w,h){ c.save(); c.translate(x,y); c.rotate(-.04);
  c.fillStyle='rgba(0,0,0,.15)'; c.fillRect(-w/2+8,-h/2+10,w,h);
  c.fillStyle='#fff9db'; c.fillRect(-w/2,-h/2,w,h); c.strokeStyle='#f59f00'; c.lineWidth=3; c.strokeRect(-w/2,-h/2,w,h);
  c.strokeStyle='rgba(116,192,252,.5)'; c.lineWidth=2; for(let yy=-h/2+44;yy<h/2;yy+=44){ c.beginPath(); c.moveTo(-w/2+14,yy); c.lineTo(w/2-14,yy); c.stroke(); }
  c.restore(); }
/* Un cœur (signature de mamie) */
function coeurEc5E(c,x,y,r){ c.fillStyle='#e64980'; c.beginPath(); c.moveTo(x,y+r); c.bezierCurveTo(x-r*1.6,y-r*.2,x-r*.7,y-r*1.3,x,y-r*.45); c.bezierCurveTo(x+r*.7,y-r*1.3,x+r*1.6,y-r*.2,x,y+r); c.fill(); }

FILMS['ecritures']=function(outils){
  const DUR={'00-accroche':8.75,'01-question':13.005,'01b-reponse':8.15,'02-commentaire':7.235,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMamie=m0('Mamie'), tMessage0=m0('message'), tTrois0=m0('trois'), tPlus0=m0('plus'), tCinq0=m0('cinq'), tBilles0=m0('billes'), tBocal0=m0('bocal');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tB=mr('B'), tTroisR=mr('Trois'), tEtR=mr('et'), tCinqR=mr('cinq'), tPasR=mr('pas'), tDizR=mr('dizaine'), tZeroR=mr('zéro'), tMilieuR=mr('milieu'), tTroisR2=mr('Trois',2), tCinqR2=mr('cinq',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tVingtC=mc('vingt'), tDizC=mc('dizaines'), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tMamie-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* 20 barres de dix, en deux rangées de 10 ; « 20 dizaines = ? » */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      for(let k=0;k<20;k++){ const t=tVingtC+k*.04; if(T<t) continue; barreDixE(c,262+(k%10)*68,62+(Math.floor(k/10)+1)*240,22,zoom(T,t,.35)); }
      if(T>=tDizC){ bandeauE(c,600,640,700,100,entreE(T,tDizC-.2,tDizC+.1));
        ecrire(c,'20 dizaines',520,640,68,CRAIE.blanc); }
      if(T>=tCombienC) ecrire(c,'= ?',800,640,72*zoom(T,tCombienC,.4),'#ffa94d');
      tab.maj(); return; }

    if(T>=r){ /* le tableau : 3 plaques + 5 cubes ; c d u : 3, 0, 5 ; 300 + 5 = 305 */
      c.fillStyle='#1e3a2c'; c.fillRect(0,0,1056,720);
      for(let i=0;i<3;i++) if(T>=tTroisR+i*.12) plaqueCentE(c,200+i*190,250,17,zoom(T,tTroisR+i*.12,.35));
      for(let i=0;i<5;i++) if(T>=tCinqR+i*.08) cubeUniteE(c,740+i*62,250,50,zoom(T,tCinqR+i*.08,.35));
      cduEc5E(c,560,440,305,{taille:140,lu:{d:T>=tPasR&&T<tTroisR2?1:0},
        zc:{c:T>=tTroisR?zoom(T,tTroisR,.4):0,d:T>=tZeroR?zoom(T,tZeroR,.4):0,u:T>=tCinqR?zoom(T,tCinqR,.4):0},
        coul:{d:T>=tZeroR?'#ffa94d':CRAIE.blanc}});
      if(T>=tPasR&&T<tTroisR2) ecrire(c,'0 dizaine',870,440,48*zoom(T,tPasR,.4),'#ffa94d');
      if(T>=tTroisR){ bandeauE(c,600,630,680,100,entreE(T,tTroisR-.2,tTroisR+.1));
        formuleE(c,T,600,630,['300','+','5','=','305'],[tTroisR,tEtR,tCinqR,tTroisR2,tCinqR2],72,[CRAIE.r2,CRAIE.blanc,CRAIE.r0,CRAIE.blanc,CRAIE.ok]); }
      tab.maj(); return; }

    /* la cuisine : la table, le bocal de billes, le mot de mamie */
    c.fillStyle='#fff4e6'; c.fillRect(0,0,1056,720);
    c.fillStyle='#ffe8cc'; for(let x=0;x<1056;x+=88) c.fillRect(x,0,44,470);
    c.fillStyle='#a9714b'; c.fillRect(0,470,1056,250); c.fillStyle='#8a5a3b'; c.fillRect(0,470,1056,16);
    bocalEc5E(c,905,600,210,320,T);
    if(T>=tBocal0) rondNombreE(c,'?',905,200,52,{z:zoom(T,tBocal0,.5),coul:'#e67700'});
    motMamieEc5E(c,470,330,600,400);
    if(T>=tMessage0) ecrire(c,'Mamie',470,490,46*zoom(T,tMamie,.4),'#c2255c');
    if(T>=tMessage0) coeurEc5E(c,580,490,16);
    if(T>=tTrois0) ecrire(c,'300',275,300,124*zoom(T,tTrois0,.4),'#1864ab');
    if(T>=tPlus0) ecrire(c,'+',440,300,124*zoom(T,tPlus0,.4),'#e8590c');
    if(T>=tCinq0) ecrire(c,'5',525,300,124*zoom(T,tCinq0,.4),'#1864ab');
    if(T>=q&&T>=tQuel) ecrire(c,'= ?',655,300,110*zoom(T,tQuel,.4),'#e67700');
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel nombre est-ce ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('300 + 5 = 305',[tTroisR,tEtR,tCinqR,tTroisR2,tCinqR2]);

  poserMiniature(outils,q-.3,'Quel<br>nombre ?',ardoiseMini([['300 + 5','#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Le message de mamie',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['350',tq('A'),tq('cinquante')],['305',tq('B'),tq('cinq')],['503',tq('C'),tq('trois',3)]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tTroisR2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
