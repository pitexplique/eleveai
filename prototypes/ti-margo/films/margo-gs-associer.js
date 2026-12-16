/* ============================================================
   Série Ti Margo, GRANDE SECTION — SHORT 03 : « Le hibou de la nuit » (notion « Voir et compter jusqu'à 10 »,
   micro gs_quantite_associer), 16/12/2026. Voix (« Go, lance » du 16/12) : manim/voix/margo-gs-associer-short.json.
   La forêt la nuit, une grosse lune ; le hibou sur sa branche ; la lampe de poche de Ti Margo l'éclaire.
   Le hibou fait « hou » quatre fois : une note s'allume à chaque « hou », puis elles s'effacent (il faut se souvenir).
   Q : combien de fois ? A 5, B 4, C 6 → B. Réponse : il rechante ; à chaque « hou », une note et un doigt de plus ;
   le nombre dans UNE bulle au-dessus des notes ; quatre hou, quatre doigts, le chiffre 4.
   Parents : tapez six fois dans vos mains (la réponse n'est pas montrée). Compte à rebours 10 s. Ceinture blanche.
   Rien à lire sauf les chiffres. Dessins nouveaux : fonctions locales suffixées AS ; le hibou, la branche, la forêt
   et la lune viennent des dessins CP (hibouE, brancheE, foretE, pleineLuneE, etoilesE).
   ============================================================ */

/* Une note de musique : (x, y) = la tête de la note ; s = l'échelle ; a = l'opacité ; lueur = le halo */
function noteAS(c,x,y,s=1,{a=1,lueur=0,z=1}={}){ if(a<=0||z<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.translate(x,y); const k=s*Math.min(1.25,z); c.scale(k,k);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.arc(8,-30,58,0,7); c.fill(); }
  c.fillStyle='#ffd43b'; c.strokeStyle='#e67700'; c.lineWidth=3;
  c.beginPath(); c.ellipse(0,0,20,15,-.45,0,7); c.fill(); c.stroke();
  c.fillRect(15,-78,7,78); c.strokeRect(15,-78,7,78);
  c.beginPath(); c.moveTo(22,-78); c.quadraticCurveTo(48,-62,40,-30); c.quadraticCurveTo(38,-52,22,-56); c.closePath(); c.fill(); c.stroke();
  c.restore(); }
/* La nuit dans la forêt : ciel, étoiles, la lune, les sapins, la branche du hibou ; le faisceau de la lampe de poche */
function nuitAS(c,T,{lampe=1}={}){ const g=c.createLinearGradient(0,-200,0,720); g.addColorStop(0,'#0b1d3a'); g.addColorStop(1,'#1b3b5a'); c.fillStyle=g; c.fillRect(-200,-200,1456,1120);
  etoilesE(c,T,16,1056,250); pleineLuneE(c,150,120,62,0,T); foretE(c,712);
  if(lampe>0){ const l=c.createLinearGradient(0,720,620,420); l.addColorStop(0,`rgba(255,243,191,${.5*lampe})`); l.addColorStop(1,'rgba(255,243,191,0)');
    c.fillStyle=l; c.beginPath(); c.moveTo(-10,700); c.lineTo(560,330); c.lineTo(740,560); c.lineTo(10,740); c.closePath(); c.fill(); }
  brancheE(c,430,1100,600); }

