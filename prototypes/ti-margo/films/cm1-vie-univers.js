/* ============================================================
   « Ta vie, à l'échelle de l'univers » (08/12/2026) : le SHORT primaire (CM → 6e) en dessin animé, ceinture jaune.
   Idée de Frédéric : une droite noire, un segment ROUGE de 0 à 100 ans sur 90 % de la largeur ; le temps recule
   (200 ans : la moitié, 1 000 ans : un dixième, 10 000 ans : un centième…) jusqu'à l'univers ; la vie n'est plus qu'une
   étincelle, puis plus rien ; on revient ; philosophie : « elle est courte, respecte-la et profite ».
   Voix validées par Frédéric le 08/12 (après la poésie) : manim/voix/vie-echelle-univers-primaire-short.json.
   Jumeaux Manim : collège (puissances de 10) et Terminale spé (logarithme), scripts à part.
   ============================================================ */
if(typeof filmSuiteCE2P!=='function'){ (function(){ for(const f of ['films/ce2-suite-paysage.js','films/cm1-suite.js']){ const x=new XMLHttpRequest(); x.open('GET',f,false); x.send();
  const s=document.createElement('script'); s.textContent=x.responseText; document.head.append(s); } })(); }

/* Les encres sur le papier clair */
const VU={papier:'#fdf6e3',encre:'#212529',rouge:'#e03131',bleu:'#1971c2',vert:'#2f9e44',gris:'#868e96',orange:'#f76707',mer:'#1c7ed6'};
const vuU=(T,t0,d)=>Math.max(0,Math.min(1,(T-t0)/d));
const vuL=u=>u*u*(3-2*u);
/* Une fraction empilée ; (x, y) = le milieu de la barre */
function vuFraction(c,num,den,x,y,t=80,coul=VU.bleu,z=1){ if(z<=0) return; const k=Math.min(1.15,z), s=t*k, larg=Math.max(String(num).length,String(den).length)*s*.62+s*.3;
  ecrire(c,String(num),x,y-s*.6,s,coul); ecrire(c,String(den),x,y+s*.66,s,coul);
  c.strokeStyle=coul; c.lineWidth=Math.max(4,s*.09); c.lineCap='round'; c.beginPath(); c.moveTo(x-larg/2,y); c.lineTo(x+larg/2,y); c.stroke(); c.lineCap='butt'; }
/* L'étincelle : un point orange qui brille ; a = son opacité */
function vuEtincelle(c,x,y,r,a=1,T=0){ if(a<=0||r<=0) return; c.save(); c.globalAlpha=a;
  for(let k=3;k>=1;k--){ c.fillStyle=`rgba(255,146,43,${.18})`; c.beginPath(); c.arc(x,y,r*(1+k*.9),0,7); c.fill(); }
  c.strokeStyle='rgba(247,103,7,.8)'; c.lineWidth=3; for(let k=0;k<4;k++){ const an=T*1.5+k*Math.PI/2; c.beginPath(); c.moveTo(x+Math.cos(an)*r*1.4,y+Math.sin(an)*r*1.4); c.lineTo(x+Math.cos(an)*r*2.6,y+Math.sin(an)*r*2.6); c.stroke(); }
  c.fillStyle=VU.rouge; c.beginPath(); c.arc(x,y,r,0,7); c.fill(); c.restore(); }
/* Les petits dessins des étapes, centrés en (x, y), taille s */
function vuFeu(c,x,y,s,T){ c.fillStyle='#8d5524'; c.fillRect(x-s*.6,y+s*.35,s*1.2,s*.16); c.fillRect(x-s*.5,y+s*.25,s,s*.12);
  const f=1+Math.sin(T*9)*.06; c.fillStyle='#ff922b'; c.beginPath(); c.moveTo(x-s*.45,y+s*.3); c.quadraticCurveTo(x-s*.5,y-s*.4*f,x,y-s*.85*f); c.quadraticCurveTo(x+s*.5,y-s*.4*f,x+s*.45,y+s*.3); c.closePath(); c.fill();
  c.fillStyle='#ffd43b'; c.beginPath(); c.moveTo(x-s*.22,y+s*.3); c.quadraticCurveTo(x-s*.25,y-s*.1,x,y-s*.45*f); c.quadraticCurveTo(x+s*.25,y-s*.1,x+s*.22,y+s*.3); c.closePath(); c.fill(); }
