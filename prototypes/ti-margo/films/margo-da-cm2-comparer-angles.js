/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 83 : « Le héron et l'oisillon » (micro angle_comparer_sans_mesure), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-comparer-angles-short.json.
   Au bord d'un étang : le héron a un très long bec à peine ouvert (14°), l'oisillon ouvre son petit bec tout grand (60°).
   Quel bec forme le plus grand angle ? A le héron, B égaux, C l'oisillon → C (la longueur ne compte pas) ; l'oisillon reçoit une graine.
   À toi : si je prolonge les côtés d'un angle avec ma règle, l'angle grandit-il ? Ceinture blanche. Suffixe DA83.
   ============================================================ */

const radDA83=d=>d*Math.PI/180, versDA83=(S,a,L)=>[S[0]+L*Math.cos(radDA83(a)),S[1]-L*Math.sin(radDA83(a))];
function etiqDA83(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
function arcDA83(c,S,a1,a2,r,{lueur=0}={}){ const t1=-radDA83(a1), t2=-radDA83(a2); let d=t2-t1; while(d>Math.PI) d-=2*Math.PI; while(d<-Math.PI) d+=2*Math.PI;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r*1.45,t1,t1+d,d<0); c.closePath(); c.fill(); }
  c.fillStyle='rgba(255,192,120,.65)'; c.beginPath(); c.moveTo(...S); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.closePath(); c.fill(); c.strokeStyle='#f08c00'; c.lineWidth=7; c.beginPath(); c.arc(S[0],S[1],r,t1,t1+d,d<0); c.stroke(); }
