/* ============================================================
   Série Ti Margo, multiplication, division et calcul multiplicatif CE2 (lot 2 de la fin du CE2) — SHORT 18 : « Les tortues de mer » (micro ce2_multiplication_10_100), 10/12/2026.
   Voix (« go » du 10/12) : manim/voix/margo-md-ce2-fois-10-100-short.json.
   La nuit, une tortue de mer pond environ 100 œufs. Sept tortues : combien d'œufs ? A 107, B 700, C 70 → B.
   Réponse : 7 × 100 ; dans le tableau c d u, le 7 monte de deux colonnes, deux 0 ; 700 œufs ; 107, c'était 7 + 100 (barré d'un trait). Commentaire : 45 × 10 = ?
   Dessins propres à l'épisode (suffixe Md18). Ceinture blanche.
   ============================================================ */

/* Une tortue de mer vue de dessus : (x, y) le centre, s l'échelle (carapace ≈ 150 × s de long) ; nage (−1 → 1) bat les nageoires */
function tortueMerMd18E(c,x,y,s,{z=1,rot=0,lueur=0,nage=0}={}){ if(z<=0) return; const k=Math.min(1.12,z)*s; c.save(); c.translate(x,y); c.scale(k,k); c.rotate(rot);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.ellipse(0,0,120,135,0,0,7); c.fill(); }
  const n=nage*.25; c.fillStyle='#5c940d'; c.strokeStyle='#2b5a0b'; c.lineWidth=4;
  for(const [sx,sy,a,l] of [[-1,-1,-.6-n,62],[1,-1,.6+n,62],[-1,1,.5+n*.6,40],[1,1,-.5-n*.6,40]]){ c.save(); c.translate(sx*46,sy*38); c.rotate(a+(sx<0?-Math.PI/2:Math.PI/2)*.6);
    c.beginPath(); c.ellipse(sx*l*.55,0,l*.6,l*.22,0,0,7); c.fill(); c.stroke(); c.restore(); }
  c.beginPath(); c.ellipse(0,-92,26,30,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-11,-102,4.5,0,7); c.arc(11,-102,4.5,0,7); c.fill();
  c.fillStyle='#8a5a2b'; c.strokeStyle='#5c3a1a'; c.lineWidth=5; c.beginPath(); c.ellipse(0,0,62,78,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,236,190,.55)'; c.lineWidth=3; c.beginPath(); c.ellipse(0,0,24,30,0,0,7);
  for(let i=0;i<6;i++){ const a=i*Math.PI/3; c.moveTo(Math.cos(a)*24,Math.sin(a)*30); c.lineTo(Math.cos(a)*58,Math.sin(a)*72); } c.stroke();
  c.restore(); }
/* Un œuf de tortue (petite boule blanche) */
function oeufMd18E(c,x,y,r){ c.fillStyle='#fff9db'; c.strokeStyle='#adb5bd'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.stroke(); }
/* Le nid : un trou dans le sable plein d'œufs, (x, y) le centre */
function nidMd18E(c,x,y,{z=1}={}){ if(z<=0) return; const k=Math.min(1.12,z); c.save(); c.translate(x,y); c.scale(k,k);
  c.fillStyle='#8c7a55'; c.beginPath(); c.ellipse(0,0,110,58,0,0,7); c.fill();
  for(const [a,b] of [[-60,-10],[-30,-22],[0,-14],[30,-22],[60,-8],[-45,14],[-15,8],[15,10],[45,16],[0,30]]) oeufMd18E(c,a,b,17);
  c.restore(); }
/* La plage la nuit : ciel sombre, étoiles, lune, mer, sable ; T fait danser les vagues */
function nuitMd18E(c,T=0){ c.fillStyle='#1b2a4a'; c.fillRect(-200,-200,1456,500);
  c.fillStyle='rgba(255,255,255,.8)'; for(let k=0;k<26;k++){ c.beginPath(); c.arc((k*197)%1056,30+(k*71)%200,k%3?2.5:4,0,7); c.fill(); }
  c.fillStyle='#fff3bf'; c.beginPath(); c.arc(900,110,58,0,7); c.fill(); c.fillStyle='rgba(255,243,191,.18)'; c.beginPath(); c.arc(900,110,90,0,7); c.fill();
  c.fillStyle='#16325c'; c.fillRect(-200,270,1456,90);
  c.strokeStyle='rgba(255,243,191,.55)'; c.lineWidth=5; for(let k=0;k<4;k++){ const y=290+k*18, w=90-k*16; c.beginPath(); c.moveTo(900-w/2,y); c.lineTo(900+w/2,y); c.stroke(); }
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=4; for(let k=0;k<9;k++){ const x=k*130+((T*25)%130)-60; c.beginPath(); c.moveTo(x,345); c.quadraticCurveTo(x+30,334,x+60,345); c.stroke(); }
  c.fillStyle='#a8916a'; c.fillRect(-200,355,1456,600);
  c.fillStyle='rgba(60,45,25,.25)'; for(let k=0;k<40;k++){ c.beginPath(); c.arc((k*173)%1056,380+(k*89)%320,4,0,7); c.fill(); } }
