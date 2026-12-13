/* ============================================================
   Série Ti Margo, fractions et calcul mental additif CE2 (lot 3 de la fin du CE2) — SHORT 44 : « Le relais » (micro ce2_calcul_dizaines_entieres), 13/12/2026.
   Voix (« go » du 12/12) : manim/voix/margo-fc-ce2-fois-dizaines-short.json.
   4 coureurs, 200 m chacun. Combien de mètres ? A 80, B 800, C 204 → B.
   Réponse : 4 × 2 = 8 ; 8 centaines = 800 ; 200 + 4 = 204 barré (ajouter au lieu de multiplier).
   Commentaire : 9 × 40 = ? Dessins propres à l'épisode (suffixe Fc44). Ceinture blanche.
   ============================================================ */

/* Une ligne écrite morceau par morceau : parts = [[texte, instant, couleur, barré], …], centrée en cx, réduite si plus large que maxW */
function ligneFc44E(c,T,cx,y,parts,taille,maxW=1000){ c.font=`800 ${taille}px "Segoe UI"`; const esp=taille*.3;
  let W=parts.reduce((a,[s])=>a+c.measureText(s).width,0)+esp*(parts.length-1); const k=W>maxW?maxW/W:1; taille*=k; W*=k;
  c.font=`800 ${taille}px "Segoe UI"`; let x=cx-W/2; const X=[];
  parts.forEach(([s,t,coul,barre])=>{ const w=c.measureText(s).width; X.push([x,x+w]); if(T>=t){ ecrire(c,s,x+w/2,y,taille,coul);
    if(barre&&T>=barre){ c.strokeStyle=coul; c.lineWidth=Math.max(5,taille*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-6,y); c.lineTo(x+w+6,y); c.stroke(); } } x+=w+esp*k; }); return X; }
/* Un bandeau sombre OPAQUE */
function bandeauFc44E(c,x,y,w,h){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,h/2); c.fill(); }
/* La droite des nombres de a à b graduée de 10 en 10 : marques = [[v, texte, couleur, instant, dy]] ; renvoie x(v) */
function droiteFc44E(c,X0,X1,Y,a,b,marques,T,taille=50){ const xv=v=>X0+(X1-X0)*(v-a)/(b-a); c.strokeStyle='#212529'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(X0-20,Y); c.lineTo(X1+20,Y); c.stroke();
  for(let v=Math.ceil(a/10)*10;v<=b;v+=10){ c.lineWidth=3; c.beginPath(); c.moveTo(xv(v),Y-10); c.lineTo(xv(v),Y+10); c.stroke(); }
  for(const [v,txt,coul,t,dy=0] of marques){ if(T<t) continue; const x=xv(v); c.lineWidth=5; c.beginPath(); c.moveTo(x,Y-18); c.lineTo(x,Y+18); c.stroke();
    if(dy){ c.lineWidth=2; c.beginPath(); c.moveTo(x,Y+20); c.lineTo(x,Y+20+dy); c.stroke(); }
    ecrire(c,txt,x,Y+50+dy,taille*Math.min(1.06,zoom(T,t,.4)),coul); }
  return xv; }
/* Un bond orange de va à vb, vers la droite ou vers la gauche (u = 0..1 tracé), étiquette au sommet */
function bondFc44E(c,xv,Y,va,vb,u,txt,h=80){ if(u<=0) return; u=Math.min(1,u); const xa=xv(va), xb=xv(vb), xm=(xa+xb)/2, sg=xb>xa?1:-1;
  c.strokeStyle='#f76707'; c.lineWidth=7; c.lineCap='round'; c.beginPath();
  for(let i=0;i<=40*u;i++){ const s=i/40, x=xa+(xb-xa)*s, y=Y-8-4*h*s*(1-s); i?c.lineTo(x,y):c.moveTo(x,y); } c.stroke();
  if(u>=1){ c.fillStyle='#f76707'; c.beginPath(); c.moveTo(xb,Y-8); c.lineTo(xb-16*sg,Y-26); c.lineTo(xb+4*sg,Y-28); c.closePath(); c.fill(); etiquetteME(c,txt,xm,Y-h-38,46,{coul:'#d9480f'}); } }