/* L'étang : ciel, eau, roseaux, la berge */
function etangDA83(c,T){ const g=c.createLinearGradient(0,0,0,460); g.addColorStop(0,'#a5d8ff'); g.addColorStop(1,'#e7f5ff'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  c.fillStyle='#74c0fc'; c.fillRect(0,470,1056,250); c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=4; for(let k=0;k<7;k++){ const x=(k*170+T*20)%1100-40, y=520+(k*53)%170; c.beginPath(); c.moveTo(x,y); c.lineTo(x+60,y); c.stroke(); }
  c.fillStyle='#8ce99a'; c.beginPath(); c.moveTo(0,470); c.lineTo(360,470); c.quadraticCurveTo(300,520,0,540); c.closePath(); c.fill();
  c.strokeStyle='#2b8a3e'; c.lineWidth=7; c.lineCap='round'; for(const x of [920,950,985,1015]){ c.beginPath(); c.moveTo(x,560); c.quadraticCurveTo(x+8,420,x-4+Math.sin(T+x)*6,330); c.stroke(); c.fillStyle='#8a5a2b'; c.beginPath(); c.ellipse(x-4+Math.sin(T+x)*6,345,9,26,0,0,7); c.fill(); } }
/* LE BEC : deux mandibules droites qui partent de B (la base du bec) vers a ± ouv / 2, longues de L ; coul = couleur du bec */
function becDA83(c,B,a,ouv,L,{coul='#fab005',bord='#a35d00',ep=.16,gorge=null}={}){ const h1=a+ouv/2, h2=a-ouv/2;
  if(gorge){ c.fillStyle=gorge; c.beginPath(); c.moveTo(...B); c.lineTo(...versDA83(B,h1,L*.85)); c.lineTo(...versDA83(B,h2,L*.85)); c.closePath(); c.fill(); }
  for(const [h,sg] of [[h1,1],[h2,-1]]){ const P=versDA83(B,h,L), n=versDA83([0,0],h+90*sg,L*ep); c.fillStyle=coul; c.strokeStyle=bord; c.lineWidth=4; c.lineJoin='round';
    c.beginPath(); c.moveTo(...B); c.lineTo(...P); c.lineTo(B[0]+n[0],B[1]+n[1]); c.closePath(); c.fill(); c.stroke(); } }
/* LE HÉRON (gris, long cou, aigrette noire) : B = la base du bec, le bec pointe vers la gauche (180°) ; s = échelle ; jambes jusqu'à yPieds (null = pas de corps) */
function heronDA83(c,B,s,ouv,{L=260,yPieds=null}={}){ c.save(); c.lineCap='round'; c.lineJoin='round'; const G='#adb5bd', GF='#495057';
  const tete=[B[0]+44*s,B[1]-6*s];
  if(yPieds!==null){ const cou=[tete[0]+20*s,tete[1]+40*s], corps=[tete[0]+90*s,tete[1]+250*s];
    c.strokeStyle='#e8590c'; c.lineWidth=7*s; for(const d of [-14,14]){ c.beginPath(); c.moveTo(corps[0]+d*s,corps[1]+40*s); c.lineTo(corps[0]+d*s+6*s,yPieds); c.lineTo(corps[0]+d*s-22*s,yPieds); c.stroke(); }
    c.fillStyle=G; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.ellipse(corps[0],corps[1],95*s,52*s,-.35,0,7); c.fill(); c.stroke();
    c.fillStyle='#868e96'; c.beginPath(); c.ellipse(corps[0]+30*s,corps[1]-10*s,70*s,34*s,-.35,0,7); c.fill();
    c.strokeStyle=GF; c.lineWidth=30*s+4; c.beginPath(); c.moveTo(...cou); c.bezierCurveTo(cou[0]+70*s,cou[1]+40*s,corps[0]-110*s,corps[1]-110*s,corps[0]-50*s,corps[1]-20*s); c.stroke();
    c.strokeStyle='#f1f3f5'; c.lineWidth=30*s; c.stroke(); }
  else { c.strokeStyle=GF; c.lineWidth=34*s+4; c.beginPath(); c.moveTo(...tete); c.bezierCurveTo(tete[0]+60*s,tete[1]+90*s,tete[0]+10*s,tete[1]+180*s,tete[0]+80*s,tete[1]+320*s); c.stroke(); c.strokeStyle='#f1f3f5'; c.lineWidth=34*s; c.stroke(); }
  becDA83(c,B,180,ouv,L*s,{coul:'#fcc419',bord:'#a35d00',ep:.07});
  c.fillStyle='#f1f3f5'; c.strokeStyle=GF; c.lineWidth=4; c.beginPath(); c.ellipse(...tete,52*s,40*s,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#212529'; c.lineWidth=12*s; c.beginPath(); c.moveTo(tete[0]-10*s,tete[1]-26*s); c.quadraticCurveTo(tete[0]+60*s,tete[1]-46*s,tete[0]+110*s,tete[1]-10*s); c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(tete[0]-12*s,tete[1]-6*s,11*s,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(tete[0]-15*s,tete[1]-6*s,6*s,0,7); c.fill();
  c.restore(); return tete; }
/* L'OISILLON dans son nid : B = la base de son bec, le bec ouvert vers « a » (degrés), ouvert de « ouv » ; s = échelle */
function oisillonDA83(c,B,s,a,ouv,{L=110}={}){ c.save(); const corps=[B[0]+30*s,B[1]+80*s];
  c.fillStyle='#a0693a'; c.strokeStyle='#6b3e1f'; c.lineWidth=5; c.beginPath(); c.ellipse(corps[0],corps[1]+70*s,150*s,56*s,0,0,7); c.fill(); c.stroke();
  c.strokeStyle='#6b3e1f'; c.lineWidth=4; for(let k=0;k<9;k++){ c.beginPath(); c.moveTo(corps[0]-140*s+k*32*s,corps[1]+40*s); c.lineTo(corps[0]-120*s+k*32*s,corps[1]+110*s); c.stroke(); }
  c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.ellipse(...corps,70*s,64*s,0,0,7); c.fill(); c.stroke();
  c.fillStyle='#ced4da'; for(const d of [-1,1]){ c.beginPath(); c.ellipse(corps[0]+d*54*s,corps[1]+10*s,22*s,40*s,d*.4,0,7); c.fill(); }
  c.fillStyle='#e9ecef'; c.strokeStyle='#868e96'; c.beginPath(); c.arc(B[0]+30*s,B[1]+10*s,46*s,0,7); c.fill(); c.stroke();
  c.fillStyle='#495057'; for(const d of [-12,8]){ c.beginPath(); c.moveTo(B[0]+30*s+d*s,B[1]-30*s); c.lineTo(B[0]+36*s+d*s,B[1]-56*s); c.lineTo(B[0]+42*s+d*s,B[1]-30*s); c.fill(); }
  becDA83(c,B,a,ouv,L*s,{coul:'#ffd43b',bord:'#e67700',ep:.22,gorge:'#e03131'});
  c.fillStyle='#212529'; c.beginPath(); c.arc(B[0]+44*s,B[1]-4*s,8*s,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(B[0]+46*s,B[1]-7*s,3*s,0,7); c.fill();
  c.restore(); }
/* Un cadre arrondi qui découpe une vue rapprochée */
function vueDA83(c,x,y,w,h,dessin,{fond='#e7f5ff'}={}){ c.save(); c.fillStyle='rgba(0,0,0,.2)'; c.beginPath(); c.roundRect(x+8,y+8,w,h,26); c.fill(); c.beginPath(); c.roundRect(x,y,w,h,26); c.fillStyle=fond; c.fill(); c.save(); c.clip(); dessin(c); c.restore();
  c.strokeStyle='#495057'; c.lineWidth=6; c.beginPath(); c.roundRect(x,y,w,h,26); c.stroke(); c.restore(); }

FILMS['comparer-angles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':8.88,'01-question':14.12,'01b-reponse':10.635,'02-commentaire':8.02,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['comparer-angles'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:46px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Ce')-.08;
  const OH=14, OO=60;   /* l'ouverture du bec du héron et celle du bec de l'oisillon (degrés) */

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA83(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ /* à toi : on prolonge les côtés d'un angle avec la règle */
      c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720); et(mc('toi'),`À toi${NBSP}!`,528,66,50,ORANGE);
      const S=[200,560], a1=0, a2=38, Lc=260, ext=entreE(T,mc('prolonge')-.2,mc('règle')+.6), Lx=Lc+400*ext;
      if(T>=mc('angle')) arcDA83(c,S,a1,a2,110);
      c.strokeStyle='#212529'; c.lineWidth=10; c.lineCap='round'; for(const a of [a1,a2]){ c.beginPath(); c.moveTo(...S); c.lineTo(...versDA83(S,a,Lc)); c.stroke(); }
      if(ext>0){ c.setLineDash([16,12]); c.strokeStyle='#1c7ed6'; for(const a of [a1,a2]){ c.beginPath(); c.moveTo(...versDA83(S,a,Lc)); c.lineTo(...versDA83(S,a,Lx)); c.stroke(); } c.setLineDash([]);
        /* la règle, posée le long du côté qui monte */
        const P=versDA83(S,a2,Lc-40); c.save(); c.translate(...P); c.rotate(-radDA83(a2)); c.fillStyle='rgba(255,236,153,.92)'; c.strokeStyle='#e67700'; c.lineWidth=4; c.fillRect(0,8,400*Math.min(1,ext*1.2),56); c.strokeRect(0,8,400*Math.min(1,ext*1.2),56);
        c.strokeStyle='#a35d00'; c.lineWidth=2; for(let k=10;k<400*Math.min(1,ext*1.2);k+=20){ c.beginPath(); c.moveTo(k,8); c.lineTo(k,k%100===10?36:24); c.stroke(); } c.restore(); }
      c.fillStyle='#212529'; c.beginPath(); c.arc(...S,11,0,7); c.fill();
      et(mc('grandit'),`l'angle grandit${NBSP}?`,690,636,50,ROSE,{lueur:1});   /* halo loin du bas */
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ /* l'accroche : l'étang, le héron à droite, l'oisillon dans son nid à gauche */
      etangDA83(c,T); c.strokeStyle='#6b3e1f'; c.lineWidth=22; c.lineCap='round'; c.beginPath(); c.moveTo(-20,470); c.quadraticCurveTo(120,440,330,450); c.stroke();
      const oo=T<m0('ouvre')-.2?6:6+(OO-6)*douxE(entreE(T,m0('ouvre')-.2,m0('grand')+.2));
      oisillonDA83(c,[190,300],1,115,oo); if(T>=m0('grand')) arcDA83(c,[190,300],115-oo/2,115+oo/2,62);
      const tete=heronDA83(c,[660,180],.9,OH,{L:300,yPieds:600}); if(T>=m0('ouvert')) arcDA83(c,[660,180],180-OH/2,180+OH/2,150);
      et(m0('héron'),'un héron',830,70,50,'#495057'); et(m0('long'),'un très long bec',483,262,40,BLEU);   /* loin de la tête de l'oisillon et du cou du héron */
      et(m0('oisillon'),'un oisillon',200,90,48,'#a35d00'); et(m0('grand'),'grand ouvert !',235,560,46,ORANGE);
      tab.maj(); return; }
    /* la question : les deux becs côte à côte, en vue rapprochée, un arc dans chacun */
    const lH=enR&&T>=mr('héron')&&T<mr('compte')?1:0, lO=enR&&T>=mr('ouvert')&&T<mr('Le',2)?1:0;
    vueDA83(c,30,30,490,480,c2=>{ heronDA83(c2,[330,270],1.1,OH,{L:240}); arcDA83(c2,[330,270],180-OH/2,180+OH/2,170,{lueur:lH}); });
    vueDA83(c,536,30,486,480,c2=>{ c2.fillStyle='#d3f9d8'; c2.fillRect(536,30,486,480);   /* vues à 26 du cadre, ombre comprise */ oisillonDA83(c2,[760,300],1.35,115,OO,{L:120}); arcDA83(c2,[760,300],115-OO/2,115+OO/2,95,{lueur:lO||(enR&&T>=mr('grand')&&T<mr('Le',2))?1:0});
      if(enR&&T>=mr('ouvert')){ /* la graine tombe dans le bec grand ouvert, puis y reste */ const u=douxE(entreE(T,mr('ouvert'),mr('ouvert')+1.2)), G=versDA83([760,300],115,195*(1-u)+45);
        c2.fillStyle='#c58b3a'; c2.strokeStyle='#6b3e1f'; c2.lineWidth=3; c2.beginPath(); c2.ellipse(G[0],G[1],18,11,-.4,0,7); c2.fill(); c2.stroke(); c2.fillStyle='rgba(255,255,255,.55)'; c2.beginPath(); c2.ellipse(G[0]-5,G[1]-3,6,3,-.4,0,7); c2.fill(); } });
    et(q+.3,'le héron',275,562,44,'#495057'); et(q+.3,"l'oisillon",779,562,44,'#a35d00');
    if(!enR){ tab.maj(); return; }
    et(mr('ouvert'),'plus ouvert',779,656,44,VERT);
    et(mr('long'),'plus long',275,656,44,ROUGE);
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Quel'); const phraseQ=[qd('Quel bec forme'),qd(`le plus grand angle${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd.jusque('Le'); const rep=[rd("Le bec de l'oisillon"),rd('est plus ouvert.')];
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#a5d8ff"/>`+
    `<path d="M150 90 L20 80 L150 100Z" fill="#fcc419" stroke="#a35d00" stroke-width="4"/><circle cx="170" cy="92" r="26" fill="#f1f3f5" stroke="#495057" stroke-width="4"/>`+
    `<path d="M250 190 L215 120 L250 175 L300 140Z" fill="#ffd43b" stroke="#e67700" stroke-width="4"/><circle cx="268" cy="196" r="24" fill="#e9ecef" stroke="#868e96" stroke-width="4"/></svg>`;
  poserMiniature(outils,q-.3,'Quel bec,<br>le plus grand<br>angle&nbsp;?',miniC);
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Le héron et l'oisillon",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:lettre('01b-reponse','C')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',['le bec du héron','les deux<br>sont égaux',"le bec<br>de l'oisillon"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','C'),'C !']],reponse:rep,suite:[] },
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
      else if(T<com){ T>=mr('grand')?g.fier():g.montre(); }
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
