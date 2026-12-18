/* ============================================================
   Série Ti Margo, droites et angles CM2 (lot 9 de la fin du CM2) — SHORT 82 : « La Grande Ourse » (micro angle_notation), 18/12/2026.
   Voix (« Go avec 2 retouches » du 17/12) : manim/voix/margo-da-cm2-nommer-angle-short.json.
   La nuit ; Ti Margo, couché dans l'herbe, montre la Grande Ourse (une casserole) ; trois étoiles s'appellent D, M, P.
   L'angle DMP (trois lettres et un chapeau) : quelle étoile est le sommet ? A D, B M, C P → B (la lettre du milieu). À toi : un autre nom de DMP.
   Lettres des points ≥ 30 px, hors des traits. Ceinture blanche. Suffixe DA82.
   ============================================================ */

const radDA82=d=>d*Math.PI/180;
function etiqDA82(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length; c.save();
  c.font=`800 ${taille}px "Segoe UI"`; const W0=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  c.font=`800 ${taille}px "Segoe UI"`; const w=Math.max(...l.map(s=>c.measureText(s).width))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  c.fillStyle=coul; c.textAlign='center'; c.textBaseline='middle'; l.forEach((s,i)=>c.fillText(s,x,y+(i-(n-1)/2)*pas+taille*.04)); c.restore(); }
/* Le NOM D'UN ANGLE (dessin partagé du lot 9) : trois lettres + un chapeau qui couvre les trois lettres, pointe au-dessus de la lettre du milieu */
function nomAngleDA82(c,txt,x,y,taille,{coul='#212529',milieu=null,u=1,lueur=0,chap=null}={}){ if(!(u>0)) return; c.save(); c.font=`800 ${taille}px "Segoe UI"`; c.textAlign='left'; c.textBaseline='middle';
  const L=[...txt], ws=L.map(s=>c.measureText(s).width), esp=taille*.06, W=ws.reduce((a,b)=>a+b,0)+esp*(L.length-1); let xx=x-W/2; const xs=[];
  L.forEach((s,i)=>{ xs.push(xx+ws[i]/2); if(u*4>i){ if(i===1&&lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.arc(xx+ws[i]/2,y,taille*.62,0,7); c.fill(); }
    c.fillStyle=i===1&&milieu?milieu:coul; c.fillText(s,xx,y+taille*.04); } xx+=ws[i]+esp; });
  const h=chap===null?Math.max(0,Math.min(1,u*4-3)):chap;
  if(h>0&&L.length===3){ const yb=y-taille*.47, ya=y-taille*.80, xg=x-W/2+ws[0]*.15, xd=x+W/2-ws[2]*.15;
    c.strokeStyle=coul; c.lineWidth=Math.max(3,taille*.075); c.lineCap='round'; c.lineJoin='round'; c.globalAlpha=Math.min(1,h);
    c.beginPath(); c.moveTo(xg,yb); c.lineTo(xs[1],ya); c.lineTo(xd,yb); c.stroke(); }
  c.restore(); return [x-W/2,x+W/2]; }
/* Le ciel de nuit, des petites étoiles, la colline d'herbe */
function nuitDA82(c,T){ const g=c.createLinearGradient(0,0,0,720); g.addColorStop(0,'#0b1a3a'); g.addColorStop(1,'#243b73'); c.fillStyle=g; c.fillRect(0,0,1056,720);
  for(let k=0;k<70;k++){ const x=(k*397)%1004+26, y=(k*211)%536+26,   /* étoiles à 26 du cadre au moins */ a=.35+.3*Math.sin(T*2+k); c.fillStyle=`rgba(255,255,255,${a})`; c.beginPath(); c.arc(x,y,1.6+(k%3)*.6,0,7); c.fill(); }
  c.fillStyle='#1b3d2a'; c.beginPath(); c.moveTo(0,640); c.quadraticCurveTo(400,590,1056,630); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); }
/* Une étoile à cinq branches en (x, y) ; r = taille ; eclat = halo (0 → 1) */
function etoileDA82(c,x,y,r,{eclat=0,coul='#fff3bf'}={}){ if(eclat>0){ const g=c.createRadialGradient(x,y,0,x,y,r*3.4); g.addColorStop(0,`rgba(255,236,153,${.85*Math.min(1,eclat)})`); g.addColorStop(1,'rgba(255,236,153,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r*3.4,0,7); c.fill(); }
  c.fillStyle=coul; c.beginPath(); for(let i=0;i<10;i++){ const a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.45:r; c.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a)); } c.closePath(); c.fill(); }
