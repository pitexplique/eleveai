/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — SHORT 11 : « Le train numéroté » (micro ce1_ordinal_rang_file), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-file-short.json.
   Mon petit train en bois : la locomotive devant (à gauche), puis quatre wagons numérotés 5, 7, 8, 2 (chaque numéro paraît quand il est dit).
   Bonne réponse C (sept) : depuis la locomotive, « 1ᵉʳ » sous le 5, « 2ᵉ » sous le 7 qui s'éclaire (rangDO) ; le numéro 2, c'est le dernier wagon.
   Une flèche « départ » montre toujours d'où l'on compte. Commentaire : « 3ᵉ wagon ? » (réponse non montrée : le 8). Ceinture blanche.
   ============================================================ */

const NUMS_DO11=[5,7,8,2], COULS_DO11=['#4dabf7','#69db7c','#ffa94d','#da77f2'], XW_DO11=[372,556,740,924], WW_DO11=170, YR_DO11=570;
/* Une flèche horizontale épaisse de x1 vers x2 (u = son avancée), son mot au départ */
function flecheDo11E(c,x1,x2,y,mot,{coul='#e67700',z=1,u=1}={}){ if(z<=0||u<=0) return; const d=Math.sign(x2-x1), xe=x1+(x2-x1)*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe-d*20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xe+d*14,y); c.lineTo(xe-d*30,y-30); c.lineTo(xe-d*30,y+30); c.closePath(); c.fill();
  if(mot) etiquetteME(c,mot,x1+d*100,y-72,46,{z,coul,fond:'#fff4e6',bord:coul}); }
