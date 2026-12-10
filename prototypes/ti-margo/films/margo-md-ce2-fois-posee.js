/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 19 : « Les marches du phare » (micro ce2_multiplication_posee), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-posee-short.json.
   Je monte les 128 marches du phare, trois fois. Combien de marches ? A 364, B 384, C 131 → B.
   Réponse : 128 × 3 posée ; 3 × 8 = 24 (j'écris 4, petit 2 orange) ; 3 × 2 = 6, 6 + 2 = 8 ; 3 × 1 = 3 ; 384 marches. Commentaire : 42 × 2 posée = ?
   Dessins propres à l'épisode (suffixe Md19). Ceinture blanche.
   ============================================================ */

/* La multiplication POSÉE : (x, y) = le milieu de la colonne des unités, sur la ligne du nombre du haut ; taille la hauteur des chiffres.
   haut, bas : textes des deux nombres ; nCol : nombre de colonnes (c d u = 3) ;
   lignes : [{s, ts, coul, orange}] : les lignes sous le trait, s le texte (aligné à droite), ts l'instant de chaque chiffre EN PARTANT DES UNITÉS,
     orange : indices (depuis les unités) écrits en orange (le zéro de la 2e ligne) ;
   plus : instant du « + » devant la 2e ligne (2 lignes) ; somme : {s, ts} sous un 2e trait ;
   retenues : [{col, v, t}] petit chiffre orange au-dessus de la colonne col ('d', 'c', 'm') ; lueurs : {u, d, c, m} */
function poseeMulMd19E(c,T,x,y,taille,haut,bas,{nCol=3,lignes=[],plus=null,somme=null,retenues=[],lueurs={},entetes=true,z=1}={}){ if(z<=0) return;
  const col=taille*.8, R=['u','d','c','m'], X=i=>x-i*col, pasY=taille*1.12;
  c.save(); c.globalAlpha=Math.min(1,z);
  const nL=lignes.length+(somme?1:0), hTot=pasY*(2+nL)+taille*.4;
  R.slice(0,nCol).forEach((r,i)=>{ const l=lueurs[r]||0; if(l>0){ c.fillStyle=`rgba(255,212,59,${.28*l})`; c.beginPath(); c.roundRect(X(i)-col*.48,y-taille*1.45,col*.96,hTot+taille*.6,16); c.fill(); }
    if(entetes) ecrire(c,r,X(i),y-taille*1.15,taille*.45,coulRangNA(r)); });
  const chiffres=(s,yy,ts=null,coul=CRAIE.blanc,orange=[])=>{ const t=String(s).split('').reverse(); t.forEach((ch,i)=>{ if(ts&&ts[i]!=null&&T<ts[i]) return;
    ecrire(c,ch,X(i),yy,taille*(ts&&ts[i]!=null?Math.min(1.1,zoom(T,ts[i],.4)):1),orange.includes(i)?'#ff922b':coul); }); };
  chiffres(haut,y); chiffres(bas,y+pasY); ecrire(c,'×',X(nCol-1)-col*.95,y+pasY,taille*.9,CRAIE.jaune);
  for(const rt of retenues){ if(T<rt.t) continue; const i=R.indexOf(rt.col); ecrire(c,rt.v,X(i)+col*.05,y-taille*.72,taille*.48*Math.min(1.15,zoom(T,rt.t,.4)),'#ff922b'); }
  const trait=yy=>{ c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(4,taille*.06); c.lineCap='round'; c.beginPath(); c.moveTo(X(nCol-1)-col*1.4,yy); c.lineTo(X(0)+col*.5,yy); c.stroke(); };
  trait(y+pasY*1.55);
  lignes.forEach((L,k)=>{ const yy=y+pasY*(2.15+k); chiffres(L.s,yy,L.ts,L.coul||CRAIE.blanc,L.orange||[]);
    if(k===1&&plus!=null&&T>=plus) ecrire(c,'+',X(nCol-1)-col*.95,yy,taille*.9,CRAIE.jaune); });
  if(somme){ const yy=y+pasY*(2.15+lignes.length); trait(yy-pasY*.55); chiffres(somme.s,yy,somme.ts,somme.coul||CRAIE.ok); }
  c.restore(); }
/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd19E(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }
/* Le phare blanc et rouge : (x, yBas), h la hauteur ; T fait tourner le faisceau */
function phareMd19E(c,x,yBas,h,T=0,{faisceau=true}={}){ const wB=h*.3, wH=h*.19, yH=yBas-h*.82;
  const bord=yy=>{ const u=(yBas-yy)/(yBas-yH); return wB/2+(wH/2-wB/2)*u; };
  for(let k=0;k<5;k++){ const y0=yBas-k*(yBas-yH)/5, y1=yBas-(k+1)*(yBas-yH)/5; c.fillStyle=k%2?'#e03131':'#f8f9fa';
    c.beginPath(); c.moveTo(x-bord(y0),y0); c.lineTo(x+bord(y0),y0); c.lineTo(x+bord(y1),y1); c.lineTo(x-bord(y1),y1); c.closePath(); c.fill(); }
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(x-wB/2,yBas); c.lineTo(x-wH/2,yH); c.moveTo(x+wB/2,yBas); c.lineTo(x+wH/2,yH); c.stroke();
  c.fillStyle='#343a40'; c.fillRect(x-wH*.75,yH-h*.03,wH*1.5,h*.04);
  c.fillStyle='#ffe066'; c.fillRect(x-wH*.42,yH-h*.13,wH*.84,h*.1); c.strokeStyle='#343a40'; c.lineWidth=4; c.strokeRect(x-wH*.42,yH-h*.13,wH*.84,h*.1);
  c.fillStyle='#e03131'; c.beginPath(); c.moveTo(x-wH*.55,yH-h*.13); c.lineTo(x+wH*.55,yH-h*.13); c.lineTo(x,yH-h*.2); c.closePath(); c.fill();
  if(faisceau){ const a=Math.sin(T*1.2)*.5; c.fillStyle='rgba(255,236,153,.32)'; c.beginPath(); c.moveTo(x,yH-h*.08); c.lineTo(x+Math.cos(a)*h*1.2,yH-h*.08+Math.sin(a)*h*.15-h*.08); c.lineTo(x+Math.cos(a)*h*1.2,yH-h*.08+Math.sin(a)*h*.15+h*.08); c.closePath(); c.fill(); }
  c.fillStyle='#5c3a1a'; c.beginPath(); c.roundRect(x-wB*.16,yBas-h*.13,wB*.32,h*.13,[12,12,0,0]); c.fill();
  c.fillStyle='#343a40'; for(const u of [.32,.56]){ c.beginPath(); c.roundRect(x-h*.025,yBas-(yBas-yH)*u-h*.04,h*.05,h*.07,6); c.fill(); } }
/* La côte : ciel, mer, rochers ; T fait bouger les vagues */
function coteMd19E(c,T=0){ c.fillStyle='#a5d8ff'; c.fillRect(-200,-200,1456,640);
  c.fillStyle='#1c7ed6'; c.fillRect(-200,430,1456,400); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=5;
  for(let j=0;j<3;j++) for(let k=0;k<9;k++){ const x=k*130+((T*30+j*50)%130)-60, y=470+j*70; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+30,y-12,x+60,y); c.stroke(); }
  c.fillStyle='#868e96'; c.beginPath(); c.moveTo(380,720); c.quadraticCurveTo(420,560,560,540); c.quadraticCurveTo(720,520,800,560); c.quadraticCurveTo(880,620,900,720); c.closePath(); c.fill(); }

