/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 42 : « Les oiseaux migrateurs » (micro ce2_calcul_ajouter_9_19), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-plus-9-19-short.json.
   Je compte 65 oiseaux ; 19 arrivent. Combien maintenant ? A 84, B 85, C 74 → A.
   Réponse sur la droite des nombres, bonds orange : 65 + 20 = 85 ; − 1 = 84.
   Commentaire : 56 + 18 = ? Dessins propres à l'épisode (suffixe Fc42). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneFc42E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc42E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* Le marais au lever du jour : ciel rose, soleil, eau, roseaux */
function maraisFc42E(c,hEau=330){ const g=c.createLinearGradient(0,-200,0,hEau); g.addColorStop(0,'#ffd8a8'); g.addColorStop(1,'#ffe3e3');
  c.fillStyle=g; c.fillRect(-200,-200,1456,hEau+200); c.fillStyle='#ffa94d'; c.beginPath(); c.arc(860,hEau-10,70,Math.PI,0); c.fill();
  c.fillStyle='#74c0fc'; c.fillRect(-200,hEau-10,1456,1000); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=3;
  for(let y=hEau+20;y<hEau+400;y+=46) for(let x=-40+(y%92);x<1100;x+=150){ c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y); c.stroke(); }
  c.strokeStyle='#5c940d'; c.lineWidth=6; c.lineCap='round';
  for(const x0 of [-30,10,40,1000,1030,1060]) { c.beginPath(); c.moveTo(x0,hEau+30); c.quadraticCurveTo(x0+12,hEau-60,x0+4,hEau-140); c.stroke();
    c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x0+4,hEau-150,8,22,0,0,7); c.fill(); } }
/* Un oiseau posé sur l'eau (canard sauvage), tourné à gauche ou à droite */
function oiseauPoseFc42E(c,x,y,s=1,d=1){ c.save(); c.translate(x,y); c.scale(s*d,s);
  c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(0,0,40,20,0,0,7); c.fill();
  c.fillStyle='#495057'; c.beginPath(); c.moveTo(-30,-4); c.lineTo(-56,-14); c.lineTo(-36,8); c.fill();
  c.fillStyle='#2b8a3e'; c.beginPath(); c.arc(30,-24,15,0,7); c.fill(); c.fillStyle='#fab005'; c.beginPath(); c.moveTo(42,-26); c.lineTo(60,-20); c.lineTo(42,-16); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(34,-28,4,0,7); c.fill(); c.restore(); }
/* Un oiseau en vol (ailes en V), battement b = 0..1 */
function oiseauVolFc42E(c,x,y,s=1,b=0){ c.save(); c.translate(x,y); c.scale(s,s); const a=Math.sin(b*Math.PI*2)*14;
  c.strokeStyle='#343a40'; c.lineWidth=7; c.lineCap='round'; c.lineJoin='round'; c.beginPath(); c.moveTo(-34,-10-a); c.quadraticCurveTo(-16,-14-a*.5,0,0); c.quadraticCurveTo(16,-14-a*.5,34,-10-a); c.stroke();
  c.fillStyle='#343a40'; c.beginPath(); c.ellipse(0,2,10,6,0,0,7); c.fill(); c.restore(); }
/* Ti Margo en petit (margouillat vert), jumelles autour du cou */
function margoFc42E(c,x,yBas,s=1){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.12)'; c.beginPath(); c.ellipse(0,0,60,12,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.roundRect(-18,-60,14,60,6); c.roundRect(4,-60,14,60,6); c.fill();
  c.fillStyle='#1c7ed6'; c.beginPath(); c.roundRect(-36,-150,72,96,24); c.fill();
  c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(0,-100,18,36,0,0,7); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=12; c.lineCap='round'; c.beginPath(); c.moveTo(-30,-130); c.lineTo(-50,-92); c.moveTo(30,-130); c.lineTo(50,-92); c.stroke();
  c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-20,-150); c.lineTo(-12,-112); c.moveTo(20,-150); c.lineTo(12,-112); c.stroke();
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-26,-122,22,30,6); c.roundRect(4,-122,22,30,6); c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(-15,-96,7,0,7); c.arc(15,-96,7,0,7); c.fill();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-182,40,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-200,11,0,7); c.arc(15,-200,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-15,-199,6,0,7); c.arc(15,-199,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-178,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* La droite des nombres de a à b graduée de 10 en 10 : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc42E(c,X0,X1,Y,a,b,marques,T,taille=50,unite=null){ const G=unite?unite[2]:0, u0=unite?unite[0]:a, u1=unite?unite[1]:a, pas=(X1-X0-G)/((b-a)-(u1-u0));
  const xv=v=>!unite||v<=u0?X0+(v-a)*pas:v>=u1?X0+(u0-a)*pas+G+(v-u1)*pas:X0+(u0-a)*pas+G*(v-u0)/(u1-u0); c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-18); c.lineTo(x,Y+18); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+20); c.lineTo(x,Y+20+dy); c.stroke(); }
    ecrire(c,txt,x,Y+50+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
/* pont = bords presque verticaux (grand bond qui en abrite un petit) ; petit = étiquette posée juste au-dessus de son arc */
function bondFc42E(c,xv,Y,va,vb,u,txt,h=80,{pont=false,petit=false}={}){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1, L=Math.abs(xb-xa);
  const forme=s=>{ if(!pont) return 4*s*(1-s); const d=Math.min(s,1-s)*L/25; const k=Math.min(1,d); return k*k*(3-2*k); };
  c.strokeStyle='#f76707'; c.lineWidth=petit?8:7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=120*u;i++){ const s=i/120, x=xa+(xb-xa)*s, y=Y-8-h*forme(s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-26); c.lineTo(xb+4*sg,Y-28); c.closePath(); c.fill(); etiquetteME(c,txt,xm,petit?Y-h-48:Y-h-38,petit?44:46,{coul:'#d9480f'}); } }