FILMS['associer']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':7.13,'01-question':18.265,'01b-reponse':19.015,'02-commentaire':11.94,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':10.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:64px!important;} #carte .choix{min-height:96px;font-size:58px;} #carte #pause{font-size:60px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tChut0=m0('Chut'), tNuit0=m0('nuit'), tHibou0=m0('hibou');
  const mq=(w,k=1)=>mot('01-question',w,k), houQ=[1,2,3,4].map(k=>mq('hou',k)), tQuestionQ=mq('Question'), tCombienQ=mq('Combien'), tHouQ=mq('hou',5), tMontreQ=mq('Montre-le');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tChaque=mr('chaque');
  const houR=[2,3,4,5].map(k=>mr('hou',k)), dits=[mr('un',2),mr('deux'),mr('trois'),mr('quatre')];
  const tQuatreH=mr('quatre',2), tDoigtsR=mr('doigts'), tChiffreR=mr('chiffre'), tQuatreF=mr('quatre',4);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tTapez=mc('tapez'), tHaute=mc('haute'), tCombienC=mc('combien'), tEcrivez=mc('Écrivez');
  const finTitre=tNuit0-.3;

  /* le hibou sur la branche ; les quatre notes au-dessus de lui ; la bulle au-dessus des notes */
  const HX=770, HY=606, NOTES=[[345,165],[520,165],[695,165],[870,165]], BUL=[470,420];  // grands dessins (16/12 au soir)
  /* le hibou chante : il se gonfle un peu à chaque « hou » */
  const chante=(T,ts)=>ts.reduce((m,t)=>Math.max(m,T>=t-.05&&T<t+.55?Math.sin(Math.PI*(T-t+.05)/.6):0),0);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* les parents : deux mains d'adulte qui tapent ; « ? » (la réponse n'est pas montrée) */
      nuitAS(c,T,{lampe:.6}); hibouE(c,HX+165,HY,1.05,{T});
      if(T>=tTapez){ const e=T<tHaute+.6?Math.abs(Math.sin(T*7))*55:55;
        mainLeveeE(c,430-e,560,2.3,5,'#e64980',{a:.35}); mainLeveeE(c,570+e,560,2.3,5,'#e64980',{droite:false,a:-.35});
        if(T<tHaute+.6&&e<14){ c.strokeStyle='#ffd43b'; c.lineWidth=6; c.lineCap='round'; for(const [dx,dy] of [[-70,-260],[0,-290],[70,-260]]){ c.beginPath(); c.moveTo(500+dx*.6,560+dy*.8); c.lineTo(500+dx,560+dy); c.stroke(); } c.lineCap='butt'; } }
      if(T>=tCombienC) etiquetteME(c,'?',925,165,140,{z:zoom(T,tCombienC,.45),coul:'#c2255c',lueur:1});
      tab.maj(); return; }
    if(T>=r){ /* la réponse : il rechante ; une note et un doigt de plus à chaque « hou » ; la bulle */
      nuitAS(c,T); hibouE(c,HX,HY-14*chante(T,houR),1.5,{T});
      const nh=houR.filter(t=>T>=t).length;
      NOTES.forEach(([x,y],k)=>{ if(k<nh) noteAS(c,x,y,1.6,{z:zoom(T,houR[k],.5),lueur:T>=tQuatreH?1:(T<houR[k]+.8?1:0)}); });
      if(T>=tChaque) mainLeveeE(c,170,624,2.4,nh,'#9775fa',{lueur:T>=tDoigtsR&&T<tChiffreR+1.5?.7:0});
      const n=nbDitGS(T,dits);
      if(n) bulleNbGS(c,...BUL,n,{r:100,z:zoom(T,dits[n-1],.45),lueur:T>=tChiffreR?1:0});
      tab.maj(); return; }
    /* l'accroche et la question : le hibou sort de l'ombre ; les quatre « hou », puis les notes s'effacent */
    const vu=douxE(entreE(T,tHibou0-.6,tHibou0+.6));
    nuitAS(c,T,{lampe:vu});
    hibouE(c,HX,HY-14*chante(T,houQ),1.5,{T,vu:.15+.85*vu,yeux:vu});
    if(T>=q){ const efface=1-entreE(T,tQuestionQ+.2,tQuestionQ+1.2);
      NOTES.forEach(([x,y],k)=>{ if(T>=houQ[k]) noteAS(c,x,y,1.6,{a:efface,z:zoom(T,houQ[k],.5),lueur:T<houQ[k]+.8?1:0}); }); }
    tab.maj();
  }

  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const phraseQ=[phraseE('🎵 ?',[tCombienQ,tHouQ])];
  const pauseQ=[phraseE('✋',[tMontreQ])];
  const groupes=[];

  const miniD=`<svg width="330" height="300" viewBox="0 0 330 300"><rect width="330" height="300" rx="24" fill="#0b1d3a"/>`+
    `<circle cx="62" cy="58" r="34" fill="#fff3bf"/><circle cx="270" cy="40" r="4" fill="#ffec99"/><circle cx="215" cy="70" r="3" fill="#ffec99"/><circle cx="120" cy="30" r="3" fill="#ffec99"/>`+
    `<path d="M0 262 Q160 250 330 256" stroke="#5c3d0a" stroke-width="18" fill="none" stroke-linecap="round"/>`+
    `<g transform="translate(165 250)"><ellipse cx="0" cy="-62" rx="52" ry="64" fill="#8c5a2b"/><ellipse cx="0" cy="-44" rx="32" ry="40" fill="#deb887"/>`+
    `<ellipse cx="0" cy="-122" rx="50" ry="42" fill="#8c5a2b"/><path d="M-28 -150 L-46 -186 L-46 -136 Z M28 -150 L46 -186 L46 -136 Z" fill="#8c5a2b"/>`+
    `<circle cx="-21" cy="-125" r="20" fill="#ffd43b"/><circle cx="21" cy="-125" r="20" fill="#ffd43b"/><circle cx="-21" cy="-124" r="9" fill="#212529"/><circle cx="21" cy="-124" r="9" fill="#212529"/>`+
    `<path d="M-7 -104 L7 -104 L0 -90 Z" fill="#f08c00"/></g>`+
    [[44,178],[86,132],[246,132],[288,178]].map(([x,y])=>`<g transform="translate(${x} ${y})"><ellipse rx="13" ry="10" transform="rotate(-25)" fill="#ffd43b"/><rect x="9" y="-50" width="5" height="50" fill="#ffd43b"/><path d="M14 -50 Q32 -40 26 -18 Q24 -34 14 -36 Z" fill="#ffd43b"/></g>`).join('')+`</svg>`;
  poserMiniature(outils,q-.3,`Combien de<br>« hou »${NBSP}?`,miniD);
  return { clips,FIN,titre:'Le hibou de la nuit',ceinture:0,finTitre,groupes,finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:10,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[mainsSvgGS(5,92),tq('A'),tq('cinq')],[mainsSvgGS(4,92),tq('B'),tq('quatre')],[mainsSvgGS(6,92),tq('C'),tq('six')]],
      tete:[[r+.1,'Réponse '],[tB,'B !']],reponse:[phraseE('4 🎵',[tQuatreF,tQuatreF])],suite:[] },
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
      else if(T<com){ T>=tQuatreF?g.fier():g.montre(); }
      else if(T<f){ T<tEcrivez?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
