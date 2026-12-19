/* ============================================================
   Série Ti Margo, figures planes CM2 (lot 10 de la fin du CM2) — SHORT 88 : « La tente », 19/12/2026.
   Voix (« go » du 19/12) : manim/voix/margo-fp-cm2-triangles-short.json.
   L'entrée de la tente : pans 2 m et 2 m, sol 3 m → C isocèle (deux petits traits). À toi : le panneau « attention » (trois côtés égaux).
   Ceinture blanche. Dessins propres à l'épisode (suffixe FP88).
   ============================================================ */

/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqFP88(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteFP88(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteFP88(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoFP88(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
  const V='#7cc242', VF='#2b8a3e', JA='#ffe066'; c.lineCap='round'; c.lineJoin='round'; const pied=(px,py,i)=>{ const gx=acc?px*1.9:px*1.1, gy=acc?-52:-40; c.strokeStyle=i?V:VF; c.lineWidth=17; c.beginPath(); c.moveTo(0,-62+acc); c.quadraticCurveTo(gx,gy,px,py-8); c.stroke(); c.fillStyle=i?V:VF; c.beginPath(); c.ellipse(px+8,py-5,17,8,0,0,7); c.fill(); };
  c.strokeStyle=V; c.lineWidth=18; c.beginPath(); c.moveTo(-22,-70+acc); c.quadraticCurveTo(-95,-60+acc*.6,-100,-20); c.quadraticCurveTo(-102,6,-76,4); c.stroke();
  c.strokeStyle=VF; c.lineWidth=3; c.beginPath(); c.moveTo(-22,-80+acc); c.quadraticCurveTo(-106,-70+acc*.6,-110,-20); c.stroke();
  pieds.forEach(([px,py],i)=>pied(px,py,i)); c.translate(0,acc);
  c.strokeStyle=haut||VF; c.lineWidth=13; c.beginPath(); c.moveTo(-14,-122); c.lineTo(...mains[0]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.arc(...mains[0],9,0,7); c.fill();
  c.fillStyle=haut||V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,-98,34,50,.06,0,7); c.fill(); c.stroke();
  if(!haut){ c.fillStyle=JA; c.beginPath(); c.ellipse(8,-94,18,38,.06,0,7); c.fill(); }
  c.strokeStyle=haut||V; c.lineWidth=13; c.beginPath(); c.moveTo(16,-122); c.lineTo(...mains[1]); c.stroke(); c.fillStyle=V; c.beginPath(); c.arc(...mains[1],9,0,7); c.fill();
  c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(16,-166,44,34,0,0,7); c.fill(); c.stroke();
  for(const [ex,ey] of [[-2,-196],[34,-195]]){ c.fillStyle=V; c.beginPath(); c.arc(ex,ey,17,0,7); c.fill(); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex,ey-1,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+3,ey,7,0,7); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex+5,ey-3,2.5,0,7); c.fill(); }
  if(coiffe==='bonnet'){ c.fillStyle='#e03131'; c.strokeStyle='#a61e1e'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,-206); c.quadraticCurveTo(-14,-246,16,-246); c.quadraticCurveTo(46,-246,50,-206); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.roundRect(-22,-214,76,14,7); c.arc(16,-250,10,0,7); c.fill(); }
  if(ouverte){ c.fillStyle='#5c1f0e'; c.beginPath(); c.ellipse(34,-150,13,12,0,0,7); c.fill(); c.fillStyle='#ff8787'; c.beginPath(); c.ellipse(34,-145,8,5,0,0,7); c.fill(); }
  else { c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(30,-160,18,.1*Math.PI,.75*Math.PI); c.stroke(); }
  if(apres) apres(c); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteFP88(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* UN POLYGONE RÉGULIER de n côtés, centre (x, y), rayon R (centre → sommet), tourné de rot ; renvoie ses sommets */
function polyFP88(n,x,y,R,rot=0){ return Array.from({length:n},(_,i)=>[x+R*Math.cos(rot+i*2*Math.PI/n),y+R*Math.sin(rot+i*2*Math.PI/n)]); }
function traceFP88(c,P,{fond=null,trait='#8a5a2b',lw=12}={}){ c.beginPath(); P.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); if(fond){ c.fillStyle=fond; c.fill(); } if(trait){ c.strokeStyle=trait; c.lineWidth=lw; c.lineJoin='round'; c.stroke(); } }
/* DEUX ou TROIS PETITS TRAITS de codage au milieu du segment p → q (n traits, perpendiculaires) */
function codeFP88(c,p,q,n,coul='#c2255c',L=26){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]), ux=(q[0]-p[0])/d, uy=(q[1]-p[1])/d;
  c.strokeStyle=coul; c.lineWidth=7; c.lineCap='round'; for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*14, x=mx+ux*o, y=my+uy*o; c.beginPath(); c.moveTo(x-uy*L/2,y+ux*L/2); c.lineTo(x+uy*L/2,y-ux*L/2); c.stroke(); } }
