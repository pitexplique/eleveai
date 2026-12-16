/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 12 : « Les canards de la mare » (notion « La comptine des nombres »,
   micro gs_comptine_deux), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-deux-short.json.
   Cinq paires de canards : combien en tout ? A 10, B 5, C 9 → A. Parents : les chaussettes du linge.
   GRANDS DESSINS (16/12 au soir) : canards et bulles agrandis.
   Ceinture jaune. Compte à rebours 10 s. Rien à lire sauf les chiffres.
   ============================================================ */
FILMS['deux']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':4.845,'01-question':15.67,'01b-reponse':13.725,'02-commentaire':8.705,'03-abonne':6.1};
  const K=kitCT(outils,DUR,{'00-accroche':1.6,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6},false);
  const {clips,FIN,tab,m,question}=K, [acc,q,r,com,f]=K.t;
  const m0=m('00-accroche'), tMare=m0('mare');
  const mq=m('01-question'), tPaires=mq('paires'), tComb=mq('Combien'), tCompte=mq('Compte');
  const mr=m('01b-reponse'), D=['deux','quatre','six','huit','dix'].map(w=>mr(w)), tDixF=mr('dix',2), tCinq=mr('cinq'), tNeuf=mr('neuf');
  const mc=m('02-commentaire'), tChau=mc('chaussettes'), tEcrivez=mc('Écrivez');
  const finTitre=tMare-.35;

  /* ---------- dessins locaux (suffixe DS) ---------- */
  function mareDS(c,T){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,1120); if(window.MINI){ c.fillStyle='#ffd43b'; c.beginPath(); c.arc(960,60,42,0,7); c.fill(); } c.fillStyle='#69db7c'; c.fillRect(-200,90,1456,70); c.fillStyle='#74c0fc'; c.fillRect(-200,150,1456,900);
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<16;k++){ const x=(k*211+T*18)%1100, y=190+(k*83)%510; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+22,y-8,x+44,y); c.stroke(); } }
  function canardDS(c,x,y,s,T,{lueur=0,alpha=1,tete='#2b8a3e'}={}){ c.save(); c.globalAlpha=alpha; c.translate(x,y+4*Math.sin(T*2.6+x*.02)); c.scale(s,s); haloCT(c,0,-22,66,54,lueur);
    c.fillStyle='#e9ddc9'; c.strokeStyle='#6b4f34'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-58,-34); c.quadraticCurveTo(-40,-20,-20,-32); c.quadraticCurveTo(6,-44,24,-30); c.quadraticCurveTo(52,-8,20,8); c.lineTo(-24,8); c.quadraticCurveTo(-52,0,-58,-34); c.fill(); c.stroke();
    c.fillStyle='#b08968'; c.beginPath(); c.ellipse(-10,-14,24,13,.1,0,7); c.fill(); c.stroke(); c.fillStyle=tete; c.beginPath(); c.roundRect(14,-62,18,42,8); c.fill(); c.beginPath(); c.arc(26,-64,20,0,7); c.fill(); c.stroke(); c.fillStyle='#ffa94d'; c.beginPath(); c.ellipse(52,-60,16,7,.1,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(31,-69,6,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(32,-69,3.2,0,7); c.fill();
    c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=4; c.beginPath(); c.ellipse(0,10,62,9,0,.1,Math.PI-.1); c.stroke(); c.restore(); }
  /* cinq paires : trois en haut, deux en bas ; dans une paire, la cane a la tête brune */
  const PA=[[180,335],[528,335],[876,335],[354,655],[702,655]];
  const paireDS=(c,T,k,{lueur=0,seul=1,dx=0}={})=>{ const [x,y]=PA[k]; canardDS(c,x-86+dx,y,1.2,T,{lueur}); canardDS(c,x+82+dx,y+8,1.2,T,{lueur,alpha:seul,tete:'#8a5a2b'}); };

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ tableCT(c,640); panierLingeE(c,260,690,380); c.strokeStyle='#868e96'; c.lineWidth=6; c.beginPath(); c.moveTo(-20,108); c.lineTo(1076,108); c.stroke(); const CS=['#ff8787','#74c0fc','#8ce99a']; CS.forEach((k,i)=>{ if(T>=tChau+i*.25) for(const j of [0,1]) { c.save(); c.translate(95+i*352+j*150,214); c.scale(1.9,1.9); chaussetteE(c,0,0,1,k,{z:Math.min(1,zoom(T,tChau+i*.25,.4))}); c.restore(); } }); if(T>=tEcrivez) demandeCT(c,740,540,120,zoom(T,tEcrivez,.4)); tab.maj(); return; }
    mareDS(c,T);
    if(T<q){ for(let k=0;k<5;k++) paireDS(c,T,k,{dx:12*Math.sin((T-tMare)*1.3)}); tab.maj(); return; }
    if(T<r){ for(let k=0;k<5;k++) paireDS(c,T,k,{lueur:T>=tPaires&&T<tComb?.5:0}); if(T>=tComb) demandeCT(c,528,460,72,zoom(T,tComb,.4)); tab.maj(); return; }
    for(let k=0;k<5;k++){ const [x,y]=PA[k]; paireDS(c,T,k,{lueur:T>=D[k]&&T<tCinq?.7:0,seul:k===4&&T>=tNeuf?Math.max(.12,1-.88*entreE(T,tNeuf,tNeuf+.5)):1});
      if(T>=D[k]&&T<tCinq) bulleNbGS(c,x,y-190,2*(k+1),{r:68,z:Math.min(1.08,zoom(T,D[k],.4)),lueur:k===4&&T>=tDixF?1:0});
      const u=entreE(T,tCinq+k*.25,tCinq+.3+k*.25); if(u>0&&T<tNeuf){ c.strokeStyle='#c2255c'; c.lineWidth=9; c.beginPath(); c.ellipse(x,y-32,168,86,0,-Math.PI/2,-Math.PI/2+6.29*u); c.stroke(); } }
    tab.maj(); }

  const laQuestion=question({qc:'01-question',rc:'01b-reponse',bonne:0,finR:com,phrase:phraseCT(`🦆 …${NBSP}?`,[tComb,tComb+.6]),pause:phraseCT('📣',[tCompte]),
    choix:[[mainsSvgGS(10),mq('dix')],[mainsSvgGS(5),mq('cinq',2)],[mainsSvgGS(9),mq('neuf')]],reponse:phraseCT('10 🦆',[tDixF,tDixF])});
  const cn=(x,y,t)=>`<g transform="translate(${x} ${y})"><path d="M-50 -30 Q-34 -16 -16 -28 Q6 -38 22 -26 Q46 -6 18 8 H-20 Q-44 0 -50 -30" fill="#e9ddc9" stroke="#6b4f34" stroke-width="3"/><circle cx="24" cy="-48" r="18" fill="${t}" stroke="#6b4f34" stroke-width="3"/><ellipse cx="47" cy="-45" rx="14" ry="6" fill="#ffa94d" stroke="#6b4f34" stroke-width="3"/><circle cx="29" cy="-52" r="4" fill="#fff"/></g>`;
  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#74c0fc"/>${cn(80,120,'#2b8a3e')}${cn(220,120,'#8a5a2b')}${cn(80,240,'#2b8a3e')}${cn(220,240,'#8a5a2b')}</svg>`;
  poserMiniature(outils,q-.3,`De deux en deux${NBSP}!`,miniD);
  return { clips,FIN,titre:'Les canards de la mare',ceinture:1,finTitre,groupes:[],finClip:'03-abonne',cuts:[finTitre,q,r,com,f],question:laQuestion,
    jouer:jouerShortCT(tab,dessiner,{acc,finTitre,q,r,com,f,tFier:tDixF,tEcrivez}) };
};
