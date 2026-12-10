/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 08 : « Les cigognes » (micro ce2_addition_posee), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-addition-short.json.
   Samedi 2 475 cigognes, dimanche 1 386 : combien en tout ? A 3 861, B 3 751, C 3 851 → A.
   Réponse : 5 + 6 = 11 (je retiens 1), 7 + 8 + 1 = 16 (je retiens 1), 4 + 3 + 1 = 8, 2 + 1 = 3 : 3 861. Commentaire : 1 500 + 1 500 = ?
   Dessins propres à l'épisode (suffixe Na08). Ceinture blanche.
   ============================================================ */

/* Une cigogne en vol : (x, y) = le corps ; s = l'échelle (1 ≈ 220 px d'envergure) ; aile = battement (−1 → 1) ; sens = 1 vers la droite */
function cigogneNa08E(c,x,y,s=1,aile=0,sens=1){ c.save(); c.translate(x,y); c.scale(s*sens,s);
  /* pattes rouges vers l'arrière */
  c.strokeStyle='#e8590c'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-34,6); c.lineTo(-96,14); c.moveTo(-34,10); c.lineTo(-94,22); c.stroke();
  /* les ailes : blanches, bout noir */
  const h=aile*46;
  for(const sg of [-1,1]){ c.fillStyle='#f8f9fa'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,0); c.quadraticCurveTo(-10,sg*30-h*.6,6,sg*12-h);
      c.lineTo(30,sg*14-h*1.3); c.quadraticCurveTo(18,sg*4,14,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#212529'; c.beginPath(); c.moveTo(2,sg*10-h*.95); c.lineTo(32,sg*16-h*1.35); c.lineTo(50,sg*20-h*1.5); c.lineTo(24,sg*6-h*.7); c.closePath(); c.fill(); }
  /* le corps, le cou, la tête, le bec rouge */
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,40,15,0,0,7); c.fill(); c.stroke();
  c.lineWidth=9; c.strokeStyle='#fff'; c.beginPath(); c.moveTo(34,-2); c.lineTo(70,-6); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(76,-7,10,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(80,-10,2.5,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(84,-10); c.lineTo(122,-3); c.lineTo(84,-2); c.closePath(); c.fill();
  c.restore(); }
/* Le ciel d'automne : dégradé, soleil bas, collines, arbres roux */
function cielAutomneNa08E(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#74c0fc'); g.addColorStop(.7,'#ffd8a8'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='rgba(255,236,153,.9)'; c.beginPath(); c.arc(140,520,70,0,7); c.fill();
  c.fillStyle='#a9c46c'; c.beginPath(); c.moveTo(0,600); c.quadraticCurveTo(300,520,600,590); c.quadraticCurveTo(850,640,1056,570); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  [[90,'#e8590c'],[230,'#f08c00'],[380,'#d9480f']].forEach(([x,col])=>{ c.fillStyle='#6f4518'; c.fillRect(x-7,600,14,70); c.fillStyle=col; c.beginPath(); c.arc(x,590,44,0,7); c.arc(x-26,612,30,0,7); c.arc(x+26,612,30,0,7); c.fill(); }); }
/* Le carnet d'observation : (x, y) = le coin haut gauche ; w, h */
function carnetNa08E(c,x,y,w,h){ c.fillStyle='rgba(0,0,0,.18)'; c.beginPath(); c.roundRect(x+8,y+10,w,h,14); c.fill();
  c.fillStyle='#fffdf3'; c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.roundRect(x,y,w,h,14); c.fill(); c.stroke();
  c.strokeStyle='#a5d8ff'; c.lineWidth=2; for(let yy=y+70;yy<y+h-10;yy+=60){ c.beginPath(); c.moveTo(x+20,yy); c.lineTo(x+w-20,yy); c.stroke(); }
  c.fillStyle='#868e96'; for(let k=0;k<7;k++){ c.beginPath(); c.arc(x+30+k*(w-60)/6,y,9,0,7); c.fill(); } }
/* Les jumelles : (x, y) = le centre ; s = l'échelle */
function jumellesNa08E(c,x,y,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.strokeStyle='#8a5a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(-40,-30); c.quadraticCurveTo(0,-90,40,-30); c.stroke();
  for(const sx of [-1,1]){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(sx*30-22,-34,44,72,12); c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(sx*30,30,16,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=4; c.stroke(); }
  c.fillStyle='#495057'; c.fillRect(-10,-14,20,26); c.restore(); }

FILMS['addition']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':11.58,'01-question':15.975,'01b-reponse':12.105,'02-commentaire':6.58,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tCigognes0=m0('cigognes'), tSud0=m0('sud'), tSamedi0=m0('Samedi'), t2475=m0('deux'), tDimanche0=m0('dimanche'), t1386=m0('mille',2);
  const mq=(w,n=1)=>mot('01-question',w,n), tCombienQ=mq('Combien'), tToutQ=mq('tout');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tA=mr('A'), tOnze=mr('Onze'), tRet1=mr('retiens'), tSeize=mr('Seize'), tRet2=mr('retiens',2), tHuit=mr('Huit'), tTrois=mr('Trois'), t3861=mr('Trois',2), tCigR=mr('cigognes');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tMille1C=mc('mille'), tPlusC=mc('plus'), tMille2C=mc('mille',2), tReponds=mc('Réponds');
  const finTitre=tCigognes0-.3;
  const n=s=>s.replace(' ',NBSP);

  /* le vol de cigognes, de gauche à droite (k0 décale le dessin) */
  const vol=(c,T,x0,y0,nb,s)=>{ for(let k=0;k<nb;k++){ const dx=((T*40+k*150)%1300)-120, dy=Math.abs(k-nb/2)*34; cigogneNa08E(c,x0+dx,y0+dy,s,Math.sin(T*5+k*1.3),1); } };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 1 500 + 1 500 = ? */
      for(let k=0;k<3;k++) cigogneNa08E(c,230+k*290,560-(k%2)*60,1.15,Math.sin(T*5+k),1);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,300,[n('1 500'),'+',n('1 500'),'= ?'],[tMille1C,tPlusC,tMille2C,tMille2C+.6],96,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    if(T>=q){ /* l'addition posée ; la réponse colonne par colonne */
      const enR=T>=r;
      cigogneNa08E(c,165,140,1.15,Math.sin(T*5),1); cigogneNa08E(c,150,300,.95,Math.sin(T*5+1.5),1);
      ecrire(c,'samedi',170,420,42,CRAIE.blanc); ecrire(c,n('2 475'),170,475,56,CRAIE.jaune);
      ecrire(c,'dimanche',170,560,42,CRAIE.blanc); ecrire(c,n('1 386'),170,615,56,CRAIE.jaune);
      const lu={u:enR&&T>=tOnze&&T<tSeize?1:0,d:enR&&T>=tSeize&&T<tHuit?1:0,c:enR&&T>=tHuit&&T<tTrois?1:0,m:enR&&T>=tTrois&&T<t3861?1:0};
      poseeNA(c,T,800,200,2475,1386,{taille:108,res:enR?3861:null,tRes:[tOnze,tSeize,tHuit,tTrois],retenues:enR?[{col:'d',t:tRet1},{col:'c',t:tRet2}]:[],lueurs:lu,z:zoom(T,q,.4)});
      if(!enR&&T>=tCombienQ) ecrire(c,'?',640,470,110*(.92+.08*Math.sin(T*4))*zoom(T,tCombienQ,.5),CRAIE.jaune);
      if(enR){ const y=640, F=[[tOnze,tSeize,['5','+','6','=','11']],[tSeize,tHuit,['7','+','8','+','1','=','16']],[tHuit,tTrois,['4','+','3','+','1','=','8']],[tTrois,t3861,['2','+','1','=','3']]];
        if(T>=tOnze&&T<t3861) bandeauE(c,640,y,560,96,1);
        for(const [a,b,toks] of F) if(T>=a&&T<b){ const cols=toks.map((s,k)=>k===toks.length-1?CRAIE.ok:(s==='1'&&toks.length===7&&k===4?CRAIE.ret:CRAIE.blanc)); formuleE(c,T,640,y,toks,toks.map(()=>a),58,cols); }
        if(T>=t3861){ etiquetteME(c,`${n('3 861')} cigognes${NBSP}!`,640,650,52,{z:zoom(T,t3861,.45),coul:'#2b8a3e',lueur:1}); } }
      tab.maj(); return; }

    /* l'accroche : le ciel d'automne, les cigognes partent vers le sud ; mon carnet */
    cielAutomneNa08E(c); vol(c,T,0,120,4,1.05);
    if(T>=tSud0&&T<tSamedi0) etiquetteME(c,`vers le sud${NBSP}→`,330,330,52,{z:zoom(T,tSud0,.45),coul:'#1c7ed6'});
    if(T>=tSamedi0-.4){ const z=Math.min(1,zoom(T,tSamedi0-.4,.45)); c.save(); c.translate(780,520); c.scale(z,z); c.translate(-780,-520);
      carnetNa08E(c,510,350,520,330); jumellesNa08E(c,560,330,.8);
      ecrire(c,`samedi${NBSP}:`,540,445,42,'#1864ab','left'); if(T>=t2475) ecrire(c,n('2 475'),1005,445,58*zoom(T,t2475,.4),'#c92a2a','right');
      if(T>=tDimanche0){ ecrire(c,`dimanche${NBSP}:`,540,565,42,'#1864ab','left'); }
      if(T>=t1386) ecrire(c,n('1 386'),1005,565,58*zoom(T,t1386,.4),'#c92a2a','right');
      c.restore(); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de cigognes'),qd(`en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`${n('3 861')} cigognes${NBSP}!`,[t3861,tCigR])];

  poserMiniature(outils,q-.3,'Combien<br>en tout&nbsp;?',ardoiseMini([[`  2${NBSP}475`,'#f8f9fa'],[`+ 1${NBSP}386`,'#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Les cigognes',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[n('3 861'),tq('A'),tq('trois')],[n('3 751'),tq('B'),tq('trois',2)],[n('3 851'),tq('C'),tq('trois',3)]],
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
      else if(T<com){ T>=t3861?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