function vuVolcan(c,x,y,s,T){ c.fillStyle=VU.mer; c.fillRect(x-s*1.3,y+s*.3,s*2.6,s*.32);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.moveTo(x-s*1.05,y+s*.32); c.lineTo(x-s*.22,y-s*.55); c.lineTo(x+s*.22,y-s*.55); c.lineTo(x+s*1.05,y+s*.32); c.closePath(); c.fill();
  c.fillStyle='#2f9e44'; c.beginPath(); c.moveTo(x-s*1.05,y+s*.32); c.lineTo(x-s*.6,y-s*.05); c.lineTo(x-s*.2,y+s*.32); c.closePath(); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.moveTo(x-s*.22,y-s*.55); c.lineTo(x,y-s*.75-Math.sin(T*6)*s*.05); c.lineTo(x+s*.22,y-s*.55); c.closePath(); c.fill();
  c.fillStyle='rgba(134,142,150,.55)'; for(let k=0;k<3;k++){ const u=((T*.5+k/3)%1); c.beginPath(); c.arc(x+u*s*.5,y-s*.85-u*s*.6,s*(.12+u*.15),0,7); c.fill(); } }
function vuDino(c,x,y,s){ c.fillStyle='#69db7c'; c.strokeStyle='#2b8a3e'; c.lineWidth=4;
  c.beginPath(); c.ellipse(x,y+s*.1,s*.7,s*.36,0,0,7); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x+s*.45,y-s*.05); c.quadraticCurveTo(x+s*.95,y-s*.2,x+s*1.05,y+s*.25); c.lineTo(x+s*.95,y+s*.33); c.quadraticCurveTo(x+s*.8,y+s*.05,x+s*.5,y+s*.25); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(x-s*.6,y+s*.05); c.quadraticCurveTo(x-s*1.2,y+s*.1,x-s*1.35,y+s*.42); c.quadraticCurveTo(x-s*1.0,y+s*.32,x-s*.6,y+s*.32); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle=VU.encre; c.lineWidth=3; c.beginPath(); c.arc(x+s*.92,y+s*.16,s*.05,0,Math.PI); c.stroke();   /* l'œil fermé : il dort */
  ecrire(c,'z',x+s*1.05,y-s*.35,s*.28,VU.gris); ecrire(c,'z',x+s*1.25,y-s*.6,s*.36,VU.gris); }
function vuUnivers(c,x,y,s,T){ c.fillStyle='#1b1b3a'; c.beginPath(); c.roundRect(x-s*1.5,y-s*.85,s*3,s*1.7,24); c.fill();
  for(let k=0;k<26;k++){ const a=(k*137.5)%360, px=x-s*1.4+((k*97)%100)/100*s*2.8, py=y-s*.75+((k*61)%100)/100*s*1.5, b=.5+.5*Math.sin(T*3+k);
    c.fillStyle=`rgba(255,255,255,${.4+.6*b})`; c.beginPath(); c.arc(px,py,2+(k%3),0,7); c.fill(); }
  c.save(); c.translate(x,y); c.rotate(T*.3); for(let k=0;k<2;k++){ c.strokeStyle=k?'rgba(177,151,252,.9)':'rgba(116,192,252,.9)'; c.lineWidth=6; c.beginPath();
    for(let a=0;a<9;a+=.1){ const r=s*.06*a; const px=Math.cos(a+k*Math.PI)*r, py=Math.sin(a+k*Math.PI)*r*.6; a?c.lineTo(px,py):c.moveTo(px,py); } c.stroke(); } c.restore(); }
function vuSoleil(c,x,yH,s,u){ if(u<=0) return; const y=yH+s*(1-vuL(u))*1.1; c.save(); c.beginPath(); c.rect(0,0,2000,yH); c.clip();
  c.fillStyle='rgba(255,212,59,.25)'; c.beginPath(); c.arc(x,y,s*1.5,0,7); c.fill();
  c.fillStyle='#ffa94d'; c.beginPath(); c.arc(x,y,s,0,7); c.fill(); c.restore();
  c.strokeStyle=VU.encre; c.lineWidth=4; c.beginPath(); c.moveTo(x-s*3,yH); c.lineTo(x+s*3,yH); c.stroke(); }
const vuFrH=(n,d)=>`<span class="frE"><span>${n}</span><span class="den">${d}</span></span>`;

