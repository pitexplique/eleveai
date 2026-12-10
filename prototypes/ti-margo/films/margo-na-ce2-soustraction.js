/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 09 : « Le tour du lac à vélo » (micro ce2_soustraction_posee), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-soustraction-short.json.
   Tour du lac : 5 000 m ; mon compteur : 2 650 m. Combien me reste-t-il ? A 2 450, B 2 350, C 3 650 → B.
   Réponse : je casse un millier (5 → 4, 0 → 10), puis une centaine (10 → 9, 0 → 10) : 10 − 5 = 5, 9 − 6 = 3, 4 − 2 = 2 : 2 350. Commentaire : 1 000 − 1 = ?
   Dessins propres à l'épisode (suffixe Na09). Ceinture blanche.
   ============================================================ */

/* Un vélo de profil : (x, y) = le bas du cadre entre les roues ; s = l'échelle (1 ≈ 240 px de long) ; T fait tourner les rayons */
function veloNa09E(c,x,y,s=1,T=0){ c.save(); c.translate(x,y); c.scale(s,s);
  for(const rx of [-80,80]){ c.strokeStyle='#212529'; c.lineWidth=9; c.beginPath(); c.arc(rx,0,50,0,7); c.stroke();
    c.strokeStyle='#adb5bd'; c.lineWidth=2; for(let k=0;k<6;k++){ const a=T*4+k*Math.PI/3; c.beginPath(); c.moveTo(rx,0); c.lineTo(rx+46*Math.cos(a),46*Math.sin(a)); c.stroke(); } }
  c.strokeStyle='#e03131'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(-80,0); c.lineTo(-10,0); c.lineTo(40,-70); c.lineTo(-30,-70); c.closePath(); c.moveTo(-10,0); c.lineTo(-30,-70); c.moveTo(40,-70); c.lineTo(80,0); c.moveTo(40,-70); c.lineTo(50,-96); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=7; c.beginPath(); c.moveTo(36,-98); c.lineTo(66,-96); c.stroke(); c.fillStyle='#212529'; c.beginPath(); c.roundRect(-52,-86,40,12,6); c.fill();
  c.restore(); }
/* Le lac : ciel, collines, eau, arbres tout autour, le chemin */
function lacNa09E(c,T=0){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,720);
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,300); c.quadraticCurveTo(260,190,520,270); c.quadraticCurveTo(800,190,1056,280); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill();
  c.fillStyle='#4dabf7'; c.beginPath(); c.ellipse(560,420,400,120,0,0,7); c.fill(); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4;
  for(let k=0;k<5;k++){ const xx=300+k*120+Math.sin(T+k)*10; c.beginPath(); c.moveTo(xx,400+k%2*40); c.lineTo(xx+50,400+k%2*40); c.stroke(); }
  for(let k=0;k<11;k++){ const a=Math.PI*(1.05+k*.09), xx=560+470*Math.cos(a), yy=420+170*Math.sin(a); c.fillStyle='#6f4518'; c.fillRect(xx-6,yy-10,12,40); c.fillStyle=k%2?'#2b8a3e':'#37b24d'; c.beginPath(); c.arc(xx,yy-30,36,0,7); c.fill(); }
  c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(560,600,520,70,0,0,Math.PI); c.lineTo(40,720); c.lineTo(1080,720); c.closePath(); c.fill(); }
/* Le panneau du chemin : (x, yBas) */
function panneauNa09E(c,x,yBas,txt1,txt2,z=1){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#8a5a2b'; c.fillRect(-8,-200,16,200); c.fillStyle='#fff9db'; c.strokeStyle='#8a5a2b'; c.lineWidth=6; c.beginPath(); c.roundRect(-160,-330,320,150,16); c.fill(); c.stroke();
  ecrire(c,txt1,0,-290,40,'#1864ab'); ecrire(c,txt2,0,-222,62,'#c92a2a'); c.restore(); }
/* Le compteur du vélo : (x, y) le centre */
function compteurNa09E(c,x,y,txt,z=1){ if(z<=0) return; const k=Math.min(1.1,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-170,-70,340,140,30); c.fill(); c.fillStyle='#d3f9d8'; c.beginPath(); c.roundRect(-150,-52,300,104,16); c.fill();
  ecrire(c,txt,0,4,64,'#212529'); c.restore(); }