/* Le numéro d'un wagon sur une plaque blanche : (x, y) = le centre ; z = l'apparition ; lueur = halo doré */
function plaqueDo11E(c,n,x,y,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.15,z), r=46*k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,lueur)})`; c.beginPath(); c.arc(x,y,r+20,0,7); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke();
  ecrire(c,String(n),x,y+3,Math.round(62*k),'#212529'); }

FILMS['file']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.625,'01-question':12.185,'01b-reponse':11.07,'02-commentaire':7.33,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tTrain0=m0('train'), tNums0=[m0('cinq'),m0('sept'),m0('huit'),m0('deux')];
  const mq=(w,n=1)=>mot('01-question',w,n), tDeuxQ=mq('deuxième'), tWagonQ=mq('wagon');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tC=mr('C'), tLocoR=mr('locomotive'), tPremR=mr('premier'), tCinqR=mr('cinq'), tDeuxR=mr('deuxième'), tSeptR=mr('sept'), tDeuxNR=mr('deux'), tDernR=mr('dernier');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tTroisC=mc('troisième'), tDis=mc('Dis-le');
  const finTitre=tTrain0-.5;
  const ORANGE='#e67700', ROSE='#c2255c';

  function decor(c){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#e7f5ff'); g.addColorStop(1,'#fff9db'); c.fillStyle=g; c.fillRect(0,0,1056,720);
    c.fillStyle='#d9a066'; c.fillRect(0,YR_DO11+18,1056,720-YR_DO11-18); c.fillStyle='rgba(0,0,0,.08)'; for(let x=0;x<1056;x+=132) c.fillRect(x,YR_DO11+18,4,720-YR_DO11-18);
    railsE(c,YR_DO11+14,0,1056); }
  /* le train ; lw(i) = la lueur du wagon i ; zn(i) = l'apparition de son numéro ; ln(i) = la lueur de son numéro */
  function train(c,T,{lw=()=>0,zn=()=>1,ln=()=>0}={}){ locoE(c,20,YR_DO11,250,T);
    c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.moveTo(270,YR_DO11-40); c.lineTo(XW_DO11[0]-WW_DO11/2,YR_DO11-40); c.stroke();
    NUMS_DO11.forEach((n,i)=>{ const x=XW_DO11[i];
      if(i>0){ c.beginPath(); c.moveTo(XW_DO11[i-1]+WW_DO11/2,YR_DO11-40); c.lineTo(x-WW_DO11/2,YR_DO11-40); c.stroke(); }
      wagonE(c,x-WW_DO11/2,YR_DO11,WW_DO11,COULS_DO11[i],lw(i),190);
      plaqueDo11E(c,n,x,YR_DO11-108,{z:zn(i),lueur:ln(i)}); }); }

  function dessiner(T){ const c=tab.c; tab.effacer(); decor(c);
    if(T>=com){ /* à toi : le troisième wagon */
      train(c,T);
      flecheDo11E(c,26,300,250,'départ');
      if(T>=tToiC) ecrire(c,`À toi${NBSP}!`,640,80,66,ROSE);
      if(T>=tTroisC){ rangDO(c,3,640,200,64,{suite:'wagon',carton:true,z:zoom(T,tTroisC,.45)}); rondNombreE(c,'?',870,200,44,{z:zoom(T,tTroisC+.4,.5),coul:ORANGE}); }
      tab.maj(); return; }

    if(T>=r){ /* la réponse : depuis la locomotive, 1ᵉʳ sur le 5, 2ᵉ sur le 7 */
      train(c,T,{lw:i=>i===0&&T>=tPremR?.7:i===1&&T>=tDeuxR?1:0,ln:i=>i===1&&T>=tSeptR?1:i===3&&T>=tDeuxNR?1:0});
      flecheDo11E(c,26,300,250,'départ',{z:T>=tLocoR?1.15-.15*Math.min(1,(T-tLocoR)/.5):1});
      if(T>=tPremR) rangDO(c,1,XW_DO11[0],672,62,{carton:true,z:zoom(T,tPremR,.45)});
      if(T>=tDeuxR) rangDO(c,2,XW_DO11[1],672,62,{carton:true,z:zoom(T,tDeuxR,.45),lueur:T>=tSeptR?1:0});
      if(T>=tDernR) etiquetteME(c,'le dernier',XW_DO11[3],250,48,{z:zoom(T,tDernR,.45),coul:ROSE});
      tab.maj(); return; }

    /* l'accroche et la question : le train, ses numéros dits un à un */
    train(c,T,{zn:i=>T>=tNums0[i]?zoom(T,tNums0[i],.45):0});
    if(T>=q){ flecheDo11E(c,26,300,250,'départ',{z:zoom(T,q+.3,.45),u:entreE(T,q+.3,q+.9)});
      if(T>=tDeuxQ){ rangDO(c,2,640,90,64,{suite:'wagon',carton:true,z:zoom(T,tDeuxQ,.45)}); rondNombreE(c,'?',870,90,44,{z:zoom(T,tWagonQ,.5),coul:ORANGE}); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel numéro porte'),qd(`le deuxième wagon${NBSP}?`)];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd('Réponse C !');
  const chiffre=(p,t)=>phraseE(t,p[3]); /* mêmes instants, le nombre écrit en chiffres */
  const rep=[rd(`Depuis la locomotive${NBSP}:`),chiffre(rd('le premier porte le cinq,'),'le premier porte le 5,'),chiffre(rd('le deuxième porte le sept.'),'le deuxième porte le 7.'),chiffre(rd('Le numéro deux,'),'Le numéro 2,'),rd(`c'est le dernier wagon${NBSP}!`)];

  const mw=(x,n,co)=>`<rect x="${x}" y="130" width="62" height="70" rx="6" fill="${co}" stroke="#495057" stroke-width="2"/><circle cx="${x+31}" cy="160" r="20" fill="#fff" stroke="#495057" stroke-width="2"/><text x="${x+31}" y="170" font-family="Segoe UI" font-weight="800" font-size="28" fill="#212529" text-anchor="middle">${n}</text>`;
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#e7f5ff" stroke="#8a5a2b" stroke-width="10"/>`+
    `<rect x="14" y="150" width="56" height="50" rx="6" fill="#e03131"/><rect x="42" y="118" width="28" height="34" fill="#1c7ed6"/>`+mw(76,5,'#4dabf7')+mw(144,7,'#69db7c')+mw(212,8,'#ffa94d')+
    `<rect x="10" y="206" width="310" height="6" fill="#868e96"/><text x="175" y="90" font-family="Segoe UI" font-weight="800" font-size="60" fill="#e67700" text-anchor="middle">?</text></svg>`;
  poserMiniature(outils,q-.3,'Le 2<sup>e</sup> wagon<br>porte quel numéro&nbsp;?',miniC);
  return { clips,FIN,titre:'Le train numéroté',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['2',tq('A'),tq('deux')],['5',tq('B'),tq('cinq')],['7',tq('C'),tq('sept')]],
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
      else if(T<com){ T>=tSeptR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
