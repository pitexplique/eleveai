/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 40 : « Le 1 000 mètres de natation » (micro ce2_complements), 12/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-complements-short.json.
   Je dois nager 1 000 m ; j'ai nagé 750 m. Combien me reste-t-il ? A 350, B 150, C 250 → C.
   Réponse sur la droite des nombres, bonds orange : 750 + 50 = 800 ; + 200 = 1 000 ; il me reste 250 m.
   Commentaire : 380 + ? = 1 000. Dessins propres à l'épisode (suffixe Fc40). NBSP dans « 1 000 ». Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur], …], centrée en cx, réduite si plus large que maxW */
function ligneFc40E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t) ecrire(c,s,x+w/2,y,taille,coul); x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc40E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* La piscine : eau, lignes d'eau, plots de départ, bord */
function piscineFc40E(c){ c.fillStyle='#e9ecef'; c.fillRect(-200,-200,1456,1120);
  c.fillStyle='#4dabf7'; c.fillRect(40,110,980,260);
  c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=3; for(let x=60;x<1020;x+=70){ c.beginPath(); c.moveTo(x,120); c.quadraticCurveTo(x+18,128,x+36,120); c.stroke(); }
  for(const y of [180,300]){ for(let x=40;x<1020;x+=24){ c.fillStyle=(Math.floor(x/24)%2)?'#fa5252':'#f8f9fa'; c.beginPath(); c.arc(x+12,y,8,0,7); c.fill(); } }
  c.fillStyle='#868e96'; c.fillRect(20,110,22,260); c.fillRect(1018,110,22,260); }
/* Le nageur : Ti Margo en bonnet et lunettes, bras en crawl (phase = 0..1) */
function nageurFc40E(c,x,y,phase=0,s=1){ c.save(); c.translate(x,y); c.scale(s,s);
  c.fillStyle='rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(-70,6,60,14,0,0,7); c.fill();
  c.fillStyle='#69db7c'; c.beginPath(); c.ellipse(-30,8,60,18,0,0,7); c.fill();
  const a=phase*Math.PI*2; c.strokeStyle='#69db7c'; c.lineWidth=14; c.lineCap='round';
  c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a)*48+10,-Math.abs(Math.sin(a))*46); c.stroke();
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(34,-4,32,26,0,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.ellipse(26,-14,30,18,0,Math.PI,2*Math.PI); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(44,-6,9,0,7); c.fill(); c.fillStyle='#74c0fc'; c.beginPath(); c.arc(44,-6,6,0,7); c.fill();
  c.restore(); }
/* La droite des nombres de 0 à 1 000 : x(v) */
function droiteFc40E(c,X0,X1,Y,marques,T,V0=700){ c.strokeStyle='#212529'; c.lineWidth=6; c.beginPath(); c.moveTo(X0-60,Y); c.lineTo(X1,Y); c.stroke();
  c.setLineDash([10,12]); c.beginPath(); c.moveTo(X0-60,Y); c.lineTo(X0-110,Y); c.stroke(); c.setLineDash([]);
  for(const [v,txt,coul,t,taille] of marques){ if(T<t) continue; const x=X0+(X1-X0)*(v-V0)/(1000-V0); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-16); c.lineTo(x,Y+16); c.stroke(); ecrire(c,txt,x,Y+50,taille||44,coul); } }
/* Un bond orange au-dessus de la droite, de a à b (u = 0..1 tracé), étiquette au sommet */
function bondFc40E(c,X0,X1,Y,a,b,u,txt,h=90,V0=700){ if(u<=0) return; u=Math.min(1,u); const xa=X0+(X1-X0)*(a-V0)/(1000-V0), xb=X0+(X1-X0)*(b-V0)/(1000-V0), xm=(xa+xb)/2;
  c.strokeStyle='#f76707'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16,Y-28); c.lineTo(xb+6,Y-30); c.closePath(); c.fill();
    etiquetteME(c,txt,xm,Y-h-40,44,{coul:'#d9480f'}); } }