/* une étiquette posée À CÔTÉ du segment p → q, côté opposé au point g (centre de la figure), à la distance e */
function horsFP88(p,q,g,e){ const mx=(p[0]+q[0])/2, my=(p[1]+q[1])/2, d=Math.hypot(q[0]-p[0],q[1]-p[1]); let nx=-(q[1]-p[1])/d, ny=(q[0]-p[0])/d; if((mx-g[0])*nx+(my-g[1])*ny<0){ nx=-nx; ny=-ny; } return [mx+nx*e,my+ny*e]; }
/* UN SAPIN sombre (silhouette), pied en (x, y), hauteur h */
function sapinFP88(c,x,y,h,coul='#1e3a2b'){ c.fillStyle='#3b2a1a'; c.fillRect(x-6,y-h*.12,12,h*.12); c.fillStyle=coul; for(let i=0;i<3;i++){ const yb=y-h*.1-i*h*.25, w=h*(.36-i*.08); c.beginPath(); c.moveTo(x-w,yb); c.lineTo(x+w,yb); c.lineTo(x,yb-h*.42); c.closePath(); c.fill(); } }

FILMS['triangles']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':5.86,'01-question':20.745,'01b-reponse':10.635,'02-commentaire':9.21,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['triangles'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:42px!important;line-height:1.08;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700';
  const m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Ce')-.08, tC=lettre('01b-reponse','C');
  /* l'entrée de la tente, à l'échelle : 170 px pour 1 m ; sol 3 m, pans 2 m (hauteur √1,75 m) */
  const ECH=220, G=[528-1.5*ECH,520], D=[528+1.5*ECH,520], S=[528,520-Math.sqrt(1.75)*ECH], CTR=[528,(520*2+S[1])/3];

  function fond(c){ const gr=c.createLinearGradient(0,0,0,720); gr.addColorStop(0,'#1b2a52'); gr.addColorStop(.62,'#e8835a'); gr.addColorStop(1,'#f4c27a'); c.fillStyle=gr; c.fillRect(0,0,1056,720); }
  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqFP88(c,T,t,txt,x,y,taille,coul,o);
    if(T>=com){ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); c.fillStyle='#adb5bd'; c.fillRect(518,490,20,130);
      const P=polyFP88(3,528,370,210,-Math.PI/2); traceFP88(c,P,{fond:'#fff',trait:'#e03131',lw:30});
      c.fillStyle='#212529'; c.font='900 130px "Segoe UI"'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('!',528,392);
      if(T>=mc('trois')) for(let i=0;i<3;i++) codeFP88(c,P[i],P[(i+1)%3],3,'#1c7ed6',54);
      et(mc('toi'),`À toi${NBSP}!`,528,80,60,ORANGE); et(mc('Comment'),`quel triangle${NBSP}?`,528,650,54,ROSE,{lueur:1});
      tab.maj(); return; }
    if(T<q){ fond(c); c.fillStyle='#f8f9fa'; c.beginPath(); c.arc(880,110,38,0,7); c.fill();
      for(const [x,h] of [[60,330],[150,260],[640,300],[990,340],[930,250]]) sapinFP88(c,x,600,h);
      c.fillStyle='#2f4f2f'; c.fillRect(0,600,1056,120);
      c.fillStyle='#f76707'; c.strokeStyle='#a33d00'; c.lineWidth=6; c.beginPath(); c.moveTo(170,600); c.lineTo(370,350); c.lineTo(570,600); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#a33d00'; c.beginPath(); c.moveTo(310,600); c.lineTo(370,470); c.lineTo(430,600); c.closePath(); c.fill();
      c.strokeStyle='#ced4da'; c.lineWidth=3; for(const [x0,x1] of [[170,110],[570,630]]){ c.beginPath(); c.moveTo((x0+370)/2+(x0<370?-30:30),475); c.lineTo(x1,604); c.stroke(); }
      c.fillStyle='#adb5bd'; for(const x of [110,630]) c.fillRect(x-4,590,8,22);
      const a=Math.sin(T*3)*.04; margoFP88(c,800,600,1.15,{a,acc:24,mains:[[-150,-30],[-130,-40]],apres:k=>{ k.fillStyle='#adb5bd'; k.fillRect(-146,-44,8,40); }});
      et(m0('tente'),'la tente',370,250,56,BLEU); et(m0('forêt'),'la forêt',528,662,50,VERT,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#fff9db'; c.fillRect(0,0,1056,720);
    const enR=T>=r, tP=enR?mr('Deux'):mq('pans'), tS=enR?mr('sol'):mq('sol');
    c.fillStyle='#ffd8a8'; c.beginPath(); c.moveTo(...G); c.lineTo(...S); c.lineTo(...D); c.closePath(); c.fill();
    const cote=(p,q2,coul,lw)=>{ c.strokeStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(...p); c.lineTo(...q2); c.stroke(); };
    const brille=t=>T>=t&&T<t+1.2?.5+.5*Math.sin(T*9):0;
    cote(G,D,brille(tS)?ORANGE:(enR&&T>=mr('sol')?ORANGE:'#8a5a2b'),14);
    for(const p of [G,D]) cote(p,S,(!enR&&brille(tP))||(enR&&T>=mr('Deux'))?'#e64980':'#8a5a2b',14);
    if(enR&&T>=mr('Deux')) for(const p of [G,D]) codeFP88(c,p,S,2,'#5f3dc4',44);
    if(T>=mq('mètres')) for(const p of [G,D]){ const [x,y]=horsFP88(p,S,CTR,58); et(mq('mètres'),'2 m',x,y,46,ROSE); }
    if(T>=mq('mètres',2)){ const [x,y]=horsFP88(G,D,CTR,52); et(mq('mètres',2),'3 m',x,y,46,ORANGE); }
    if(!enR){ et(mq('L\'entrée'),'l\'entrée de la tente',528,70,50,BLEU); et(mq('Comment'),`comment est ce triangle${NBSP}?`,528,662,48,ROSE,{lueur:1}); tab.maj(); return; }
    et(mr('même'),'2 m = 2 m',528,160,52,ROSE,{lueur:T<mr('il')?1:0});
    et(mr('isocèle'),'isocèle',528,68,56,VERT,{lueur:T<mr('Pas')?1:0});
    et(mr('sol'),'le sol : plus long',528,672,46,ORANGE,{lueur:1});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Comment est',[mq('Comment'),mq('est',2)]),phraseE(`ce triangle${NBSP}?`,[mq('ce'),mq('triangle',2)])];
  const rep=[phraseE('il est isocèle',[mr('il'),mr('est'),mr('isocèle')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Comment est<br>ce triangle${NBSP}?`,ardoiseMini([["2 m, 2 m et 3 m","#f8f9fa"],["quel triangle ?","#ffd43b"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"La tente",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('C'),tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["équilatéral","rectangle","isocèle"]),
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
      else if(T<com) g.montre();
      else if(T<f){ T<tRepC?g.montre():g.ouvre(); }
      else g.ouvre();
      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