/* Ti Margo couché dans l'herbe, le bras levé vers le ciel : (x, y) = le bas du dos */
function margoCoucheDA82(c,x,y,s){ c.save(); c.translate(x,y); c.scale(s,s); const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round';
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(60,-10); c.quadraticCurveTo(130,-8,150,-40); c.stroke();
  c.strokeStyle=VF; c.lineWidth=17; c.beginPath(); c.moveTo(40,-16); c.lineTo(90,-50); c.lineTo(118,-30); c.stroke(); c.strokeStyle=V; c.beginPath(); c.moveTo(40,-12); c.lineTo(110,-14); c.stroke();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-24,58,30,0,0,7); c.fill(); c.stroke(); c.fillStyle=JA; c.beginPath(); c.ellipse(-4,-34,36,12,0,0,7); c.fill();
  c.fillStyle=V; c.beginPath(); c.ellipse(-82,-34,38,32,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-96,-66],[-66,-68]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,15,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,10,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+2,ey-4,6,0,7); c.fill(); }
  c.strokeStyle='#5c1f0e'; c.lineWidth=4; c.beginPath(); c.arc(-82,-28,12,.1*Math.PI,.9*Math.PI); c.stroke();
  c.strokeStyle=V; c.lineWidth=13; c.beginPath(); c.moveTo(-30,-40); c.lineTo(-10,-100); c.lineTo(10,-150); c.stroke(); c.restore(); }