FILMS['plus-9-19']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':6.48,'01-question':16.06,'01b-reponse':7.79,'02-commentaire':6.3,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tOiseaux0=m0('oiseaux'), tMarais0=m0('marais'), t65_0=m0('soixante-cinq');
  const mq=(w,k=1)=>mot('01-question',w,k), t19Q=mq('Dix-neuf'), tArriventQ=mq('arrivent'), tCombienQ=mq('Combien');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tA=mr('A'), t65R=mr('Soixante-cinq'), tPlusR=mr('plus'), t20R=mr('vingt'), t85R=mr('quatre-vingt-cinq'), tMoinsR=mr('moins'), t1R=mr('un'), t84R=mr('quatre-vingt-quatre'), tOiseauxR=mr('oiseaux');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t56C=mc('cinquante-six'), tPlusC=mc('plus'), t18C=mc('dix-huit'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;
  const X0=110, X1=950, Y=545;
  const POSES=[[150,410,1.15,1],[300,450,1.25,-1],[470,405,1.1,1],[640,455,1.3,-1],[820,415,1.15,1],[950,460,1.2,-1]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 56 + 18 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc42E(c,T,528,360,[['56',t56C,JA],['+',tPlusC,BL],['18',t18C,JA],['=',t18C+.4,BL],['?',t18C+.4,'#ff8787']],120,900);
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le marais, les oiseaux posés, Ti Margo aux jumelles */
      maraisFc42E(c,330);
      for(const [x,y,s,d] of POSES) oiseauPoseFc42E(c,x,y+Math.sin(T*1.5+x)*3,s,d);
      margoFc42E(c,120,330,1.35);
      if(T>=tOiseaux0){ bandeauFc42E(c,528,62,700,96); ligneFc42E(c,T,528,64,[['les oiseaux',tOiseaux0,BL],['du marais',tMarais0,JA]],58,660); }
      if(T>=t65_0) etiquetteME(c,'65 oiseaux',600,200,72,{z:zoom(T,t65_0,.45),coul:'#1864ab'});
      tab.maj(); return; }
    /* question et réponse : le haut = le marais (bande), le bas = la droite des nombres */
    maraisFc42E(c,250);
    for(const [x,s,d] of [[250,1,1],[370,1.05,-1],[490,.95,1]]) oiseauPoseFc42E(c,x,288+Math.sin(T*1.5+x)*3,s*.8,d);
    margoFc42E(c,110,325,.8);
    if(!enR){ /* le vol de 19 oiseaux arrive par la droite */
      const u=Math.min(1,entreE(T,t19Q,tArriventQ+.8)); const dx=(1-u)*500;
      if(T>=t19Q){ for(let i=0;i<7;i++){ const k=i-3; oiseauVolFc42E(c,830+dx+Math.abs(k)*44,150+k*20,1.05,T*2+i*.15); }
        etiquetteME(c,'+ 19 oiseaux',660,300,52,{z:zoom(T,t19Q,.45),coul:'#e67700'}); } }
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(60,340,940,350,26); c.fill();
    const marques=[[65,'65','#1864ab',q]]; if(enR){ marques.push([85,'85','#d9480f',t85R]); marques.push([84,'84','#2b8a3e',t84R]); }
    const xv=droiteFc42E(c,X0,X1,Y,62,88,marques,T,50,[84,85,170]);
    if(!enR){ if(T>=t19Q){ bandeauFc42E(c,528,62,640,96); ligneFc42E(c,T,528,64,[['65',t19Q,'#74c0fc'],['+',t19Q,BL],['19',t19Q,JA],['=',tCombienQ,BL],['?',tCombienQ,'#ff8787']],64,600); } }
    else { bondFc42E(c,xv,Y,65,85,entreE(T,tPlusR,t20R+.4),'+ 20',130,{pont:true}); bondFc42E(c,xv,Y,85,84,entreE(T,tMoinsR,t1R+.3),'− 1',38,{petit:true});
      if(T>=t65R) bandeauFc42E(c,528,62,760,96);
      ligneFc42E(c,T,528,64,[['65',t65R,'#74c0fc'],['+',tPlusR,'#ffa94d'],['20',t20R,'#ffa94d'],['−',tMoinsR,'#ffa94d'],['1',t1R,'#ffa94d'],['=',t84R,BL],['84',t84R,OK]],64,720);
      if(T>=t84R){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(218,632,620,48,24); c.fill(); ligneFc42E(c,T,528,656,[['65',t84R,BL],['+',t84R,BL],['19',t84R,JA],['=',t84R,BL],['84',t84R,OK],['oiseaux',tOiseauxR,BL]],42,580); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Dix-neuf oiseaux'),qd('arrivent. Combien'),qd(`d'oiseaux maintenant${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('65 + 20 − 1 = 84',[t65R,tPlusR,t20R,tMoinsR,t1R,t84R,t84R])];

  poserMiniature(outils,tCombienQ+.5,`65 + 19${NBSP}?`,ardoiseMini([['65 oiseaux','#ffd43b'],['+ 19'],['combien ?']]));
  return { clips,FIN,titre:'Les oiseaux migrateurs',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:0,tBon:tA-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['84',tq('A'),tq('quatre-vingt-quatre')],['85',tq('B'),tq('quatre-vingt-cinq')],['74',tq('C'),tq('soixante-quatorze')]],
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
      else if(T<com){ T>=t84R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
