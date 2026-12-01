/* ============================================================
   Série Ti Margo, FIN DU CP — SHORT 12 : « Le chaton perdu » (micro cp_reperage_defi), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-reperage-defi-short.json.
   Un salon : un canapé, une lampe à sa droite, un panier. Le chaton dort sous le canapé, à gauche de la lampe.
   A sur le canapé, B dans le panier, C sous le canapé : bonne réponse C. Commentaire : 3 livres, le rouge entre le bleu et le vert.
   Ceinture blanche. Dessins locaux du paquet « repérage » (fille 1) : emojiRpE, canapeRpE, lampeRpE, panierRpE.
   ============================================================ */
FILMS['reperage-defi']=function(outils){
  const DUR={'00-accroche':7.91,'01-question':7.99,'01b-reponse':7.21,'02-commentaire':6.92,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:42px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tSous0=m0('sous'), tCanape0=m0('canapé'), tGauche0=m0('gauche'), tLampe0=m0('lampe');
  const mq=(w,n=1)=>mot('01-question',w,n), tOu=mq('Où'), tAq=mq('A'), tBq=mq('B'), tCq=mq('C');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tSous=mr('Sous'), tGauche=mr('gauche'), tLampe=mr('lampe'), tChut=mr('Chut');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tLivre=mc('livre'), tEntre=mc('entre'), tDis=mc('Dis-le');
  const finTitre=tMon-.08;

  /* ---------- dessins du paquet « repérage » ---------- */
  function emojiRpE(c,e,x,y,taille,{miroir=false,z=1,a=1}={}){ if(z<=0||a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=Math.min(1.15,z); c.scale(miroir?-k:k,k);
    c.font=`${Math.round(taille)}px "Segoe UI Emoji"`; c.textAlign='center'; c.textBaseline='middle'; c.fillText(e,0,taille*.06); c.restore(); }
  function flecheRpE(c,x1,y1,x2,y2,u=1,coul=CRAIE.jaune,lw=9){ if(u<=0) return; const v=Math.min(1,u), xe=x1+(x2-x1)*v, ye=y1+(y2-y1)*v, a=Math.atan2(y2-y1,x2-x1), p=lw*2.6;
    c.save(); c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y1); c.lineTo(xe-Math.cos(a)*p*.6,ye-Math.sin(a)*p*.6); c.stroke();
    c.beginPath(); c.moveTo(xe,ye); c.lineTo(xe-Math.cos(a-.5)*p,ye-Math.sin(a-.5)*p); c.lineTo(xe-Math.cos(a+.5)*p,ye-Math.sin(a+.5)*p); c.closePath(); c.fill(); c.restore(); }
  /* un canapé vu de face, pieds en yBas, de x1 à x2 ; les pieds sont hauts (on voit dessous) */
  function canapeRpE(c,x1,x2,yBas,{lueur=0}={}){ const w=x2-x1, pied=90;
    if(lueur>0) lueurCP(c,(x1+x2)/2,yBas-45,w*.45,lueur);
    c.fillStyle='#5c3a1e'; [x1+30,x2-50].forEach(x=>c.fillRect(x,yBas-pied,20,pied));
    c.fillStyle='#7048e8'; c.fillRect(x1+20,yBas-pied-230,w-40,150); c.fillRect(x1,yBas-pied-80,w,80);
    c.fillStyle='#5f3dc4'; c.fillRect(x1-10,yBas-pied-170,60,170); c.fillRect(x2-50,yBas-pied-170,60,170);
    c.fillStyle='#845ef7'; c.fillRect(x1+50,yBas-pied-110,w/2-55,40); c.fillRect((x1+x2)/2+5,yBas-pied-110,w/2-55,40); }
  /* une lampe sur pied */
  function lampeRpE(c,x,yBas,h){ c.fillStyle='#495057'; c.fillRect(x-40,yBas-14,80,14); c.fillRect(x-6,yBas-h,12,h);
    c.fillStyle='#ffe066'; c.beginPath(); c.moveTo(x-55,yBas-h+20); c.lineTo(x+55,yBas-h+20); c.lineTo(x+32,yBas-h-70); c.lineTo(x-32,yBas-h-70); c.closePath(); c.fill();
    c.strokeStyle='#f08c00'; c.lineWidth=4; c.stroke(); }
  /* un panier rond pour le chat */
  function panierRpE(c,x,yBas,w){ c.fillStyle='#c77d3a'; c.beginPath(); c.ellipse(x,yBas-w*.18,w/2,w*.2,0,0,7); c.fill();
    c.fillStyle='#e8a15a'; c.beginPath(); c.ellipse(x,yBas-w*.3,w/2,w*.12,0,0,7); c.fill(); c.fillStyle='#ffc9c9'; c.beginPath(); c.ellipse(x,yBas-w*.3,w*.4,w*.08,0,0,7); c.fill(); }

  /* ---------- la scène ---------- */
  const SOL=640;
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : trois livres, le rouge entre le bleu et le vert */
      c.fillStyle='#a0522d'; c.fillRect(250,520,560,22);
      [['#1c7ed6',360],['#e03131',528],['#2f9e44',696]].forEach(([co,x],k)=>{ const z=zoom(T,tLivre-.2+k*.12,.4); if(z<=0) return;
        c.save(); c.translate(x,520); c.scale(Math.min(1.06,z),Math.min(1.06,z)); c.fillStyle=co; c.fillRect(-60,-300,120,300); c.fillStyle='rgba(255,255,255,.7)'; c.fillRect(-40,-250,80,14); c.fillRect(-40,-80,80,14); c.restore(); });
      if(T>=tEntre) ecrire(c,'?',528,120,100*zoom(T,tEntre,.5),CRAIE.jaune);
      tab.maj(); return; }
    const enRep=T>=r;
    c.fillStyle='#c98b4d'; c.fillRect(30,SOL,996,60);
    const z=zoom(T,tMon,.4); if(z<=0){ tab.maj(); return; }
    canapeRpE(c,120,620,SOL,{lueur:enRep&&T>=tSous?entreE(T,tSous,tSous+.4)*.6:0});
    lampeRpE(c,720,SOL,330); panierRpE(c,910,SOL,190);
    if(enRep&&T>=tSous){ emojiRpE(c,'🐈',370,SOL-48,180,{z:zoom(T,tSous,.4)}); if(T>=tChut){ const u=(T-tChut)%1.2/1.2; ecrire(c,'z',430+u*30,SOL-90-u*50,40,`rgba(255,255,255,${1-u})`); ecrire(c,'z',455+u*30,SOL-120-u*50,30,`rgba(255,255,255,${1-u})`); } }
    if(T<q){ if(T>=tSous0) ecrire(c,'sous le canapé,',528,70,56*zoom(T,tSous0,.4),CRAIE.blanc); if(T>=tGauche0) ecrire(c,'à gauche de la lampe',528,140,56*zoom(T,tGauche0,.4),CRAIE.blanc); }
    if(T>=q&&!enRep){ if(T>=tOu) ecrire(c,'?',528,90,100*zoom(T,tOu,.5),CRAIE.jaune);
      [[370,420,'A',tAq],[910,470,'B',tBq],[370,SOL-45,'C',tCq]].forEach(([x,y,l,t])=>{ if(T>=t) rondNombreE(c,l,x,y,46,{z:zoom(T,t,.5)}); }); }
    if(enRep&&T>=tGauche){ flecheRpE(c,690,SOL-45,470,SOL-45,entreE(T,tGauche,tGauche+.3),'#ff922b',10); ecrire(c,'à gauche de la lampe',528,90,62*zoom(T,tGauche,.4),CRAIE.jaune); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Où dort mon chaton ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('sous le canapé',[tSous,mr('le'),mr('canapé')]);

  const svg=`<svg width="330" height="200" viewBox="0 0 330 200"><rect x="6" y="6" width="318" height="188" rx="18" fill="#1f3b2c" stroke="#8a5a2b" stroke-width="12"/>`+
    `<rect x="40" y="70" width="170" height="50" fill="#7048e8"/><rect x="30" y="110" width="190" height="30" fill="#5f3dc4"/><rect x="50" y="140" width="8" height="34" fill="#5c3a1e"/><rect x="192" y="140" width="8" height="34" fill="#5c3a1e"/>`+
    `<rect x="252" y="80" width="5" height="94" fill="#495057"/><polygon points="232,84 278,84 268,52 242,52" fill="#ffe066"/>`+
    `<text x="125" y="58" font-family="Segoe UI" font-weight="800" font-size="44" fill="#ffd43b" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Où dort<br>le chaton ?',svg);
  return { clips,FIN,titre:'Le chaton perdu',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['',tq('A'),tq('A')],['',tq('B'),tq('B')],['',tq('C'),tq('C')]],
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
      else if(T<com){ T>=tChut?g.ouvre():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
