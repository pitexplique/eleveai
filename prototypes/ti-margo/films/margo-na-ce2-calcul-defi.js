/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 13 : « Le tableau du tournoi » (micro ce2_add_sous_defi), 09/12/2026.
   Voix (« go » du 09/12) : manim/voix/margo-na-ce2-calcul-defi-short.json.
   Au tournoi de hand, une tache d'eau cache un chiffre : 1?5 + 50 = 225. Quel chiffre est caché ? A 3, B 2, C 7 → C.
   Réponse : chemin inverse, 225 − 50 = 175 ; le 7 apparaît sous la tache. Commentaire : 2?0 + 100 = 350, quel chiffre est caché ?
   Dessins propres à l'épisode (suffixe Na13). Ceinture blanche.
   ============================================================ */

/* Une tache d'eau (opaque, bleu-gris) : (x, y) le centre, r ; a = opacité (1 → 0 quand elle s'efface) */
function tacheNa13E(c,x,y,r,a=1){ if(a<=0) return; c.save(); c.globalAlpha=Math.min(1,a); c.fillStyle='#5f7d95';
  c.beginPath(); for(let k=0;k<=24;k++){ const an=k/24*Math.PI*2, rr=r*(1+.13*Math.sin(an*3+.6)+.08*Math.sin(an*5)); const px=x+Math.cos(an)*rr*.82, py=y+Math.sin(an)*rr; k?c.lineTo(px,py):c.moveTo(px,py); } c.closePath(); c.fill();
  c.beginPath(); c.ellipse(x+r*.25,y+r*1.18,r*.16,r*.24,0,0,7); c.fill();
  c.fillStyle='rgba(255,255,255,.28)'; c.beginPath(); c.ellipse(x-r*.3,y-r*.35,r*.22,r*.14,-.5,0,7); c.fill(); c.restore(); }
/* Un nombre de 3 chiffres dont un est caché : (xc, y) le centre ; ch = ['1','7','5'] ; vu = instants d'apparition de chaque chiffre ;
   iCache = rang caché ; revele (0 → 1) : la tache s'efface, le chiffre paraît en vert */
function nombreTacheNa13E(c,T,xc,y,taille,ch,vu,{iCache=1,revele=0,coul='#fff'}={}){ const pas=taille*.8;
  ch.forEach((d,i)=>{ if(T<vu[i]) return; const x=xc+(i-1)*pas;
    if(i===iCache){ if(revele>0){ c.fillStyle=`rgba(255,212,59,${.4*revele})`; c.beginPath(); c.arc(x,y,taille*.55,0,7); c.fill(); ecrire(c,d,x,y,taille,CRAIE.ok); }
      tacheNa13E(c,x,y,taille*.4,(1-revele)*zoom(T,vu[i],.35)); }
    else ecrire(c,d,x,y,taille,coul); }); }
/* Une rangée « nombre + n = n » : (xc, y) le centre ; morceaux = ['#', '+', '50', '=', '225'] ('#' = le nombre taché) ; ts = instants */
function rangeeNa13E(c,T,xc,y,taille,morceaux,ts,tache,{cols=null}={}){ c.save(); c.font=`800 ${taille}px "Segoe UI"`;
  const w=morceaux.map(s=>s==='#'?taille*.8*3:c.measureText(s).width), gap=taille*.32, L=w.reduce((a,b)=>a+b,0)+gap*(w.length-1); c.restore();
  let x=xc-L/2; morceaux.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]+gap; if(T<ts[k]) return;
    if(s==='#') nombreTacheNa13E(c,T,cx,y,taille,tache.ch,tache.vu,tache);
    else ecrire(c,s,cx,y,taille*(k===morceaux.length-1?zoom(T,ts[k],.4):1),cols?cols[k]:(s==='+'||s==='−'||s==='='?CRAIE.jaune:CRAIE.blanc)); }); }
/* Le gymnase de hand : mur, parquet, une cage de but, un ballon */
function gymnaseNa13E(c){ c.fillStyle='#e9ecef'; c.fillRect(0,0,1056,470); c.fillStyle='#ced4da'; for(let k=0;k<10;k++) c.fillRect(k*110,0,6,470);
  c.fillStyle='#e8a868'; c.fillRect(0,470,1056,250); c.strokeStyle='rgba(138,90,43,.35)'; c.lineWidth=3; for(let k=0;k<26;k++){ c.beginPath(); c.moveTo(k*50,470); c.lineTo(k*50-80,720); c.stroke(); }
  c.strokeStyle='#4dabf7'; c.lineWidth=6; c.beginPath(); c.ellipse(528,640,360,60,0,Math.PI,2*Math.PI); c.stroke();
  /* la cage, à droite */
  c.strokeStyle='#e03131'; c.lineWidth=14; c.beginPath(); c.moveTo(800,600); c.lineTo(800,420); c.lineTo(1040,420); c.lineTo(1040,600); c.stroke();
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2; for(let k=1;k<8;k++){ c.beginPath(); c.moveTo(800+k*30,426); c.lineTo(800+k*30,596); c.stroke(); } for(let k=1;k<6;k++){ c.beginPath(); c.moveTo(806,420+k*30); c.lineTo(1034,420+k*30); c.stroke(); }
  ballonHandNa13E(c,180,640,42); }
/* Un ballon de hand : (x, y), r */
function ballonHandNa13E(c,x,y,r){ c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.strokeStyle='#212529'; c.lineWidth=3; c.stroke();
  c.fillStyle='#1c7ed6'; for(const [a,b] of [[0,0],[-.55,-.5],[.55,-.5],[-.6,.45],[.6,.45]]){ c.beginPath(); c.arc(x+a*r,y+b*r,r*.26,0,7); c.fill(); } }
