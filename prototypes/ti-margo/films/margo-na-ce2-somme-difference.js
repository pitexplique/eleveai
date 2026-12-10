/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 10 : « Le match de basket » (micro ce2_add_sous_vocabulaire), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-somme-difference-short.json.
   Fin du match : nous 62, eux 48. La différence ? A 26, B 110, C 14 → C.
   Réponse : 62 − 48 posée, je casse une dizaine : 12 − 8 = 4, 5 − 4 = 1 : 14 points d'avance ; 110, c'était la somme. Commentaire : la somme de 250 et 250 ?
   Dessins propres à l'épisode (suffixe Na10). Ceinture blanche.
   ============================================================ */

/* Le tableau d'affichage : (x, y) = le centre ; nous, eux = les scores écrits ('' = pas encore) ; lueur = {nous, eux} */
function affichageNa10E(c,x,y,w,nous,eux,{z=1,lueur={}}={}){ if(z<=0) return; const k=Math.min(1.1,z), h=w*.52; c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#495057'; c.fillRect(-w*.04,-h/2-60,w*.08,60);
  c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.roundRect(-w/2,-h/2,w,h,22); c.fill(); c.stroke();
  [[-w/4,'NOUS',nous,lueur.nous||0],[w/4,'EUX',eux,lueur.eux||0]].forEach(([cx,nom,v,l])=>{
    ecrire(c,nom,cx,-h*.3,w*.075,'#ffd43b');
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.35*l})`; c.beginPath(); c.roundRect(cx-w*.2,-h*.18,w*.4,h*.6,14); c.fill(); }
    c.fillStyle='#000'; c.beginPath(); c.roundRect(cx-w*.18,-h*.15,w*.36,h*.54,10); c.fill();
    if(v!=='') ecrire(c,String(v),cx,h*.13,w*.2,'#ff6b6b'); });
  c.restore(); }
/* Un ballon de basket : (x, y), r */
function ballonNa10E(c,x,y,r){ c.fillStyle='#fd7e14'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=Math.max(3,r*.07);
  c.beginPath(); c.arc(x,y,r,0,7); c.moveTo(x-r,y); c.lineTo(x+r,y); c.moveTo(x,y-r); c.lineTo(x,y+r); c.stroke();
  c.beginPath(); c.arc(x-r*1.3,y,r*.95,-.75,.75); c.stroke(); c.beginPath(); c.arc(x+r*1.3,y,r*.95,Math.PI-.75,Math.PI+.75); c.stroke(); }
/* Le gymnase : mur, parquet, panier */
function gymnaseNa10E(c,T=0){ c.fillStyle='#e9ecef'; c.fillRect(0,0,1056,480); c.fillStyle='#ced4da'; for(let k=0;k<10;k++) c.fillRect(k*110,0,6,480);
  c.fillStyle='#e8a868'; c.fillRect(0,480,1056,240); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let k=0;k<26;k++){ c.beginPath(); c.moveTo(k*50,480); c.lineTo(k*50-80,720); c.stroke(); }
  c.strokeStyle='#fff'; c.lineWidth=6; c.beginPath(); c.ellipse(528,600,300,70,0,0,7); c.stroke();
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=5; c.beginPath(); c.roundRect(820,80,180,120,8); c.fill(); c.stroke(); c.strokeStyle='#e8590c'; c.strokeRect(870,125,80,56);
  c.lineWidth=7; c.beginPath(); c.ellipse(910,204,46,11,0,0,7); c.stroke(); c.strokeStyle='rgba(255,255,255,.95)'; c.lineWidth=3;
  for(let k=0;k<6;k++){ c.beginPath(); c.moveTo(866+k*17,206); c.lineTo(878+k*11,262); c.stroke(); } }

/* Un trait rouge qui barre un nombre sans le cacher : (x, y) le centre, w la largeur, u (0 → 1) */
function barreNa10E(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(x-w*.75,y+w*.12); c.lineTo(x-w*.75+w*1.5*Math.min(1,u),y+w*.12-w*.24*Math.min(1,u)); c.stroke(); }

FILMS['somme-difference']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.525,'01-question':13.635,'01b-reponse':10.24,'02-commentaire':7.015,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tFin0=m0('Fin'), tBasket0=m0('basket'), tNous0=m0('Nous'), t62=m0('soixante-deux'), tEux0=m0('eux'), t48=m0('quarante-huit');
  const mq=(w,k=1)=>mot('01-question',w,k), tDiffQ=mq('différence'), tNosQ=mq('nos'), tLeursQ=mq('leurs');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tDiffR=mr('différence'), t62R=mr('soixante-deux'), tMoinsR=mr('moins'), t48R=mr('quarante-huit'), t14=mr('quatorze'), tAvance=mr("d'avance"), tCent=mr('Cent'), tSommeR=mr('somme');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tSommeC=mc('somme'), t250a=mc('deux'), tEtC=mc('et'), t250b=mc('deux',2), tReponds=mc('Réponds');
  const finTitre=tFin0-.3;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : la somme de 250 et 250 ? */
      ballonNa10E(c,150,560,70); ballonNa10E(c,906,560,70);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      if(T>=tSommeC) ecrire(c,'la somme',528,240,84*zoom(T,tSommeC,.4),'#ffa94d');
      formuleE(c,T,528,400,['de 250','et','250','?'],[t250a,tEtC,t250b,t250b+.5],84,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    gymnaseNa10E(c,T);
    if(T<q){ /* l'accroche : fin du match, le tableau d'affichage */
      affichageNa10E(c,460,300,600,T>=t62?62:'',T>=t48?48:'',{z:zoom(T,tFin0,.4),lueur:{nous:T>=tNous0&&T<tEux0?1:0,eux:T>=tEux0?1:0}});
      ballonNa10E(c,910,600,60+4*Math.sin(T*6));
      if(T>=tBasket0) etiquetteME(c,'fin du match',460,620,52,{z:zoom(T,tBasket0,.45),coul:'#1c7ed6'});
      tab.maj(); return; }

    const enR=T>=r;
    if(!enR){ affichageNa10E(c,460,300,600,62,48,{lueur:{nous:T>=tNosQ?1:0,eux:T>=tLeursQ?1:0}});
      if(T>=tDiffQ) etiquetteME(c,`la différence${NBSP}?`,460,620,54,{z:zoom(T,tDiffQ,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    /* la réponse : 62 − 48 posée ; je casse une dizaine */
    c.fillStyle='rgba(31,59,44,.95)'; c.beginPath(); c.roundRect(20,20,1016,680,26); c.fill();
    affichageNa10E(c,200,150,300,62,48,{});
    if(T>=tDiffR) etiquetteME(c,'la différence',200,330,40,{z:zoom(T,tDiffR,.45),coul:'#c2255c'});
    if(T>=t62R) poseeNA(c,T,720,230,62,T>=t48R?48:'',{taille:120,signe:T>=tMoinsR?'−':'',res:14,tRes:[t14,t14+.25],z:zoom(T,t62R,.4),
      casses:[{col:'d',t:t48R+.2,nouveau:'5'},{col:'u',t:t48R+.5,nouveau:'12'}],lueurs:{u:T>=t48R+.5&&T<t14+.1?1:0}});
    if(T>=t48R+.5&&T<tCent){ ecrire(c,'12 − 8 = 4',200,470,48*zoom(T,t48R+.5,.4),CRAIE.blanc); if(T>=t48R+.9) ecrire(c,'5 − 4 = 1',200,545,48*zoom(T,t48R+.9,.4),CRAIE.blanc); }
    if(T>=tAvance&&T<tCent) etiquetteME(c,`14 points d'avance`,620,640,46,{z:zoom(T,tAvance,.45),coul:'#2b8a3e',lueur:1});
    if(T>=tCent){ ecrire(c,'110',200,500,64,CRAIE.faux); barreNa10E(c,200,500,120,entreE(T,tCent,tCent+.6));
      if(T>=tSommeR) etiquetteME(c,'110 : la somme'.replace(' :',NBSP+':'),620,640,46,{z:zoom(T,tSommeR,.45),coul:'#e67700'}); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Quelle est la différence'),qd('entre nos points'),qd(`et les leurs${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`14 points d'avance`,[t14,tAvance,tAvance])];

  poserMiniature(outils,q-.3,'La<br>différence&nbsp;?',ardoiseMini([['NOUS : 62','#ffd43b'],['EUX : 48','#ffd43b'],['?']]));
  return { clips,FIN,titre:'Le match de basket',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['26',tq('A'),tq('vingt-six')],['110',tq('B'),tq('cent')],['14',tq('C'),tq('quatorze')]],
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
      else if(T<com){ T>=tAvance&&T<tCent?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