FILMS['soustraction']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.41,'01-question':15.925,'01b-reponse':12.62,'02-commentaire':5.315,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);
  const n=s=>s.replace(' ',NBSP);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tLac0=m0('lac'), tVelo0=m0('vélo'), t5000=m0('cinq'), tCompteur0=m0('compteur'), t2650=m0('deux');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tMillier=mr('millier'), tCentaine=mr('centaine'), tIl=mr('Il'), tMe=mr('me'), tReste=mr('reste'),
    t2350=mr('deux'), tTroisR=mr('trois'), tCinqR=mr('cinquante'), tMetres=mr('mètres'), t3650=mr('Trois',2), tEnvers=mr("l'envers");
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tMilleC=mc('mille'), tMoinsC=mc('moins'), tUnC=mc('un'), tReponds=mc('Réponds');
  const finTitre=tLac0-.3;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 1 000 − 1 = ? */
      veloNa09E(c,260,600,1,T); veloNa09E(c,800,600,1,T+1);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleE(c,T,528,300,[n('1 000'),'−','1','= ?'],[tMilleC,tMoinsC,tUnC,tUnC+.5],104,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    if(T>=q){ /* la soustraction posée ; la réponse : je casse un millier, puis une centaine */
      const enR=T>=r, X0=800, Y0=220, TA=104;
      veloNa09E(c,160,170,.8,T); ecrire(c,'tour du lac',160,290,38,CRAIE.blanc); ecrire(c,`${n('5 000')}${NBSP}m`,160,340,48,CRAIE.jaune);
      ecrire(c,'compteur',160,420,38,CRAIE.blanc); ecrire(c,`${n('2 650')}${NBSP}m`,160,470,48,CRAIE.jaune);
      const casses=enR?[{col:'m',t:tMillier,nouveau:'4'},{col:'c',t:tMillier+.35,nouveau:'10'},{col:'c',t:tCentaine,nouveau:'9'},{col:'d',t:tCentaine+.35,nouveau:'10'}]:[];
      poseeNA(c,T,X0,Y0,5000,2650,{taille:TA,signe:'−',res:enR?2350:null,tRes:[tIl,tCinqR,tTroisR,t2350],casses,z:zoom(T,q,.4),
        lueurs:{m:enR&&T>=tMillier&&T<tCentaine?1:0,c:enR&&T>=tCentaine&&T<tIl?1:0}});
      if(!enR&&T>=tCombienQ) ecrire(c,'?',X0-150,Y0+2.15*TA*1.15,110*(.92+.08*Math.sin(T*4))*zoom(T,tCombienQ,.5),CRAIE.jaune);
      if(enR){ if(T>=tMillier&&T<tIl) etiquetteME(c,T<tCentaine?'je casse un millier':'puis une centaine',640,660,44,{z:zoom(T,T<tCentaine?tMillier:tCentaine,.45),coul:'#e67700'});
        const L=[[tIl,'10 − 5 = 5'],[tMe,'9 − 6 = 3'],[tReste,'4 − 2 = 2']];
        if(T>=tIl&&T<t3650) L.forEach(([t,s],k)=>{ if(T>=t) ecrire(c,s,160,555+k*58,40*zoom(T,t,.4),CRAIE.blanc); });
        if(T>=tMetres&&T<t3650) etiquetteME(c,`${n('2 350')}${NBSP}m`,640,660,52,{z:zoom(T,tMetres,.45),coul:'#2b8a3e',lueur:1});
        if(T>=t3650){ ecrire(c,`${n('3 650')}${NBSP}?`,160,600,52,CRAIE.faux); { const u=entreE(T,tEnvers-.2,tEnvers+.5); if(u>0){ c.strokeStyle=CRAIE.faux; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(55,612); c.lineTo(55+210*u,612-26*u); c.stroke(); } }
          etiquetteME(c,`à l'envers`,640,660,48,{z:zoom(T,tEnvers,.45),coul:'#c92a2a'}); } }
      tab.maj(); return; }

    /* l'accroche : le lac, mon vélo, le panneau, mon compteur */
    lacNa09E(c,T); veloNa09E(c,300+((T*30)%200),640,.9,T);
    if(T>=t5000-.3) panneauNa09E(c,860,640,'tour du lac',`${n('5 000')}${NBSP}m`,zoom(T,t5000-.3,.4));
    if(T>=tCompteur0) compteurNa09E(c,300,150,T>=t2650?`${n('2 650')}${NBSP}m`:'',zoom(T,tCompteur0,.4));
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de mètres'),qd(`me reste-t-il${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`${n('2 350')} mètres`,[t2350,tMetres])];

  poserMiniature(outils,q-.3,'Combien<br>me reste-t-il&nbsp;?',ardoiseMini([[`  5${NBSP}000`,'#f8f9fa'],[`− 2${NBSP}650`,'#ffd43b'],['= ?']]));
  return { clips,FIN,titre:'Le tour du lac à vélo',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[n('2 450'),tq('A'),tq('deux')],[n('2 350'),tq('B'),tq('deux',2)],[n('3 650'),tq('C'),tq('trois',2)]],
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
      else if(T<com){ T>=tMetres&&T<t3650?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