/* Le tableau des points (panneau noir) : (x, y, w, h) */
function panneauPointsNa13E(c,x,y,w,h,titre){ c.fillStyle='#495057'; c.fillRect(x+w/2-14,y-40,28,40);
  c.fillStyle='#212529'; c.strokeStyle='#868e96'; c.lineWidth=8; c.beginPath(); c.roundRect(x,y,w,h,22); c.fill(); c.stroke();
  if(titre) ecrire(c,titre,x+w/2,y+48,44,'#ffd43b'); }

FILMS['calcul-defi']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':10.705,'01-question':11.2,'01b-reponse':10.465,'02-commentaire':9.655,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tTournoi0=m0('tournoi'), tTache0=m0('tache'), tTableau0=m0('tableau'), t1=m0('cent'), tQuelque0=m0('quelque'), t5=m0('cinq'), tPlus0=m0('plus'), t50=m0('cinquante'), tEgale0=m0('égale'), t225=m0('deux');
  const mq=(w,k=1)=>mot('01-question',w,k), tQuelQ=mq('Quel'), tCacheQ=mq('caché');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tChemin=mr('Chemin'), t225R=mr('deux'), tMoinsR=mr('moins'), t50R=mr('cinquante'), t175R=mr('cent',2), tCacheR=mr('caché'), t7R=mr('sept');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t2C=mc('deux'), tQuelqueC=mc('quelque'), t0C=mc('zéro'), tPlusC=mc('plus'), t100C=mc('cent',2), tEgaleC=mc('égale'), t350C=mc('trois'), tCacheC=mc('caché'), tReponds=mc('Réponds');
  const finTitre=tTournoi0-.3;

  const TACHE={ch:['1','7','5'],vu:[t1,tQuelque0,t5],iCache:1};

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 2?0 + 100 = 350 */
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,80,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      rangeeNa13E(c,T,528,290,112,['#','+','100','=','350'],[t2C,tPlusC,t100C,tEgaleC,t350C],{ch:['2','?','0'],vu:[t2C,tQuelqueC,t0C],iCache:1},{cols:[0,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]});
      if(T>=tCacheC) etiquetteME(c,`chiffre caché${NBSP}?`,528,500,60,{z:zoom(T,tCacheC,.45),coul:'#c2255c',lueur:.6+.4*Math.sin(T*4)});
      ballonHandNa13E(c,150,640,48); ballonHandNa13E(c,906,640,48);
      tab.maj(); return; }

    const enR=T>=r;
    if(!enR){ /* le gymnase et le tableau des points taché */
      gymnaseNa13E(c);
      if(T>=tTableau0-.6||T>=q){ panneauPointsNa13E(c,60,50,936,330,'POINTS DE L’ÉQUIPE');
        rangeeNa13E(c,T,528,230,104,['#','+','50','=','225'],[t1,tPlus0,t50,tEgale0,t225],TACHE); }
      if(T>=tTache0&&T<tTableau0-.6) etiquetteME(c,`une tache d${'’'}eau`,528,220,62,{z:zoom(T,tTache0,.45),coul:'#1c7ed6'});
      if(T>=q&&T>=tQuelQ) etiquetteME(c,`quel chiffre${NBSP}?`,528,470,60,{z:zoom(T,tQuelQ,.45),coul:'#c2255c',lueur:T>=tCacheQ?1:0});
      tab.maj(); return; }

    /* la réponse : le chemin inverse */
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    const rev=entreE(T,t7R-.15,t7R+.5);
    rangeeNa13E(c,T,528,110,96,['#','+','50','=','225'],[0,0,0,0,0],{...TACHE,vu:[0,0,0],revele:rev});
    if(T>=tChemin) etiquetteME(c,'chemin inverse',528,265,58,{z:zoom(T,tChemin,.45),coul:'#1c7ed6'});
    if(T>=t225R){ c.save(); c.font='800 112px "Segoe UI"'; const toks=['225','−','50','='], ts=[t225R,tMoinsR,t50R,t175R]; const w=toks.map(s=>c.measureText(s).width); c.restore();
      const res=['1','7','5'], gap=36, wr=112*.8*3, L=w.reduce((a,b)=>a+b,0)+wr+gap*4; let x=528-L/2;
      toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]+gap; if(T>=ts[k]) ecrire(c,s,cx,440,112,s==='−'||s==='='?CRAIE.jaune:CRAIE.blanc); });
      if(T>=t175R){ const xc=x+wr/2, z=zoom(T,t175R,.4); res.forEach((d,i)=>{ const px=xc+(i-1)*112*.8;
        if(i===1&&T>=t7R){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.arc(px,440,62,0,7); c.fill(); }
        ecrire(c,d,px,440,112*z,CRAIE.ok); }); } }
    if(T>=t7R) etiquetteME(c,`chiffre caché${NBSP}: 7`,528,610,60,{z:zoom(T,t7R,.45),coul:'#2b8a3e',lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd(`Quel chiffre est caché${NBSP}?`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`c'est 7${NBSP}!`,[mr("c'est"),t7R])];

  poserMiniature(outils,q-.3,'Le chiffre<br>caché&nbsp;?',ardoiseMini([['1 ? 5 + 50','#f8f9fa'],['= 225','#ffd43b']]));
  return { clips,FIN,titre:'Le tableau du tournoi',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['3',tq('A'),tq('trois')],['2',tq('B'),tq('deux')],['7',tq('C'),tq('sept')]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q){ T>=tTache0?g.reflechit():g.montre(); }
      else if(T<r) g.reflechit();
      else if(T<com){ T>=t7R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