FILMS['ligne']=function(outils){
  const DUR={'00-garde':2.945,'01-ligne':9.185,'02-recule':5.935,'03-question':13.18,'03b-reponse':7.51,'04-zoom':20.5,'05-retour':8.56,'06-philosophie':15.375,'07-commentaire':5.555,'08-fin':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-garde':.6,'01-ligne':.8,'02-recule':.8,'03-question':6.4,'03b-reponse':.8,'04-zoom':.9,'05-retour':.8,'06-philosophie':1.4,'07-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [gar,lig,rec,q,r,zm,ret,phi,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['08-fin']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55,fond:VU.papier,bois:0x8a5a2b});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finCourteS();
  { const css=document.createElement('style'); css.textContent='#titre{font-size:70px;text-wrap:balance;} #echelle{top:270px!important;} .frE{display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:1;font-size:.74em;margin:-6px 0;} .frE .den{border-top:.09em solid currentColor;padding:0 .12em;} #carte .choix .frE{font-size:1.05em;margin:-10px 0;}'; document.head.append(css); }

  const m=(c,w,n=1)=>mot(c,w,n);
  const tZero=m('01-ligne','zéro'), tCent=m('01-ligne','cent'), tRires=m('01-ligne','rires'), tPas=m('01-ligne','pas'), tFois=m('01-ligne','fois');
  const tDeux=m('02-recule','Deux'), tMoitie=m('02-recule','moitié'), tMille=m('02-recule','Mille'), tDixieme=m('02-recule','dixième');
  const tC=m('03b-reponse','C'), tDixR=m('03b-reponse','dix'), tCentieme=m('03b-reponse','centième'), tPetite=m('03b-reponse','petite');
  const tSap=m('04-zoom','Trois'), tFeu=m('04-zoom','feu'), tMil=m('04-zoom','Trois',2), tReu=m('04-zoom','Réunion'), tDino=m('04-zoom','Soixante-six'),
        tTreize=m('04-zoom','Treize'), tUniv=m('04-zoom',"l'univers"), tEtin=m('04-zoom','étincelle'), tRien=m('04-zoom','rien');
  const tRev=m('05-retour','revient'), tGrandit=m('05-retour','grandit'), tRouge=m('05-retour','rouge'), tCentR=m('05-retour','cent');
  const tEtoiles=m('06-philosophie','étoiles'), tEtin1=m('06-philosophie','étincelle'), tTienne=m('06-philosophie','tienne'), tCourte=m('06-philosophie','courte'),
        tResp=m('06-philosophie','respecte-la'), tAutres=m('06-philosophie','autres'), tProfite=m('06-philosophie','profite'), tLever=m('06-philosophie','lever'), tSoleil=m('06-philosophie','soleil');
  const tCombien=m('07-commentaire','Combien'), tMilleC=m('07-commentaire','mille'), tRep=m('07-commentaire','Réponds');
  const finTitre=lig-.1, finR=fin('03b-reponse')+.3;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;

  /* L'étendue de la ligne (en années) : elle change quand la voix dit la nouvelle durée ; 100 ans = 90 % au départ */
  const S0=100/.9;
  const CLES=[[0,S0],[tDeux,200],[tMille,1000],[tDixR,1e4],[tSap,3e5],[tMil,3e6],[tDino,6.6e7],[tTreize,1.38e10],[tRev+.3,1.38e10],[tRev+.3+3.6,S0]];
  function etendue(T){ let s=CLES[0][1]; for(let i=1;i<CLES.length;i++){ const [t,v]=CLES[i], d=i===CLES.length-1?3.6:1.3;
      if(T>=t){ const u=vuL(vuU(T,t,d)); s=Math.exp(Math.log(s)+(Math.log(v)-Math.log(s))*u); } } return s; }
  /* Ce qu'on écrit au bout de la ligne, au moment où la voix le dit */
  const BOUTS=[[tCent,'100 ans'],[tDeux,'200 ans'],[tMille,'1 000 ans'],[tDixR,'10 000 ans'],[tSap,'300 000 ans'],[tMil,'3 millions d’années'],[tDino,'66 millions d’années'],[tTreize,'13,8 milliards d’années'],[tCentR,'100 ans']];
  const X0=70, X1=986, LW=X1-X0;

  function ligneDuTemps(c,T,y,{bout=true}={}){
    c.strokeStyle=VU.encre; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(X0,y); c.lineTo(X1,y); c.stroke();
    c.beginPath(); c.moveTo(X0,y-22); c.lineTo(X0,y+22); c.moveTo(X1,y-22); c.lineTo(X1,y+22); c.stroke(); c.lineCap='butt';
    if(T>=tZero) ecrire(c,'0',X0,y+62,48*zz(T,tZero),VU.encre);
    if(bout){ let lab=null, tl=0; for(const [t,s] of BOUTS) if(T>=t){ lab=s; tl=t; }
      if(lab) ecrire(c,lab,X1,y+62,(lab.length>12?40:48)*zz(T,tl),VU.encre,'right'); }
    /* la vie : un segment rouge, puis une étincelle, puis plus rien… puis elle revient */
    const S=etendue(T), L=LW*100/S;
    const eteinte=T>=tRien+.2&&T<tRev+.3, aR=T<tRien+.2?1:(T<tRev+.3?Math.max(0,1-vuU(T,tRien+.2,.6)):vuU(T,tRev+.3,.8));
    if(T>=lig+.2&&!(eteinte&&aR<=0)){
      const apparait=vuU(T,lig+.2,.8);
      if(L>=18){ c.save(); c.globalAlpha=aR; c.fillStyle=VU.rouge; c.beginPath(); c.roundRect(X0,y-13,L*apparait,26,8); c.fill(); c.restore(); }
      else { const rr=Math.max(4,Math.min(14,4+2.2*Math.log10(1e10/S))), xx=X0+Math.max(L,4)/2;
        if(L>3){ c.fillStyle=VU.rouge; c.fillRect(X0,y-13,L,26); }
        vuEtincelle(c,xx,y,T>=tGrandit&&T<tRouge+1?rr*(1+.8*vuL(vuU(T,tGrandit,.6))):rr,aR,T); }
    } }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* le défi : combien de vies de 100 ans dans 1 000 ans ? */
      ecrire(c,'Combien de vies',528,130,70*zz(T,tCombien),VU.encre); ecrire(c,'de 100 ans',528,225,70*zz(T,tCombien),VU.rouge);
      if(T>=tMilleC) ecrire(c,'dans 1 000 ans ?',528,320,70*zz(T,tMilleC),VU.encre);
      const n=T>=tMilleC?10:1; for(let k=0;k<n;k++) if(k===0||T>=tMilleC+.1*k){ c.fillStyle=k===0?VU.rouge:'rgba(224,49,49,.25)'; c.fillRect(X0+k*LW/10+3,460,LW/10-6,26); }
      c.strokeStyle=VU.encre; c.lineWidth=6; c.beginPath(); c.moveTo(X0,505); c.lineTo(X1,505); c.stroke();
      if(T>=tMilleC) ecrire(c,'?',528,415,64,VU.orange);
      if(T>=tRep) ecrire(c,'En commentaire !',528,610,62*zz(T,tRep),VU.vert);
      tab.maj(); return; }
    if(T>=phi){ /* la philosophie : le soleil se lève derrière la ligne de vie */
      vuSoleil(c,528,560,120,T>=tLever?vuU(T,tLever,1.4):0);
      c.fillStyle=VU.rouge; c.beginPath(); c.roundRect(X0+40,600,LW-80,26,8); c.fill(); ecrire(c,'100 ans',528,665,44,VU.rouge);
      if(T>=tEtin1&&T<tCourte){ vuEtincelle(c,528,200,22,1,T); ecrire(c,'Une étincelle…',528,330,64*zz(T,tEtin1),VU.orange); }
      if(T>=tTienne&&T<tCourte) ecrire(c,'c’est la tienne.',528,420,64*zz(T,tTienne),VU.encre);
      if(T>=tCourte) ecrire(c,'Elle est courte :',528,110,62*zz(T,tCourte),VU.encre);
      if(T>=tResp){ const z=zz(T,tResp); ecrire(c,'respecte-la,',528,200,62*z,VU.rouge); }
      if(T>=tAutres) ecrire(c,'la tienne et celle des autres.',528,280,44*zz(T,tAutres),VU.rouge);
      if(T>=tProfite) ecrire(c,'Profite de chaque jour !',528,380,62*zz(T,tProfite),VU.vert);
      tab.maj(); return; }
    if(T>=zm&&T<ret){ /* le grand voyage : les étapes, au-dessus de la ligne */
      const Y=200;
      if(T>=tTreize){ vuUnivers(c,528,Y-10,135,T); ecrire(c,'l’univers',528,Y+140,52*zz(T,tUniv),VU.encre); }
      else if(T>=tDino){ vuDino(c,528,Y,140); ecrire(c,'les dinosaures',528,Y+140,52*zz(T,tDino+.6),VU.encre); }
      else if(T>=tMil){ vuVolcan(c,528,Y+10,140,T); if(T>=tReu) ecrire(c,'La Réunion',528,Y+140,56*zz(T,tReu),VU.vert); }
      else { vuFeu(c,528,Y,130*zz(T,tSap),T); if(T>=tFeu-.8) ecrire(c,'les premiers humains',528,Y+140,52*zz(T,tFeu-.8),VU.encre); }
      ligneDuTemps(c,T,520);
      tab.maj(); return; }
    /* la ligne de vie : 100 ans, puis le temps recule (200 ans, 1 000, 10 000) ; et au retour */
    const y=T>=ret?470:430;
    if(T<rec){ const Lr=LW*.9;
      if(T>=tRires) ecrire(c,'des rires',X0+Lr*.17,y-85,58*zz(T,tRires),VU.encre);
      if(T>=tPas) ecrire(c,'des premiers pas',X0+Lr*.42,y-185,58*zz(T,tPas),VU.encre);
      if(T>=tFois) ecrire(c,'des premières fois',X0+Lr*.72,y-85,58*zz(T,tFois),VU.encre);
      if(T>=lig+2.3) ecrire(c,'ta vie',X0+Lr/2,y+66,58,VU.rouge); }
    if(T>=rec&&T<ret){
      if(T>=tMoitie&&T<tMille){ vuFraction(c,1,2,528,170,78,VU.bleu,zz(T,tMoitie)); ecrire(c,'la moitié',528,300,50,VU.bleu); }
      if(T>=tDixieme&&T<r){ vuFraction(c,1,10,528,170,78,VU.bleu,zz(T,tDixieme)); ecrire(c,'un dixième',528,300,50,VU.bleu); }
      if(T>=tCentieme){ vuFraction(c,1,100,528,170,78,VU.vert,zz(T,tCentieme)); ecrire(c,'un centième',528,300,50,VU.vert); }
      if(T>=tPetite) coche(c,830,150,.55); }
    if(T>=ret){ if(T>=tCentR) ecrire(c,'Ta vie entière',528,200,66*zz(T,tCentR),VU.rouge); }
    if(T>=finTitre) ligneDuTemps(c,T,y);
    tab.maj();
  }

  const qd=dit('03-question'), rd=dit('03b-reponse');
  qd('Question !'); const phraseQ=[qd('Dix mille ans :'),qd('quelle part de la ligne prend ta vie ?')];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause !')];
  rd('Réponse C !'); const rep=[rd('Cent ans dans dix mille ans :'),rd('un centième.'),rd('Ta vie devient toute petite.')];
  const tq=(w,n=1)=>m('03-question',w,n)-q;
  const choix=[[vuFrH(1,10),tq('A'),tq('dixième')],[vuFrH(1,5),tq('B'),tq('cinquième')],[vuFrH(1,100),tq('C'),tq('centième')]];

  const mini=`<svg width="330" height="250" viewBox="0 0 330 250"><rect x="6" y="6" width="318" height="238" rx="18" fill="#fdf6e3" stroke="#8a5a2b" stroke-width="12"/>`+
    `<line x1="30" y1="150" x2="300" y2="150" stroke="#212529" stroke-width="6"/><circle cx="40" cy="150" r="10" fill="#e03131"/><circle cx="40" cy="150" r="22" fill="rgba(255,146,43,.3)"/>`+
    `<text x="165" y="100" font-family="Segoe UI" font-weight="800" font-size="40" fill="#1b1b3a" text-anchor="middle">l’univers</text></svg>`;
  poserMiniature(outils,tEtin,'Ta vie<br>à l’échelle<br>de l’univers',mini);
  return { clips,FIN,titre:'Ta vie, à l’échelle de l’univers',ceinture:1,finTitre,groupes:[],finClip:'08-fin',
    cuts:[finTitre,q,finR,phi,com,f],
    question:{ qc:'03-question',rc:'03b-reponse',finR,cpt:fin('03-question')+.1,rebours:5,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,choix,
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=q&&T<finR) tiMargoCoteE();

      if(T<gar+1.4) g.salut(T-gar,1.4);
      else if(gros) g.ouvre();
      else if(T<rec) T<tCent?g.montre():g.fier();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<finR) T<tC?g.ouvre():g.pouce();
      else if(T<ret) T<tEtin?g.montre():g.oups();
      else if(T<phi) T<tRouge?g.ouvre():g.fier();
      else if(T<com) T<tProfite?g.ouvre():g.fier();
      else if(T<f) T<tRep?g.montre():g.pouce();
      else { T-f<2.35?g.ouvre():g.fier(); }

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