FILMS['nommer-angle']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.645,'01-question':15.135,'01b-reponse':9.32,'02-commentaire':5.695,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['nommer-angle'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:46px!important;} #carte .choix{min-height:96px;font-size:54px!important;}'+
    `#carte .chap{display:inline-block;position:relative;padding-top:.3em;line-height:1;} #carte .chap::before{content:'';position:absolute;left:5%;right:5%;top:.04em;height:.32em;background:center/100% 100% no-repeat url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 30' preserveAspectRatio='none'><path d='M4 27 L50 4 L96 27' fill='none' stroke='%23212529' stroke-width='6' stroke-linejoin='round' stroke-linecap='round'/></svg>");}`; document.head.append(css);

  const VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', JAUNE='#ffd43b', BLANC='#f8f9fa';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Regarde')-.08;
  /* les sept étoiles de la Grande Ourse : le manche (0-2), puis la casserole (3-6) ; D = 2, M = 3, P = 6 */
  const ET=[[120,330],[255,255],[395,250],[525,300],[790,215],[815,455],[545,470]], LI=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]];
  const D=ET[2], Mx=ET[3], Px=ET[6];
  const LET=[['D',D[0]+60,D[1]-45],['M',Mx[0]+66,Mx[1]+22],['P',Px[0]-65,Px[1]+30]];   /* les lettres, dehors, loin des traits */

  function ciel(c,T,{lignes=1,lettres=1,angle=0,eclatM=0}={}){ nuitDA82(c,T);
    if(lignes>0){ c.save(); c.globalAlpha=Math.min(1,lignes)*.55; c.strokeStyle='#a5d8ff'; c.lineWidth=4; c.setLineDash([12,10]); for(const [a,b] of LI){ c.beginPath(); c.moveTo(...ET[a]); c.lineTo(...ET[b]); c.stroke(); } c.restore(); }
    if(angle>0){ /* l'angle DMP : deux côtés qui partent de M vers D et vers P (et continuent un peu) */
      c.strokeStyle=JAUNE; c.lineWidth=8; c.lineCap='round'; for(const P of [D,Px]){ const dx=P[0]-Mx[0], dy=P[1]-Mx[1]; c.beginPath(); c.moveTo(...Mx); const k=P===Px?1.12:1.35; c.lineTo(Mx[0]+dx*k*Math.min(1,angle),Mx[1]+dy*k*Math.min(1,angle)); c.stroke(); }
      const t1=Math.atan2(D[1]-Mx[1],D[0]-Mx[0]), t2=Math.atan2(Px[1]-Mx[1],Px[0]-Mx[0]); c.fillStyle='rgba(255,192,120,.5)'; c.strokeStyle='#ffa94d'; c.lineWidth=6; c.beginPath(); c.moveTo(...Mx); c.arc(...Mx,62,t2,t1); c.closePath(); c.fill(); c.beginPath(); c.arc(...Mx,62,t2,t1); c.stroke(); }
    ET.forEach(([x,y],k)=>{ if(T>=m0('Grande')+k*.18||T>=q) etoileDA82(c,x,y,k===3?24+10*eclatM:20,{eclat:k===3&&eclatM>0?eclatM:.35}); });
    if(lettres>0) LET.forEach(([L,x,y],k)=>{ const t=[m0('D'),m0('M'),m0('P')][k]; if(T>=t||T>=q){ c.save(); c.font='900 54px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillStyle=k===1&&eclatM>0?JAUNE:BLANC; c.fillText(L,x,y); c.restore(); } }); }

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqDA82(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ /* à toi : un autre nom pour l'angle DMP */
      ciel(c,T,{lignes:.5,angle:1}); et(mc('toi'),`À toi${NBSP}!`,528,66,50,ORANGE);
      if(T>=mc('nom')){ c.save(); c.fillStyle='rgba(255,249,219,.95)'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(640,560,390,120,24); c.fill(); c.stroke(); c.restore();
        nomAngleDA82(c,'DMP',745,632,64,{coul:'#212529'}); c.save(); c.font='900 64px "Segoe UI"'; c.fillStyle=ROSE; c.textAlign='left'; c.textBaseline='middle'; c.fillText(`=${NBSP}?`,850,634); c.restore(); }
      tab.maj(); return; }
    const enQ=T>=q, enR=T>=r;
    if(!enQ){ ciel(c,T,{lignes:entreE(T,m0('casserole')-.3,m0('casserole')+.6),lettres:1}); margoCoucheDA82(c,190,640,1.1);
      et(m0('Ourse'),'la Grande Ourse',755,72,52,'#1864ab');   /* loin du cadre droit, même en grossissant */ et(m0('casserole'),'une casserole !',820,600,46,ORANGE); tab.maj(); return; }
    ciel(c,T,{lignes:.5,angle:entreE(T,mq('dessine')-.2,mq('dessine')+.6),eclatM:enR&&T>=mr('M')?(T<mr('sommet')+1?.75+.25*Math.sin(T*9):1):0});
    /* le nom de l'angle, en haut à gauche */
    const tN=mq('D'); if(T>=tN){ c.save(); c.fillStyle='rgba(255,249,219,.95)'; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(110,36,290,128,24); c.fill(); c.stroke(); c.restore();
      nomAngleDA82(c,'DMP',255,112,72,{u:entreE(T,tN-.1,mq('P')+.4),milieu:enR&&T>=mr('milieu')?'#e8590c':null,lueur:enR&&T>=mr('milieu')?1:0}); }
    if(!enR){ et(mq('sommet'),`le sommet${NBSP}?`,820,610,50,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('milieu'),'la lettre du milieu',775,80,44,'#e8590c');
    et(mr('sommet'),'le sommet : M',775,610,52,VERT,{lueur:1});
    et(mr('côtés'),['D et P :','sur les côtés'],240,610,46,'#1864ab');   /* sur 2 lignes : loin du cadre gauche et de « le sommet : M » */
    tab.maj();
  }

  const qd=dit('01-question');
  qd.jusque('Je'); const phraseQ=[qd("Je dessine l'angle"),phraseE('DM\u0302P.',[mq('D')]),qd.jusque('Quelle')('Quelle étoile'),qd(`est le sommet${NBSP}?`)];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd.jusque('la'); const rep=[rd('la lettre du milieu,'),phraseE("c'est M.",[mr("c'est"),mr('M',2)])];
  const miniC=`<svg width="330" height="250" viewBox="0 0 330 250"><rect width="330" height="250" rx="22" fill="#0b1a3a"/>`+
    `<path d="M60 80 L160 120 L175 200" fill="none" stroke="#ffd43b" stroke-width="7"/><circle cx="160" cy="120" r="14" fill="#fff3bf"/><circle cx="60" cy="80" r="9" fill="#fff3bf"/><circle cx="175" cy="200" r="9" fill="#fff3bf"/>`+
    `<text x="240" y="92" font-size="50" font-weight="900" fill="#fff" font-family="Segoe UI" text-anchor="middle">DMP</text><path d="M180 42 L240 24 L300 42" fill="none" stroke="#fff" stroke-width="6"/></svg>`;
  poserMiniature(outils,q-.3,'Quelle étoile<br>est le sommet&nbsp;?',miniC);
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:'La Grande Ourse',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('B'),tBon:lettre('01b-reponse','B')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["l'étoile D","l'étoile M","l'étoile P"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','B'),'B !']],reponse:rep,suite:[] },
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      /* « DM̂P » de la question : même chapeau sur les 3 lettres que le panneau */
      try{ for(const sp of document.querySelectorAll('#cq .mot')) if(sp.textContent==="DM\u0302P. ") sp.innerHTML='<span class="chap">DMP</span>. '; }catch(e){}
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      cadrer(cam,{gros,large:dansF});
      if(T>=finTitre&&T<f) tiMargoCoteE();

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q) g.montre();
      else if(T<r) g.reflechit();
      else if(T<com){ T>=mr('sommet')?g.fier():g.montre(); }
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
