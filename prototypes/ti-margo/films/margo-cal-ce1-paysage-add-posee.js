/* ============================================================
   Série Ti Margo, calcul CE1 — PAYSAGE 01 : « Les livres de la bibliothèque » (micro ce1_addition_posee), 29/11/2026.
   Voix (validée) : manim/voix/margo-cal-ce1-add-posee-paysage.json.
   J'aide Léa, la bibliothécaire : 47 livres lundi, 25 mardi ; je pose 47 + 25 : 7 + 5 = 12, je retiens 1 ; 1 + 4 + 2 = 7 ; 72.
   Questions : 58 + 34 → C (92) ; 45 + 7 (pose de travers) → B (52), le piège 115. Ceinture blanche.
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */
FILMS['add-posee']=function(outils){
  const DUR={'00-accroche':12.095,'01-aligner':6.405,'02-unites':8.635,'03-dizaines':10.245,'04-question':13.535,'04b-reponse':11.215,
    '05-question':15.34,'05b-reponse':18.335,'06-appris':7.905,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-aligner':1,'02-unites':1,'03-dizaines':1.2,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,al,un,di,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tAide=m0("J'aide"), tLea=m0('Léa'), tLundi=m0('Lundi'), t47=m0('quarante-sept'), tMardi=m0('Mardi'), t25=m0('vingt-cinq'), tCombien0=m0('Combien');
  const ma=(w,n=1)=>mot('01-aligner',w,n), tPose=ma('pose'), tUnitesA=ma('unités'), tDizainesA=ma('dizaines');
  const mu=(w,n=1)=>mot('02-unites',w,n), tSept=mu('Sept'), tPlusU=mu('plus'), tCinq=mu('cinq'), tDouze=mu('douze'), tDeux=mu('deux'), tRetiens=mu('retiens');
  const md=(w,n=1)=>mot('03-dizaines',w,n), tUnD=md('un'), tPlusD=md('plus'), tQuatreD=md('quatre'), tPlusD2=md('plus',2), tDeuxD=md('deux'), tSeptD=md('sept'),
    tQS=md('Quarante-sept'), tPlusD3=md('plus',3), tVC=md('vingt-cinq'), tEgale=md('égale'), tSD=md('soixante-douze'), tSD2=md('Soixante-douze',2);
  const mq1=(w,n=1)=>mot('04-question',w,n), tQ58=mq1('Cinquante-huit'), tQPlus=mq1('plus'), tQ34=mq1('trente-quatre');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tHuit1=mr1('Huit'), tPlus1=mr1('plus'), tQuatre1=mr1('quatre'), tDouze1=mr1('douze'), tDeux1=mr1('deux'), tRetiens1=mr1('retiens'),
    tUn1=mr1('Un',2), tPlus1b=mr1('plus',2), tCinq1=mr1('cinq'), tPlus1c=mr1('plus',3), tTrois1=mr1('trois'), tNeuf1=mr1('neuf'), tQVD1=mr1('Quatre-vingt-douze');
  const mq2=(w,n=1)=>mot('05-question',w,n), tQ45=mq2('Quarante-cinq'), tQPlus2=mq2('plus'), tQ7=mq2('sept'), tAttention=mq2('Attention');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tLe7=mr2('sept'), tSous2=mr2('sous'), tLe5=mr2('cinq'), tUnites2=mr2('unités'), tCinq2=mr2('Cinq',2), tPlus2=mr2('plus'), tSept2=mr2('sept',2),
    tDouze2=mr2('douze'), tDeux2=mr2('deux'), tRetiens2=mr2('retiens'), tQuatre2=mr2('Quatre'), tPlus2b=mr2('plus',2), tUn2=mr2('un',2), tCinq2b=mr2('cinq',3), tCD2=mr2('Cinquante-deux'),
    tCent2=mr2('Cent'), tPiege2=mr2('piège');
  const mA=(w,n=1)=>mot('06-appris',w,n), tPoseA=mA('pose'), tCommence=mA('commence'), tOublie=mA("n'oublie");
  const finTitre=tAide-.08;

  const COUL=['#c92a2a','#1971c2','#2f9e44','#f08c00','#862e9c','#e8590c','#0c8599'];
  /* une pile de livres posés à plat : (x, yBas) ; n livres ; w = la largeur */
  function pileLivresE(c,x,yBas,n,w,{z=1,lueur=0,k0=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), h=w*.16;
    c.save(); c.translate(x,yBas); c.scale(k,k);
    if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.roundRect(-w*.65,-n*h-20,w*1.3,n*h+30,18); c.fill(); }
    for(let i=0;i<n;i++){ const dx=((i*37+k0*11)%5-2)*w*.025, ww=w*(.86+((i*53+k0)%4)*.04), y=-(i+1)*h;
      c.fillStyle=COUL[(i+k0)%COUL.length]; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=3; c.beginPath(); c.roundRect(dx-ww/2,y,ww,h-3,5); c.fill(); c.stroke();
      c.fillStyle='#fffdf7'; c.fillRect(dx+ww/2-12,y+5,8,h-13); c.fillStyle='rgba(255,255,255,.55)'; c.fillRect(dx-ww*.3,y+h*.38,ww*.35,4); }
    c.restore(); }
  /* le mur de la bibliothèque : des étagères pleines de livres debout */
  function biblio(c){ c.fillStyle='#4a3424'; c.fillRect(0,0,1056,720);
    for(let r=0;r<1;r++){ const y=150; let x=20, i=r*7;
      while(x<1036){ const w=26+(i*17)%22, h=95+(i*29)%40; c.fillStyle=COUL[i%COUL.length]; c.fillRect(x,y-h,w,h); c.fillStyle='rgba(255,255,255,.35)'; c.fillRect(x+w*.3,y-h+14,w*.4,5); x+=w+3; i++; }
      c.fillStyle='#8a5a2b'; c.fillRect(0,y,1056,18); }
    c.fillStyle='#6b4a2b'; c.fillRect(0,560,1056,160); c.fillStyle='#8a5a2b'; c.fillRect(0,560,1056,14); }

  /* les deux piles, petites, à gauche pendant l'explication */
  function rappel(c){ pileLivresE(c,95,330,6,120); ecrire(c,'47',95,380,56,CRAIE.jaune); pileLivresE(c,95,600,4,120,{k0:3}); ecrire(c,'25',95,650,56,CRAIE.ok); }

  function lecon(c,T){ rappel(c);
    const lu=(T>=tUnitesA&&T<tDizainesA)||(T>=un&&T<di)?1:0, ld=(T>=tDizainesA&&T<un)||(T>=di&&T<tQS)?1:0;
    poseeCe1(c,T,600,240,47,25,{taille:140,res:T>=un?72:null,tRes:[tDeux,tSeptD,0],retenue:{col:'d',t:tRetiens},lueurs:{u:lu,d:ld},z:zoom(T,tPose,.4)});
    if(T>=un&&T<di) formuleE(c,T,880,300,['7','+','5','=','12'],[tSept,tPlusU,tCinq,tDouze,tDouze],58,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
    if(T>=un&&T>=tDeux&&T<di){ ecrire(c,'j\'écris 2',880,420,48,CRAIE.ok); if(T>=tRetiens) ecrire(c,'je retiens 1',880,500,48,CRAIE.ret); }
    if(T>=di&&T<tQS) formuleE(c,T,870,300,['1','+','4','+','2','=','7'],[tUnD,tPlusD,tQuatreD,tPlusD2,tDeuxD,tSeptD,tSeptD],52,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
    if(T>=tQS){ formuleE(c,T,870,300,['47','+','25','=','72'],[tQS,tPlusD3,tVC,tEgale,tSD],58);
      if(T>=tSD2){ pileLivresE(c,870,560,7,150,{z:zoom(T,tSD2,.4),lueur:.8}); ecrire(c,'72 livres',870,620,58*zoom(T,tSD2,.4),CRAIE.ok); } }
  }

  /* question 1 : 58 + 34 posée, et le matériel en dessous */
  function question1(c,T){ const rep=T>=r1;
    const lu=rep&&T>=tHuit1&&T<tUn1?1:0, ld=rep&&T>=tUn1?1:0;
    if(T>=tQ58||rep) poseeCe1(c,T,330,230,58,34,{taille:100,z:rep?1:zoom(T,tQ58,.4),res:rep?92:null,tRes:[tDeux1,tNeuf1,0],retenue:rep?{col:'d',t:tRetiens1}:null,lueurs:{u:lu,d:ld}});
    if(!rep){
      if(T>=tQ58) costumeE(c,14,705,16,5,8,{ligne:4,zb:i=>zoom(T,tQ58+i*.08,.4),zu:i=>zoom(T,tQ58+.4+i*.06,.4)});
      if(T>=tQPlus) ecrire(c,'+',228,630,60,CRAIE.jaune);
      if(T>=tQ34) costumeE(c,252,705,16,3,4,{ligne:4,zb:i=>zoom(T,tQ34+i*.08,.4),zu:i=>zoom(T,tQ34+.3+i*.06,.4)});
    } else { bandeauE(c,240,640,470,100,entreE(T,tHuit1-.3,tHuit1));
      if(T>=tHuit1&&T<tUn1) formuleE(c,T,240,640,['8','+','4','=','12'],[tHuit1,tPlus1,tQuatre1,tDouze1,tDouze1],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tUn1) formuleE(c,T,240,640,['1','+','5','+','3','=','9'],[tUn1,tPlus1b,tCinq1,tPlus1c,tTrois1,tNeuf1,tNeuf1],54,[CRAIE.ret,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]); }
  }

  /* question 2 : 45 + 7, une pose de travers (le 7 sous le 4) en gris ; la réponse remet le 7 sous le 5 */
  function question2(c,T){ const rep=T>=r2;
    if(T>=tQ45) formuleE(c,T,240,55,['45','+','7'],[tQ45,tQPlus2,tQ7],64,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
    if(!rep){ if(T>=tAttention){ c.save(); c.globalAlpha=.5*Math.min(1,zoom(T,tAttention,.4)); poseeCe1(c,T,330,200,45,7,{taille:80,decalBas:1}); c.restore();
        ecrire(c,'?',240,560,120*zoom(T,tAttention+.3,.5),CRAIE.jaune); }
      return; }
    const dec=1-entreE(T,tLe7,tLe5+.2), lu=T>=tUnites2&&T<tQuatre2?1:0, ld=T>=tQuatre2&&T<tCent2?1:0;
    poseeCe1(c,T,330,200,45,7,{taille:80,decalBas:dec,res:dec<.01?52:null,tRes:[tDeux2,tCinq2b,0],retenue:{col:'d',t:tRetiens2},lueurs:{u:lu,d:ld}});
    if(T<tCent2){ bandeauE(c,240,600,470,100,entreE(T,tCinq2-.3,tCinq2));
      if(T>=tCinq2&&T<tQuatre2) formuleE(c,T,240,600,['5','+','7','=','12'],[tCinq2,tPlus2,tSept2,tDouze2,tDouze2],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      if(T>=tQuatre2) formuleE(c,T,240,600,['4','+','1','=','5'],[tQuatre2,tPlus2b,tUn2,tCinq2b,tCinq2b],60,[CRAIE.blanc,CRAIE.blanc,CRAIE.ret,CRAIE.blanc,CRAIE.ok]); }
    else { c.save(); c.globalAlpha=.6; poseeCe1(c,T,330,500,45,7,{taille:64,decalBas:1,res:115,tRes:[tCent2,tCent2,tCent2],entetes:false,coulRes:CRAIE.faux}); c.restore();
      croixE(c,250,585,210,entreE(T,tPiege2-.2,tPiege2+.5)); }
  }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      poseeCe1(c,T,230,250,47,25,{taille:90,res:72,tRes:[ap,ap,0],retenue:{col:'d',t:ap},lueurs:{u:T>=tPoseA&&T<tOublie?.8:0,d:T>=tOublie?.8:0}});
      [[tPoseA,'1. unités sous unités',CRAIE.blanc],[tCommence,'2. je commence par les unités',CRAIE.r0],[tOublie,"3. je n'oublie pas la retenue",CRAIE.ret]].forEach(([t,s,coul],k)=>{
        if(T>=t) ecrire(c,s,360,220+k*130,46*zoom(T,t,.4),coul,'left'); });
      tab.maj(); return; }
    if(T>=q2){ question2(c,T); tab.maj(); return; }
    if(T>=q1){ question1(c,T); tab.maj(); return; }
    if(T>=al){ lecon(c,T); tab.maj(); return; }
    biblio(c);
    dameE(c,960,690,1.5,{tend:T>=tLea?.6:0,T,robe:'#5f3dc4'});
    if(T>=tLundi){ bandeauE(c,240,205,220,80,zoom(T,tLundi,.4)); ecrire(c,'Lundi',240,205,58*zoom(T,tLundi,.4),CRAIE.blanc); }
    if(T>=t47){ pileLivresE(c,240,700,9,250,{z:zoom(T,t47,.4)}); rondNombreE(c,'47',240,290,52,{z:zoom(T,t47,.5)}); }
    if(T>=tMardi){ bandeauE(c,580,205,220,80,zoom(T,tMardi,.4)); ecrire(c,'Mardi',580,205,58*zoom(T,tMardi,.4),CRAIE.blanc); }
    if(T>=t25){ pileLivresE(c,580,700,5,250,{z:zoom(T,t25,.4),k0:3}); rondNombreE(c,'25',580,290,52,{z:zoom(T,t25,.5),coul:CRAIE.ok}); }
    if(T>=tCombien0){ ecrire(c,'+',410,590,110*zoom(T,tCombien0,.4),CRAIE.jaune); ecrire(c,'= ?',790,560,100*(.92+.08*Math.sin(T*4))*zoom(T,tCombien0,.5),CRAIE.jaune); }
    tab.maj();
  }

  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:[phraseE('58 + 34 ?',[tQ58,tQPlus,tQ34,tQ34])],pause:[dit('04-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['82',tqa('A'),tqa('quatre-vingt-deux')],['812',tqa('B'),tqa('huit')],['92',tqa('C'),tqa('quatre-vingt-douze')]],
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:[phraseE('58 + 34 = 92',[tQVD1,tQVD1,tQVD1,tQVD1,tQVD1])],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:[phraseE('45 + 7 ?',[tQ45,tQPlus2,tQ7,tQ7])],pause:[dit('05-question').jusque('Mets')('Mets pause, et choisis !')],
      choix:[['115',tqb('A'),tqb('cent')],['52',tqb('B'),tqb('cinquante-deux')],['412',tqb('C'),tqb('quatre')]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:[phraseE('45 + 7 = 52',[tCD2,tCD2,tCD2,tCD2,tCD2])],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-unites')-.3,'Poser<br>une addition');
  return { clips,FIN,titre:'Les livres de la bibliothèque',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,al,un,di,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tSD2&&T<q1)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
