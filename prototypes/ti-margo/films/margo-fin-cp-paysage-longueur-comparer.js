/* ============================================================
   Série Ti Margo, FIN DU CP — PAYSAGE 02 : « Les crayons de la trousse » (micro cp_longueur_comparer), 30/11/2026.
   Voix (validée) : manim/voix/margo-fin-cp-longueur-comparer-paysage.json.
   Le crayon bleu, décalé à droite, a l'air plus long ; j'aligne les deux bouts : c'est le rouge qui dépasse. Ranger trois baguettes.
   Questions : deux rubans alignés → A (le jaune) ; le piège des pailles non alignées → C (l'orange). Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 520) ; la carte est à droite.
   Dessins locaux du paquet « longueurs » (fille 1) : crayonLgE, rubanLgE, pailleLgE, baguetteLgE, repereLgE (recopiés d'un film à l'autre).
   ============================================================ */
FILMS['longueur-comparer']=function(outils){
  const DUR={'00-accroche':8.58,'01-aligner':7.245,'02-comparer':5.22,'03-ranger':6.145,'04-question':14.78,'04b-reponse':7.295,
    '05-question':16.34,'05b-reponse':9.17,'06-appris':8.85,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aligner':1,'02-comparer':1,'03-ranger':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,al,co,ra,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:56px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMon=m0('Mon'), tBleu=m0('bleu'), tRouge=m0('rouge'), tLequel=m0('Lequel'), tLong02=m0('long',2);
  const ma=(w,n=1)=>mot('01-aligner',w,n), tMets=ma('mets'), tEndroit=ma('endroit'), tAligneA=ma("J'aligne");
  const mco=(w,n=1)=>mot('02-comparer',w,n), tDepasse=mco('dépasse'), tLongC=mco('long');
  const mra=(w,n=1)=>mot('03-ranger',w,n), tObjets=mra('objets'), tAligneR=mra("j'aligne"), tCourte=mra('courte'), tLongue=mra('longue');
  const mq1=(w,n=1)=>mot('04-question',w,n), tRubans=mq1('rubans'), tLequel1=mq1('Lequel');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tA1=mr1('A'), tEndroit1=mr1('endroit'), tDepasse1=mr1('dépasse'), tLong1=mr1('long');
  const mq2=(w,n=1)=>mot('05-question',w,n), tPailles=mq2('pailles'), tAlignees=mq2('alignées'), tLaquelle=mq2('Laquelle');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tAligne2=mr2("J'aligne"), tOrange2=mr2("l'orange"), tDepasse2=mr2('dépasse'), tTrompait=mr2('trompait');
  const mA=(w,n=1)=>mot('06-appris',w,n), tAligneAp=mA("j'aligne"), tRegarde=mA('regarde'), tRanger=mA('ranger');
  const finTitre=tMon-.08;

  /* ---------- dessins du paquet « longueurs » ---------- */
  /* le crayon : la gomme à gauche (xa), la mine à droite (xb), couché sur yBas */
  function crayonLgE(c,xa,xb,yBas,{z=1,h=40,coul='#fcc419',a=1}={}){ if(z<=0||a<=0) return; const L=xb-xa, k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.globalAlpha=Math.min(1,a); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y); c.lineWidth=4; c.strokeStyle='#212529'; c.lineJoin='round';
    const g=Math.min(h*.9,L*.12), b=g*.5, p=Math.min(h*1.3,L*.18);
    c.fillStyle='#faa2c1'; c.beginPath(); c.roundRect(xa,y-h/2,g+6,h,[h*.3,0,0,h*.3]); c.fill(); c.stroke();
    c.fillStyle='#ced4da'; c.beginPath(); c.rect(xa+g,y-h/2,b,h); c.fill(); c.stroke();
    c.fillStyle=coul; c.beginPath(); c.rect(xa+g+b,y-h/2,L-g-b-p,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(0,0,0,.18)'; c.beginPath(); c.moveTo(xa+g+b,y); c.lineTo(xb-p,y); c.stroke(); c.strokeStyle='#212529';
    c.fillStyle='#f4d6a0'; c.beginPath(); c.moveTo(xb-p,y-h/2); c.lineTo(xb,y); c.lineTo(xb-p,y+h/2); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.moveTo(xb-p*.35,y-h*.175); c.lineTo(xb,y); c.lineTo(xb-p*.35,y+h*.175); c.closePath(); c.fill();
    c.restore(); }
  /* le ruban, de xa à xb */
  function rubanLgE(c,xa,xb,yBas,{z=1,h=30,coul='#e64980',bord='#862e9c'}={}){ if(z<=0) return; const k=Math.min(1.08,z), cx=(xa+xb)/2, y=yBas-h/2;
    c.save(); c.translate(cx,y); c.scale(k,k); c.translate(-cx,-y);
    c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=3; c.beginPath(); c.rect(xa,y-h/2,xb-xa,h); c.fill(); c.stroke();
    c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=4; c.beginPath(); c.moveTo(xa+4,y); c.lineTo(xb-4,y); c.stroke();
    c.restore(); }
  /* une paille rayée, de xa à xb, centrée sur y */
  function pailleLgE(c,xa,xb,y,coul,{h=24}={}){ c.save(); c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,h/2); c.fillStyle='#fff'; c.fill(); c.clip();
    c.fillStyle=coul; for(let x=xa-h;x<xb+h;x+=h*1.2){ c.beginPath(); c.moveTo(x,y+h/2); c.lineTo(x+h*.6,y+h/2); c.lineTo(x+h*1.2,y-h/2); c.lineTo(x+h*.6,y-h/2); c.closePath(); c.fill(); }
    c.restore(); c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=3; c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,h/2); c.stroke(); }
  /* une baguette en bois : de xa à xb, centrée sur y */
  function batonLgE(c,xa,xb,y,{h=30,coul='#c08550'}={}){ c.fillStyle=coul; c.strokeStyle='#5c3d1e'; c.lineWidth=4; c.beginPath(); c.roundRect(xa,y-h/2,xb-xa,h,6); c.fill(); c.stroke();
    c.strokeStyle='rgba(92,61,30,.35)'; c.lineWidth=2; c.beginPath(); c.moveTo(xa+10,y-3); c.lineTo(xb-10,y-5); c.moveTo(xa+20,y+6); c.lineTo(xb-30,y+5); c.stroke(); }
  /* un trait pointillé vertical (le départ commun, ou le bout d'un objet) */
  function repereLgE(c,x,y0,y1,u=1,coul=CRAIE.jaune){ if(u<=0) return; c.save(); c.strokeStyle=coul; c.lineWidth=5; c.setLineDash([12,9]);
    c.beginPath(); c.moveTo(x,y0); c.lineTo(x,y0+(y1-y0)*Math.min(1,u)); c.stroke(); c.restore(); }
  /* le bout qui dépasse : un halo doré de x0 à x1 */
  function depasseLgE(c,x0,x1,y,h,u){ if(u<=0) return; c.fillStyle=`rgba(255,212,59,${.5*Math.min(1,u)})`; c.beginPath(); c.roundRect(x0,y-h/2-10,x1-x0+14,h+20,14); c.fill(); }

  function table(c){ c.fillStyle='#c08550'; c.fillRect(0,0,1056,720); c.strokeStyle='rgba(92,61,30,.25)'; c.lineWidth=4; for(let y=70;y<720;y+=120){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y+10); c.stroke(); } }
  const BLEU='#339af0', ROUGE='#f03e3e';
  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      repereLgE(c,140,90,330,1,CRAIE.blanc); batonLgE(c,140,420,140,{h:44,coul:'#fab005'}); batonLgE(c,140,600,220,{h:44,coul:'#40c057'}); batonLgE(c,140,780,300,{h:44,coul:'#339af0'});
      [[tAligneAp,"j'aligne les deux bouts",420],[tRegarde,'je regarde qui dépasse',520],[tRanger,'je range du plus court au plus long',620]].forEach(([t,s,y],k)=>{
        if(T<t) return; c.fillStyle=CRAIE.ok; c.beginPath(); c.arc(80,y,12,0,7); c.fill(); ecrire(c,s,112,y,54*zoom(T,t,.4),k===1?CRAIE.jaune:CRAIE.blanc,'left'); });
      tab.maj(); return; }
    if(T>=q2){ /* le piège : les pailles ne sont pas alignées */
      const enR=T>=r2, X0=50;
      const xv=enR?160+(X0-160)*douxE(entreE(T,tAligne2,tAligne2+1)):160;
      repereLgE(c,X0,150,560,T>=tAlignees?entreE(T,tAlignees,tAlignees+.4):0,CRAIE.blanc);
      if(T>=tPailles){ pailleLgE(c,xv,xv+320,280,'#9c36b5',{h:44}); pailleLgE(c,X0,X0+380,440,'#fd7e14',{h:44}); }
      if(T>=mq2('A')) rondNombreE(c,'A',xv+320+52,280,32,{z:zoom(T,mq2('A'),.5)});
      if(T>=mq2('C')) rondNombreE(c,'C',X0+380+52,440,32,{z:zoom(T,mq2('C'),.5),coul:enR&&T>=tC2?CRAIE.ok:CRAIE.jaune});
      if(enR&&T>=tDepasse2){ depasseLgE(c,X0+320,X0+380,440,44,entreE(T,tDepasse2,tDepasse2+.3)); repereLgE(c,X0+320,230,490,entreE(T,tDepasse2,tDepasse2+.4),CRAIE.ok); }
      if(enR&&T>=tOrange2) ecrire(c,'la plus longue',285,610,54*zoom(T,tOrange2,.4),CRAIE.ok);
      if(!enR&&T>=tLaquelle) ecrire(c,'?',470,110,100*zoom(T,tLaquelle,.5),CRAIE.jaune);
      tab.maj(); return; }
    if(T>=q1){ /* deux rubans alignés */
      const enR=T>=r1, X0=60;
      repereLgE(c,X0,170,520,1,CRAIE.blanc);
      if(T>=tRubans){ rubanLgE(c,X0,X0+410,310,{h:64,coul:'#fcc419',bord:'#e67700'}); rubanLgE(c,X0,X0+300,460,{h:64,coul:'#51cf66',bord:'#2b8a3e'}); }
      if(enR&&T>=tDepasse1){ depasseLgE(c,X0+300,X0+410,278,64,entreE(T,tDepasse1,tDepasse1+.3)); repereLgE(c,X0+300,220,500,entreE(T,tDepasse1,tDepasse1+.4),CRAIE.ok); }
      if(enR&&T>=tLong1) ecrire(c,'le plus long',X0+205,580,60*zoom(T,tLong1,.4),CRAIE.ok);
      if(!enR&&T>=tLequel1) ecrire(c,'?',470,110,100*zoom(T,tLequel1,.5),CRAIE.jaune);
      tab.maj(); return; }

    table(c);
    if(T>=ra){ /* ranger : trois baguettes en marches */
      if(T>=tAligneR) repereLgE(c,180,120,560,entreE(T,tAligneR,tAligneR+.4),CRAIE.blanc);
      const u=entreE(T,tObjets,tObjets+.4);
      if(u>0){ c.save(); c.globalAlpha=u; batonLgE(c,180,440,220,{h:60,coul:'#fab005'}); batonLgE(c,180,640,340,{h:60,coul:'#40c057'}); batonLgE(c,180,860,460,{h:60,coul:'#339af0'}); c.restore(); }
      if(T>=tCourte) ecrire(c,'la plus courte',660,220,58*zoom(T,tCourte,.4),'#212529');
      if(T>=tLongue) ecrire(c,'la plus longue',600,575,58*zoom(T,tLongue,.4),'#212529');
      tab.maj(); return; }
    const u=T>=al?douxE(entreE(T,tMets,tMets+1)):0;
    const xBleu=380+(140-380)*u, xRouge=150+(140-150)*u;
    if(T>=tEndroit) repereLgE(c,140,140,600,entreE(T,tEndroit,tEndroit+.4),'#212529');
    crayonLgE(c,xBleu,xBleu+520,300,{z:zoom(T,tBleu-.2,.4),h:56,coul:BLEU});
    crayonLgE(c,xRouge,xRouge+600,470,{z:zoom(T,tRouge-.2,.4),h:56,coul:ROUGE});
    if(T>=co&&T>=tDepasse){ depasseLgE(c,660,740,442,56,entreE(T,tDepasse,tDepasse+.3)); repereLgE(c,660,230,520,entreE(T,tDepasse,tDepasse+.4),'#212529'); }
    if(T>=co&&T>=tLongC) ecrire(c,'le plus long',450,590,64*zoom(T,tLongC,.4),'#c92a2a');
    if(T<al&&T>=tLequel) ecrire(c,'?',960,200,110*zoom(T,tLequel,.5),'#212529');
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); qa.jusque('Lequel'); const phrase1=[qa('Lequel est le plus long ?')]; qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); qb.jusque('Laquelle'); const phrase2=[qb('Laquelle est vraiment la plus longue ?')]; qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:0,tBon:tA1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le jaune',tqa('A'),tqa('jaune')],['le vert',tqa('B'),tqa('vert')],['ils sont pareils',tqa('C'),tqa('pareils')]],
      tete:[[r1+.1,'Réponse '],[tA1,'A !']],reponse:[phraseE('Le jaune est le plus long',[mr1('Le',2),mr1('jaune',2),mr1('est'),mr1('le',3),mr1('plus'),tLong1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['la violette',tqb('A'),tqb('violette')],['elles sont pareilles',tqb('B'),tqb('pareilles')],["l'orange",tqb('C'),tqb("l'orange")]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],reponse:[phraseE("C'est l'orange qui dépasse",[mr2("C'est"),tOrange2,mr2('qui'),tDepasse2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-comparer')-.4,"J'aligne<br>d'abord !");
  return { clips,FIN,titre:'Les crayons de la trousse',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,al,co,ra,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<al) (T>=tLong02?g.reflechit():g.montre());
      else if(T<q1) (T>=tLongC&&T<ra)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