/* Le stade : ciel, tribune, piste rouge à couloirs (hPiste = haut de la piste) */
function stadeFc44E(c,hPiste=300){ c.fillStyle='#d0ebff'; c.fillRect(-200,-200,1456,hPiste+200);
  c.fillStyle='#adb5bd'; c.fillRect(-200,hPiste-150,1456,110); for(let x=-180;x<1250;x+=36){ c.fillStyle=['#fa5252','#4dabf7','#ffd43b','#69db7c'][Math.abs(Math.floor(x/36))%4]; c.beginPath(); c.arc(x,hPiste-110,10,0,7); c.arc(x+18,hPiste-74,10,0,7); c.fill(); }
  c.fillStyle='#8ce99a'; c.fillRect(-200,hPiste-40,1456,40); c.fillStyle='#e8590c'; c.fillRect(-200,hPiste,1456,1000);
  c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=4; for(let y=hPiste+60;y<hPiste+800;y+=80){ c.beginPath(); c.moveTo(-200,y); c.lineTo(1256,y); c.stroke(); } }
/* Ti Margo coureur (margouillat vert), maillot de couleur, témoin à la main (ph = 0..1 de la foulée) */
function coureurFc44E(c,x,yBas,s=1,maillot='#1c7ed6',ph=0,temoin=false){ c.save(); c.translate(x,yBas); c.scale(s,s); const a=Math.sin(ph*Math.PI*2)*.5;
  c.fillStyle='rgba(0,0,0,.15)'; c.beginPath(); c.ellipse(0,0,50,10,0,0,7); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=14; c.lineCap='round'; c.beginPath(); c.moveTo(-6,-60); c.lineTo(-6+Math.sin(a)*40,-4); c.moveTo(6,-60); c.lineTo(6-Math.sin(a)*40,-4); c.stroke();
  c.fillStyle=maillot; c.beginPath(); c.roundRect(-34,-150,68,96,22); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.roundRect(-20,-126,40,30,5); c.fill();
  c.strokeStyle='#69db7c'; c.lineWidth=12; c.beginPath(); c.moveTo(-28,-130); c.lineTo(-28-Math.cos(a)*30,-96+Math.sin(a)*20); c.moveTo(28,-130); c.lineTo(28+Math.cos(a)*30,-96-Math.sin(a)*20); c.stroke();
  if(temoin){ c.save(); c.translate(28+Math.cos(a)*30,-96-Math.sin(a)*20); c.rotate(-.6); c.fillStyle='#fab005'; c.beginPath(); c.roundRect(-8,-34,16,58,6); c.fill(); c.restore(); }
  c.fillStyle='#8ce99a'; c.beginPath(); c.ellipse(0,-182,40,34,0,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-15,-200,11,0,7); c.arc(15,-200,11,0,7); c.fill(); c.fillStyle='#1864ab'; c.beginPath(); c.arc(-13,-199,6,0,7); c.arc(17,-199,6,0,7); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=4; c.beginPath(); c.arc(0,-178,14,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
const MAILLOTS_FC44=['#1c7ed6','#e03131','#f59f00','#ae3ec9'];

FILMS['fois-dizaines']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.2,'01-question':13.16,'01b-reponse':11.235,'02-commentaire':5.645,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;}'; document.head.append(css);

  const m0=(w,k=1)=>mot('00-accroche',w,k), tJe0=m0('Je'), tRelais0=m0('relais'), tQuatre0=m0('quatre'), t200_0=m0('deux'), tMetres0=m0('mètres');
  const mq=(w,k=1)=>mot('01-question',w,k), tCombienQ=mq('Combien'), tEquipeQ=mq("l'équipe");
  const mr=(w,k=1)=>mot('01b-reponse',w,k), tB=mr('B'), t4R=mr('Quatre'), tFoisR=mr('fois'), t2R=mr('deux'), t8R=mr('huit'), t8R2=mr('huit',2), tCentainesR=mr('centaines'), t800R=mr('huit',3), tMetresR=mr('mètres'),
    t204R=mr('Deux',2), tAjouterR=mr('ajouter'), tLieuR=mr('lieu'), tMultR=mr('multiplier');
  const mc=(w,k=1)=>mot('02-commentaire',w,k), tToiC=mc('toi'), t9C=mc('neuf'), tFoisC=mc('fois'), t40C=mc('quarante'), tReponds=mc('Réponds');
  const finTitre=tJe0-.08;
  const BL=CRAIE.blanc, JA=CRAIE.jaune, OK=CRAIE.ok;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : 9 × 40 = ? */
      c.fillStyle='#1f3b2c'; c.fillRect(-200,-200,1456,1120);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,528,90,58,{z:zoom(T,tToiC,.45),coul:'#e67700'});
      ligneFc44E(c,T,528,360,[['9',t9C,JA],['×',tFoisC,BL],['40',t40C,JA],['=',t40C+.4,BL],['?',t40C+.4,'#ff8787']],120,900);
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : le stade, Ti Margo et le témoin, puis l'équipe de 4 */
      stadeFc44E(c,300);
      if(T<tQuatre0) coureurFc44E(c,300,560,1.6,MAILLOTS_FC44[0],T*1.2,true);
      else for(let i=0;i<4;i++){ coureurFc44E(c,170+i*240,560,1.15,MAILLOTS_FC44[i],T*1.2+i*.25,i===0); if(T>=t200_0) etiquetteME(c,'200 m',170+i*240,600,50,{z:zoom(T,t200_0,.45),coul:'#1864ab'}); }
      if(T>=tRelais0){ bandeauFc44E(c,528,62,520,96); ligneFc44E(c,T,528,64,[['le relais',tRelais0,BL]],58,480); }
      if(T>=tQuatre0) etiquetteME(c,'4 coureurs',528,200,64,{z:zoom(T,tQuatre0,.45),coul:'#e67700'});
      tab.maj(); return; }
    /* question et réponse : le haut = la piste et les 4 coureurs, le bas = les calculs */
    stadeFc44E(c,200);
    for(let i=0;i<4;i++){ coureurFc44E(c,170+i*240,322,.55,MAILLOTS_FC44[i],T*1.2+i*.25,i===0); etiquetteME(c,'200 m',170+i*240,152,34,{coul:'#1864ab'}); }
    c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(60,340,940,350,26); c.fill();
    if(!enR){ bandeauFc44E(c,528,62,600,96); ligneFc44E(c,T,528,64,[['4',q,'#74c0fc'],['×',q,BL],['200',q,JA],['=',tCombienQ,BL],['?',tCombienQ,'#ff8787']],64,560);
      if(T>=tEquipeQ) etiquetteME(c,'toute l’équipe',528,495,64,{z:zoom(T,tEquipeQ,.45),coul:'#c2255c'}); }
    else {
      bandeauFc44E(c,528,62,640,96); ligneFc44E(c,T,528,64,[['4',r,'#74c0fc'],['×',r,BL],['200',r,JA],['=',t800R,BL],['800',t800R,OK]],64,600);
      ligneFc44E(c,T,528,400,[['4',t4R,'#1864ab'],['×',tFoisR,'#212529'],['2',t2R,'#1864ab'],['=',t8R,'#212529'],['8',t8R,'#d9480f']],80,800);
      ligneFc44E(c,T,528,492,[['8 centaines',t8R2,'#d9480f'],['=',t800R,'#212529'],['800',t800R,'#2b8a3e']],72,860);
      if(T>=t204R) ligneFc44E(c,T,528,580,[['200 + 4 = 204',t204R,'#e03131',tAjouterR],['au lieu de ×',tLieuR,'#495057']],54,860);
      if(T>=tMetresR){ c.fillStyle='#343a40'; c.beginPath(); c.roundRect(318,632,420,48,24); c.fill(); ligneFc44E(c,T,528,656,[['800 mètres',tMetresR,OK]],42,380); } }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[qd('Combien de mètres'),qd('court toute'),qd(`l'équipe${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const tq=(w,k=1)=>mot('01-question',w,k)-q;
  const rep=[phraseE('4 × 200 = 800',[t4R,tFoisR,t2R,t800R,t800R])];

  poserMiniature(outils,tCombienQ+.5,`4 × 200${NBSP}?`,ardoiseMini([['4 coureurs','#ffd43b'],['200 m chacun'],['en tout ?']]));
  return { clips,FIN,titre:'Le relais',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['80',tq('A'),tq('quatre-vingts')],['800',tq('B'),tq('huit')],['204',tq('C'),tq('deux')]],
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
      else if(T<com){ T>=t800R?g.fier():g.montre(); }
      else if(T<f){ T<tReponds?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