/* Le tableau des colonnes (c d u ou m c d u) : des chiffres qui MONTENT de colonne.
   chiffres : [{s, de, a, tVu, t0, t1}] : le chiffre s paraît à tVu dans la colonne de (indice dans rangs), puis glisse vers la colonne a entre t0 et t1 */
function colonnesMd18E(c,T,x,y,w,rangs,chiffres,{lueurs={},z=1}={}){ if(z<=0) return; const n=rangs.length, h=w*1.02, hE=w*.5, x0=x-n*w/2, X=i=>x0+w*(i+.5);
  c.save(); c.globalAlpha=Math.min(1,z);
  rangs.forEach((r,i)=>{ c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0+i*w,y-h/2,w,h); const l=lueurs[r]||0;
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.3*l})`; c.fillRect(x0+i*w,y-h/2-hE,w,h+hE); }
    ecrire(c,r,X(i),y-h/2-hE/2,w*.4,coulRangNA(r)); });
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(3,w*.03); c.strokeRect(x0,y-h/2-hE,n*w,h+hE);
  c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x0+n*w,y-h/2); for(let i=1;i<n;i++){ c.moveTo(x0+i*w,y-h/2-hE); c.lineTo(x0+i*w,y+h/2); } c.stroke();
  for(const ch of chiffres){ if(T<ch.tVu) continue; const a=ch.a==null?ch.de:ch.a, u=a===ch.de?1:entreE(T,ch.t0,ch.t1);
    const xi=X(ch.de)+(X(a)-X(ch.de))*u, yi=y+h*.04-Math.sin(Math.PI*u)*h*.62;
    if(a!==ch.de&&u>0&&u<1){ c.strokeStyle='#ff922b'; c.lineWidth=7; c.setLineDash([14,10]); c.beginPath(); c.moveTo(X(ch.de),y-h*.3); c.quadraticCurveTo((X(ch.de)+X(a))/2,y-h*1.2,X(a),y-h*.3); c.stroke(); c.setLineDash([]); }
    ecrire(c,ch.s,xi,yi,w*.62*zoom(T,ch.tVu,.4),ch.coul||coulRangNA(rangs[u<.5?ch.de:a])); }
  c.restore(); }
/* Une formule écrite mot à mot, chaque morceau à sa vraie largeur */
function formuleMd18E(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; const X=[]; toks.forEach((s,k)=>{ const cx=x+w[k]/2; X.push(cx); x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?Math.min(1.08,zoom(T,ts[k],.4)):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); return X; }

/* Un trait rouge qui barre un calcul sans le cacher */
function barreMd18E(c,x,y,w,u=1){ if(u<=0) return; c.strokeStyle=CRAIE.faux; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(x-w/2,y); c.lineTo(x-w/2+w*Math.min(1,u),y); c.stroke(); }

FILMS['fois-10-100']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.275,'01-question':14.16,'01b-reponse':10.335,'02-commentaire':6.005,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tCette0=m0('Cette'), tTortues0=m0('tortues'), tPondent0=m0('pondent'), tChaque0=m0('Chaque'), tCent0=m0('cent'), tOeufs0=m0('œufs');
  const mq=(w,k=1)=>mot('01-question',w,k), tSeptQ=mq('Sept'), tTortuesQ=mq('tortues'), tPondentQ=mq('pondent'), tCentQ=mq('cent'), tOeufsQ=mq('œufs'), tChacuneQ=mq('chacune'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), tSeptR=mr('Sept'), tFoisR=mr('fois'), tCentR=mr('cent'), tSeptR2=mr('sept',2), tMonte=mr('monte'), tColonnes=mr('colonnes'),
    tSeptR3=mr('Sept',3), tOeufsR=mr('œufs'), tCentR2=mr('Cent',2), tSeptR5=mr('sept',5), tPlusR=mr('plus'), tCentR3=mr('cent',3);
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t45C=mc('quarante-cinq'), tFoisC=mc('fois'), tDixC=mc('dix'), tReponds=mc('Réponds');
  const finTitre=tCette0-.08;

  /* les 7 tortues : 4 en haut, 3 en bas, GRANDES */
  const TO=[[190,300],[410,285],[640,300],[865,285],[300,500],[528,515],[756,500]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 45 × 10 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      tortueMerMd18E(c,150,560,.85,{rot:.5}); tortueMerMd18E(c,906,560,.85,{rot:-.5});
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,110,62,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      formuleMd18E(c,T,528,360,['45','×','10','=','?'],[t45C,tFoisC,tDixC,tDixC+.3,tDixC+.3],120,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]);
      tab.maj(); return; }

    if(T>=r){ /* la réponse, sur un tableau OPAQUE */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      formuleMd18E(c,T,528,95,['7','×','100','=','700'],[tSeptR,tFoisR,tCentR,tSeptR3,tSeptR3],100,[CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.blanc,CRAIE.ok]);
      colonnesMd18E(c,T,528,385,190,['c','d','u'],[
        {s:'7',de:2,a:0,tVu:tSeptR2,t0:tMonte,t1:tColonnes},
        {s:'0',de:1,tVu:tColonnes+.15,coul:'#ff922b'},{s:'0',de:2,tVu:tColonnes+.15,coul:'#ff922b'}],
        {lueurs:{c:T>=tColonnes&&T<tSeptR3?1:0}});
      if(T>=tOeufsR&&T<tCentR2) etiquetteME(c,'700 œufs',528,630,64,{z:zoom(T,tOeufsR,.45),coul:'#2b8a3e',lueur:1});
      if(T>=tCentR2){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(218,582,620,96,24); c.fill();
        const X=formuleMd18E(c,T,528,630,['107','=','7','+','100'],[tCentR2,tSeptR5,tSeptR5,tPlusR,tCentR3],84,[CRAIE.faux,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc]);
        barreMd18E(c,X[0],630,155,entreE(T,tCentR3+.2,tCentR3+.7)); }
      tab.maj(); return; }

    nuitMd18E(c,T);
    if(T<q){ /* l'accroche : la plage la nuit, une tortue creuse son nid, à la lumière rouge de ma lampe */
      if(T>=tTortues0){ const u=entreE(T,tTortues0-.2,tTortues0+.4); c.fillStyle=`rgba(255,70,70,${.2*u})`; c.beginPath(); c.ellipse(620,520,250,170,0,0,7); c.fill(); }
      if(T>=tTortues0) tortueMerMd18E(c,650,520,1.45,{z:zoom(T,tTortues0,.4),rot:-.3,nage:Math.sin(T*5)});
      if(T>=tPondent0) nidMd18E(c,300,560,{z:zoom(T,tPondent0,.4)});
      if(T>=tCent0) etiquetteME(c,'100 œufs',300,445,66,{z:zoom(T,tCent0,.45),coul:'#e67700',lueur:T>=tOeufs0?1:0});
      tab.maj(); return; }

    TO.forEach(([x,y],k)=>{ const t=tSeptQ+k*.12; if(T<t) return; tortueMerMd18E(c,x,y,.95,{z:zoom(T,t,.4),rot:(k%3-1)*.25}); });
    if(T>=tSeptQ){ bandeauE(c,528,85,560,120,entreE(T,tSeptQ-.2,tSeptQ+.1)); ecrire(c,'7 tortues',528,85,80*Math.min(1.04,zoom(T,tSeptQ,.4)),CRAIE.blanc); }
    if(T>=tCentQ&&T<tCombienQ) etiquetteME(c,'100 œufs chacune',528,640,58,{z:zoom(T,tCentQ,.45),coul:'#e67700'});
    if(T>=tCombienQ) etiquetteME(c,`combien d'œufs${NBSP}?`,528,640,58,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE('7 tortues pondent',[tSeptQ,tTortuesQ,tPondentQ]),phraseE('100 œufs chacune.',[tCentQ,tOeufsQ,tChacuneQ]),(qd.saute(6),qd(`Combien d'œufs${NBSP}?`))];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rep=[phraseE(`7 × 100 = 700${NBSP}œufs`,[tSeptR,tFoisR,tCentR,tSeptR3,tSeptR3])];

  poserMiniature(outils,q-.3,'Combien<br>d\'œufs&nbsp;?',ardoiseMini([['7 tortues','#ffd43b'],['× 100 œufs'],['= ?']]));
  return { clips,FIN,titre:'Les tortues de mer',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['107',tq('A'),tq('sept',2)],['700',tq('B'),tq('cents')],['70',tq('C'),tq('soixante-dix')]],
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
      else if(T<com){ T>=tSeptR3&&T<tCentR2?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