FILMS['complements']=function(outils){
  const NBSP='\u00a0', MILLE=`1${NBSP}000`;
  const DUR={'00-accroche':4.545,'01-question':17.615,'01b-reponse':10.25,'02-commentaire':7.37,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:56px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tAuj0=m0("Aujourd'hui"), tNager0=m0('nager'), tMille0=m0('mille'), tMetres0=m0('mètres');
  const mq=(w,k=1)=>mot('01-question',w,k), tNageQ=mq('nagé'), t750Q=mq('cinquante'), tCombienQ=mq('Combien'), tResteQ=mq('reste-t-il');
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tC=mr('C'), tSeptR=mr('Sept'), tPlusR=mr('plus'), t50R=mr('cinquante',2), tHuitR=mr('huit'), tPlusR2=mr('plus',2), tDeuxR=mr('deux'), tMilleR=mr('mille'),
    tResteR=mr('reste'), t250R=mr('deux',2), tMetresR=mr('mètres');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), tAjouterC=mc('ajouter'), tTroisC=mc('trois'), tMilleC=mc('mille'), tReponds=mc('Réponds');
  const finTitre=tAuj0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;
  const X0=110, X1=950, Y=520, V0=700, xv=v=>X0+(X1-X0)*(v-V0)/(1000-V0);

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 380 + ? = 1 000 */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc40E(c,T,528,360,[['380',tTroisC,JA],['+',tAjouterC+.1,BL],['?',tAjouterC+.1,'#ff8787'],['=',tMilleC,BL],[MILLE,tMilleC,OK]],100,900);
      tab.maj(); return; }
    piscineFc40E(c);
    const enQ=T>=q, enR=T>=r;
    /* le nageur avance : de 0 à 750 pendant la question */
    const v=!enQ?0:enR?750:750*douxE(entreE(T,tNageQ-.3,t750Q+.6));
    nageurFc40E(c,90+(830)*v/1000,240,(T*.8)%1,1.3);
    /* la droite des nombres */
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(50,385,960,225,26); c.fill();
    const marques=[[1000,MILLE,'#2b8a3e',tMille0,50]];
    if(enQ) marques.push([750,'750','#1864ab',t750Q,50]);
    if(enR&&T>=tHuitR) marques.push([800,'800','#d9480f',tHuitR,50]);
    droiteFc40E(c,X0,X1,Y,marques.map(([a,b,col,t,s])=>[a,b,col||'#212529',t,s]),T);
    if(enQ&&!enR){ c.strokeStyle='rgba(28,126,214,.55)'; c.lineWidth=14; c.beginPath(); c.moveTo(X0-60,Y); c.lineTo(xv(Math.max(V0,v)),Y); c.stroke();
      if(T>=tCombienQ){ c.strokeStyle='rgba(194,37,92,.7)'; c.lineWidth=14; c.beginPath(); c.moveTo(xv(750),Y); c.lineTo(xv(1000),Y); c.stroke(); etiquetteME(c,'? m',xv(875),Y-70,48,{z:zoom(T,tCombienQ,.45),coul:'#c2255c',lueur:1}); } }
    if(enR){ bondFc40E(c,X0,X1,Y,750,800,entreE(T,tPlusR,t50R+.3),'+ 50',60); bondFc40E(c,X0,X1,Y,800,1000,entreE(T,tPlusR2,tDeuxR+.4),'+ 200',70); }
    /* le haut */
    if(!enQ){ if(T>=tNager0){ bandeauFc40E(c,528,58,600,96); ligneFc40E(c,T,528,60,[['nager',tNager0,BL],[MILLE,tMille0,JA],['m',tMetres0,BL]],60,560); } }
    else if(!enR){ bandeauFc40E(c,528,58,600,96); ligneFc40E(c,T,528,60,[['déjà',q,BL],['750',t750Q,'#74c0fc'],['m',t750Q,BL]],60,560); }
    else { if(T>=tSeptR) bandeauFc40E(c,528,58,700,96);
      if(T<tResteR) ligneFc40E(c,T,528,60,[['750',tSeptR,'#74c0fc'],['+',tPlusR,'#ffa94d'],['50',t50R,'#ffa94d'],['+',tPlusR2,'#ffa94d'],['200',tDeuxR,'#ffa94d'],['=',tMilleR,BL],[MILLE,tMilleR,OK]],58,670);
      else ligneFc40E(c,T,528,60,[['il me reste',tResteR,BL],['250',t250R,OK],['m',tMetresR,BL]],58,640);
      if(T>=t250R){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(258,620,540,90,40); c.fill(); ligneFc40E(c,T,528,666,[['50',t250R,'#ffa94d'],['+',t250R,BL],['200',t250R,'#ffa94d'],['=',t250R,BL],['250',t250R,OK]],56,500); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd("J'ai déjà nagé"),qd('sept cent cinquante mètres.'),qd('Combien de mètres'),qd(`me reste-t-il${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('il me reste 250 m',[tResteR,tResteR,tResteR,t250R,tMetresR])];

  poserMiniature(outils,tCombienQ+.5,`Combien<br>de mètres${NBSP}?`,ardoiseMini([[`${MILLE} m`,'#ffd43b'],['déjà 750 m'],['reste ?']]));
  return { clips,FIN,titre:`Le ${MILLE} mètres de natation`,ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[[`350${NBSP}m`,tq('A'),tq('cinquante',2)],[`150${NBSP}m`,tq('B'),tq('cinquante',3)],[`250${NBSP}m`,tq('C'),tq('cinquante',4)]],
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
      else if(T<com){ T>=tMilleR?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