FILMS['fois-posee']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.32,'01-question':14.29,'01b-reponse':14.445,'02-commentaire':7.215,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tPour0=m0('Pour'), tMarches0=m0('marches'), tPhare0=m0('phare'), tCent0=m0('cent'), tMarches0b=m0('marches',2), tTrois0=m0('trois');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tT1=mr('Trois'), tF1=mr('fois'), tHuit=mr('huit'), t24=mr('vingt-quatre'), tRet=mr('retiens'), tDeux1=mr('deux'),
    tT2=mr('Trois',2), tF2=mr('fois',2), tDeux2=mr('deux',2), tSix=mr('six'), tPlus=mr('plus'), tDeux3=mr('deux',3), tHuit2=mr('huit',2),
    tT3=mr('Trois',3), tF3=mr('fois',3), tUn=mr('un'), tT4=mr('trois',4), tT5=mr('Trois',5), t84=mr('quatre-vingt-quatre'), tMarchesR=mr('marches');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tPose=mc('pose'), t42=mc('quarante-deux'), tFoisC=mc('fois'), tDeuxC=mc('deux'), tCombienC=mc('Combien'), tReponds=mc('Réponds');
  const finTitre=tPour0-.08;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 42 × 2 posée */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=t42) poseeMulMd19E(c,T,600,300,105,'42','2',{nCol:3,lignes:T>=tCombienC?[{s:'?',ts:[tCombienC],coul:CRAIE.jaune}]:[],z:zoom(T,t42,.4)});
      phareMd19E(c,900,640,300,T,{faisceau:false});
      tab.maj(); return; }

    if(T>=q){ /* la question et la réponse, sur le tableau OPAQUE */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      const enR=T>=r;
      poseeMulMd19E(c,T,enR?400:560,enR?250:270,enR?110:120,'128','3',{nCol:3,
        lignes:enR?[{s:'384',ts:[t24,tHuit2,tT4],coul:T>=tT5?CRAIE.ok:CRAIE.blanc}]:[],
        retenues:enR?[{col:'d',v:'2',t:tDeux1}]:[],
        lueurs:enR?{u:T>=tT1&&T<tT2?1:0,d:T>=tT2&&T<tT3?1:0,c:T>=tT3&&T<tT5?1:0}:{}});
      if(!enR){ if(T>=tCombienQ) etiquetteME(c,`combien de marches${NBSP}?`,528,640,56,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1}); }
      else {
        const X0=810, G=72;
        formuleMd19E(c,T,X0,170,['3','×','8','=','24'],[tT1,tF1,tHuit,t24,t24],G,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,'#ff922b']);
        formuleMd19E(c,T,X0,280,['3','×','2','=','6'],[tT2,tF2,tDeux2,tSix,tSix],G,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
        formuleMd19E(c,T,X0,380,['6','+','2','=','8'],[tSix+.25,tPlus,tDeux3,tHuit2,tHuit2],G,[CRAIE.blanc,CRAIE.jaune,'#ff922b',CRAIE.blanc,CRAIE.blanc]);
        formuleMd19E(c,T,X0,490,['3','×','1','=','3'],[tT3,tF3,tUn,tT4,tT4],G,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.blanc]);
        if(T>=tMarchesR) etiquetteME(c,'384 marches',528,640,64,{z:zoom(T,tMarchesR,.45),coul:'#2b8a3e',lueur:1});
      }
      tab.maj(); return; }

    /* l'accroche : le phare au bord de la mer ; 128 marches ; 3 montées */
    coteMd19E(c,T);
    phareMd19E(c,620,600,560,T);
    if(T>=tCent0) etiquetteME(c,'128 marches',260,170,66,{z:zoom(T,tCent0,.45),coul:'#1864ab',lueur:T>=tMarches0b&&T<tTrois0?1:0});
    if(T>=tTrois0) etiquetteME(c,'3 montées',260,310,66,{z:zoom(T,tTrois0,.45),coul:'#e67700',lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de marches'),qd(`en tout${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`128 × 3 = 384${NBSP}marches`,[r+.1,r+.1,r+.1,tT5,tMarchesR])];

  poserMiniature(outils,q-.3,'Combien<br>de marches&nbsp;?',ardoiseMini([['128 marches','#ffd43b'],['× 3'],['= ?']]));
  return { clips,FIN,titre:'Les marches du phare',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['364',tq('A'),tq('soixante-quatre')],['384',tq('B'),tq('quatre-vingt-quatre')],['131',tq('C'),tq('un')]],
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
      else if(T<com){ T>=tT5?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
