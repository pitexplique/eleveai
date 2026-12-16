/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 13 : « Les œufs de la poule » (notion « La comptine des nombres »,
   micro gs_quantite_un_de_plus), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-un-de-plus-short.json.
   Hier six œufs, ce matin un de plus : combien ? A 5, B 8, C 7 → C. Parents : cinq pâtes, et encore une.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['un-de-plus']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.905,'01-question':19.705,'01b-reponse':10.735,'02-commentaire':11.57,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.2,'01-question':10.4,'01b-reponse':2.2,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tPoul=m0('poulailler'), tPondu0=m0('pondu');
  const mq=m('01-question'), t6q=mq('six'), tPondu=mq('pondu'), tComb=mq('Combien');
  const mr=m('01b-reponse'), t6=mr('six'), tEnc=mr('encore'), t7=mr('sept'), tApres=mr("d'après");
  const mc=m('02-commentaire'), tPates=mc('cinq'), tAjoute=mc('ajoutez-en'), tComC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tPoul-.5;

  /* ---------- dessins locaux (suffixe US) ---------- */
  function poulaillerUS(c){ c.fillStyle='#c68642'; c.fillRect(-200,-200,1456,1120); c.strokeStyle='rgba(92,51,23,.45)'; c.lineWidth=5; for(let y=70;y<520;y+=74){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); }
    c.fillStyle='#ffe8cc'; c.fillRect(790,50,190,150); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(885,200,44,Math.PI,0); c.fill(); c.strokeStyle='#5c3317'; c.lineWidth=8; c.beginPath(); c.moveTo(885,50); c.lineTo(885,200); c.stroke(); c.lineWidth=12; c.beginPath(); c.roundRect(790,50,190,150,8); c.stroke();
    c.fillStyle='#f0c987'; c.fillRect(-200,540,1456,600); c.strokeStyle='#d9a441'; c.lineWidth=4; for(let k=0;k<40;k++){ const x=(k*131)%1060,y=560+(k*53)%160; c.beginPath(); c.moveTo(x,y); c.lineTo(x+34,y-8+(k%3)*7); c.stroke(); } }
  /* le grand nid vu de dessus : sept gros œufs sur deux rangs ; le septième est l'œuf tout neuf */
  const OEU=[[205,392],[350,392],[495,392],[132,566],[277,566],[422,566],[567,566]];
  function nidUS(c,T,n,{tNeuf=null,lueur=0}={}){ c.fillStyle='#c08550'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.ellipse(350,480,346,226,0,0,7); c.fill(); c.stroke();
    c.strokeStyle='#ffd8a8'; c.lineWidth=5; for(let k=0;k<44;k++){ const a=k/44*Math.PI*2, b=a+.16; c.beginPath(); c.moveTo(350+332*Math.cos(a),480+213*Math.sin(a)); c.lineTo(350+(k%2?306:318)*Math.cos(b),480+(k%2?190:200)*Math.sin(b)); c.stroke(); }
    c.fillStyle='#a9713a'; c.beginPath(); c.ellipse(350,480,300,184,0,0,7); c.fill();
    for(let i=0;i<n;i++){ const neuf=i===6; oeufE(c,OEU[i][0],OEU[i][1],156,{z:neuf&&tNeuf?zoom(T,tNeuf,.4):1,lueur:neuf?lueur:0}); } }
  function pateUS(c,x,y,s,{lueur=0}={}){ c.save(); c.translate(x,y); c.scale(s,s); haloCT(c,0,0,66,50,lueur); c.fillStyle='#ffe066'; c.strokeStyle='#c98a2b'; c.lineWidth=4; c.beginPath(); c.moveTo(-50,-32); c.lineTo(0,-10); c.lineTo(50,-32); c.lineTo(42,0); c.lineTo(50,32); c.lineTo(0,10); c.lineTo(-50,32); c.lineTo(-42,0); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-9,-8); c.lineTo(-9,8); c.moveTo(9,-8); c.lineTo(9,8); c.stroke(); c.restore(); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,330); for(let i=0;i<5;i++) if(T>=tPates+i*.12) pateUS(c,98+i*172,530,1.5*Math.min(1.05,zoom(T,tPates+i*.12,.4)));
      if(T>=tAjoute-.3){ const u=douxE(entreE(T,tAjoute-.3,tAjoute+.7)), y=530-190*(1-u); pateUS(c,958,y,1.5,{lueur:u>=1?.8:0}); if(T<tAjoute+1.2) mainToucheGS(c,962,y-30,1.2,{manche:'#1c7ed6'}); }
      if(T>=tComC) demandeCT(c,500,170,90,zoom(T,tComC,.4)); tab.maj(); return; }
    poulaillerUS(c);
    if(T<q){ /* la poule assise sur son nid, puis un œuf de plus */ pouleE(c,470,610,1.9,{assise:1,T}); nidE(c,470,690,560); if(T>=tPondu0) oeufE(c,900,640,120,{z:zoom(T,tPondu0,.4),lueur:1}); tab.maj(); return; }
    const enR=T>=r, b=enR&&T>=t7;
    /* la poule est levée à côté du nid ; elle se rassoit, fière, à la fin */
    pouleE(c,900,690,1.3,{assise:enR&&T>=tApres?1:0,T,dir:-1});
    nidUS(c,T,enR||T>=tPondu?7:6,{tNeuf:enR?null:tPondu,lueur:enR?(T>=tEnc?1:0):(T<tComb+1?1:0)});
    if(enR||T>=t6q) bulleNbGS(c,230,124,b?7:6,{r:104,z:b?Math.min(1.1,zoom(T,t7,.4)):enR?1:Math.min(1.1,zoom(T,t6q,.4)),lueur:b?1:0}); if(!enR&&T>=tComb) demandeCT(c,480,124,90,Math.min(1.1,zoom(T,tComb,.4)));
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:2,finR:com,phrase:phraseCT(`🥚 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('✋',[mq('Montre-le')]),
    choix:[[mainsSvgGS(5),mq('cinq')],[mainsSvgGS(8),mq('huit')],[mainsSvgGS(7),mq('sept')]],reponse:phraseCT('6 → 7',[t6,t7,t7])});
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#c68642"/>${[0,1,2].map(k=>`<ellipse cx="${62+k*62}" cy="186" rx="28" ry="38" fill="#fff4e6" stroke="#d9a066" stroke-width="4"/>`).join('')}<circle cx="262" cy="110" r="58" fill="#ffd43b" opacity=".7"/><ellipse cx="262" cy="110" rx="30" ry="40" fill="#fff4e6" stroke="#d9a066" stroke-width="4"/><path d="M14 196 Q120 226 240 196 Q230 276 180 278 H70 Q24 276 14 196 Z" fill="#c08550" stroke="#8a5a2b" stroke-width="5"/></svg>`;
  poserMiniature(outils,q-.3,`Un œuf de plus${NBSP}!`,miniD);
  return { clips,FIN,titre:'Les œufs de la poule',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:t7,tEcrivez}) };
};
