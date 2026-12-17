/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 21 : « Les sauterelles » (micro multiplication_table), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-tables-short.json.
   7 sauterelles, 6 pattes chacune : 7 × 6. A 42, B 48, C 36 → A. ✗ B : 8 × 6 ; ✗ C : 6 × 6. À toi : 9 sauterelles.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU21).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU21(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU21(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU21(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU21(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU21(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU21(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU21(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo en entier, dessiné à plat dans la scène : (x, yBas) = les pieds, ≈ 215 px à s = 1 ; mains = où vont les deux mains ; acc = accroupi (px) ; ouverte = bouche bée ; avant / apres = dessins en plus */
function margoMU21(c,x,yBas,s,{coiffe=null,mains=[[-20,-92],[40,-94]],pieds=[[-22,0],[22,0]],acc=0,ouverte=0,a=0,haut=null,apres=null}={}){ c.save(); c.translate(x,yBas); c.rotate(a); c.scale(s,s);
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
/* Une SAUTERELLE de profil (elle regarde à droite), 6 pattes bien visibles : (x, yBas) = le sol, ≈ 190 px de long à s = 1 ; saute = hauteur du saut */
function sauterelleMU21(c,x,yBas,s,{coul='#51b83a',saute=0,dir=1,B='#1e5c17'}={}){ c.save(); c.translate(x,yBas-saute); c.scale(s*dir,s); c.lineCap='round'; c.lineJoin='round';
  const p=(pts,l,k)=>{ c.strokeStyle=k; c.lineWidth=l; c.beginPath(); pts.forEach(([a,b],i)=>i?c.lineTo(a,b):c.moveTo(a,b)); c.stroke(); };
  for(const d of [10,0]){ p([[-18+d,-46],[-62+d,-92-d*.4],[-84+d,0],[-98+d,0]],d?9:10,d?(B==='#1e5c17'?'#2f7d22':'#7ccf5f'):B); } /* 2 grandes pattes arrière */
  for(const [a,b] of [[14,6],[26,24],[44,44],[54,62]]) p([[a,-40],[b+(b>30?14:-6),-24],[b+(b>30?10:-12),0],[b+(b>30?18:-4),0]],6,B); /* 4 pattes avant */
  c.fillStyle=coul; c.strokeStyle=B; c.lineWidth=4; c.beginPath(); c.moveTo(-100,-44); c.quadraticCurveTo(-30,-84,50,-72); c.quadraticCurveTo(74,-50,44,-34); c.quadraticCurveTo(-30,-22,-100,-44); c.fill(); c.stroke(); c.fillStyle='#8ce070'; c.beginPath(); c.moveTo(-104,-52); c.quadraticCurveTo(-30,-92,30,-72); c.quadraticCurveTo(-20,-50,-104,-52); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.ellipse(72,-62,24,26,.25,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(80,-72,9,0,7); c.fill(); c.fillStyle='#212529'; c.beginPath(); c.arc(82,-72,5.5,0,7); c.fill(); p([[76,-86],[92,-122],[120,-136]],4,B); p([[68,-87],[76,-126],[98,-146]],4,B); c.strokeStyle=B; c.lineWidth=3.5; c.beginPath(); c.arc(82,-56,9,.1*Math.PI,.7*Math.PI); c.stroke(); c.restore(); }
/* La PRAIRIE : ciel, collines, herbe claire, brins et fleurs */
function prairieMU21(c,T){ c.fillStyle='#cfe8fc'; c.fillRect(0,0,1056,360); c.fillStyle='#b5dd84'; c.beginPath(); c.moveTo(0,310); c.quadraticCurveTo(260,220,560,300); c.quadraticCurveTo(830,230,1056,300); c.lineTo(1056,720); c.lineTo(0,720); c.closePath(); c.fill(); c.fillStyle='#dcefae'; c.fillRect(0,372,1056,348);
  c.strokeStyle='#8fc25b'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<34;k++){ const x=14+k*31.5, d=Math.sin(T*1.6+k)*5; c.beginPath(); c.moveTo(x,392); c.quadraticCurveTo(x,370,x+d,346-(k%3)*10); c.stroke(); } for(let k=0;k<7;k++){ const x=70+k*152; c.fillStyle=['#ff8787','#ffd43b','#b197fc'][k%3]; for(let a=0;a<5;a++){ c.beginPath(); c.arc(x+Math.cos(a*1.257)*9,352+Math.sin(a*1.257)*9,7,0,7); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(x,352,6,0,7); c.fill(); } }

FILMS['tables']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.565, '01-question':15.695, '01b-reponse':8.805, '02-commentaire':5.83, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['tables'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la k-ième lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix d'une carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L,k=1)=>A[clip]+CL[clip].filter(x=>x[1]===L)[k-1][0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[ix[i+1]-1][0]]); };
  const ph=(txt,...ts)=>{ const n=txt.split(' ').length; while(ts.length<n) ts.push(ts[ts.length-1]); return phraseE(txt,ts); }; /* autant d'instants que de mots */

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#d9480f', ROUGE='#c92a2a', NOIR='#212529', XC=528;
  const [m0,mq,mr,mc]=clips.map(x=>M(x[0])), R=(L,k)=>lettre('01b-reponse',L,k);
  const ardoise=c=>{ c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720); };
  const finTitre=m0('Une')-.08, BONNE='A';
  const saut=(T,k,h=60)=>{ const u=(T*.55+k*.37)%1; return u<.3?Math.sin(u/.3*Math.PI)*h:0; };

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU21(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU21(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 7 × 6 = 42 */
      ardoise(c); const t=mr('Sept'), t6=mr('six'), tf=mr('quarante-deux'), tB=R('B'), tC=R('C'); for(let k=0;k<7;k++){ sauterelleMU21(c,80+k*148,165,.64,{B:'#b2f29a',coul:'#37a024'}); if(T>=t6) ecrire(c,'6',82+k*148,215,64*Math.min(1.2,zoom(T,t6+k*.07,.4)),CRAIE.jaune); }
      li([[t,'7 × 6'],[tf,' = '],[tf,'42',VERT],[mr('pattes'),' pattes']],XC,365,104,{maxW:980,lueur:T>=tf&&T<tB?1:0}); et(tB,['✗ B : 8 × 6','une de trop'],275,575,58,ROUGE); et(tC,['✗ C : 6 × 6','une de moins'],780,575,58,ROUGE);
      tab.maj(); return; }
    prairieMU21(c,T);
    if(T<q){ const tP=m0('prairie')-.2; if(T>=tP) for(const [x,y,s,k] of [[465,706,.62,1],[880,695,.8,2],[965,452,.6,3]]) sauterelleMU21(c,x,y,s,{saute:saut(T,k,50),dir:k===3?-1:1});
      margoMU21(c,235,690,1.75,{acc:22,pieds:[[-40,0],[36,0]],mains:[[-34,-80],[92,-110]],apres:x=>{ x.strokeStyle='#495057'; x.lineWidth=8; x.beginPath(); x.moveTo(92,-110); x.lineTo(112,-126); x.stroke(); x.fillStyle='rgba(191,227,255,.6)'; x.strokeStyle='#343a40'; x.lineWidth=6; x.beginPath(); x.arc(132,-142,25,0,7); x.fill(); x.stroke(); }});
      sauterelleMU21(c,690,600,1.55); et(m0('sauterelle'),'une sauterelle',300,85,60,VERT); et(m0('six'),'6 pattes',790,85,80,ORANGE,{lueur:1}); tab.maj(); return; }
    if(T>=com){ const t9=mc('neuf'); for(let k=0;k<9;k++) if(T>=t9-.3) sauterelleMU21(c,k<5?118+k*200:218+(k-5)*200,k<5?480:640,.8); et(mc('toi'),`À toi${NBSP}!`,XC,75,58,ORANGE); li([[mc('neuf'),'9 sauterelles'],[mc('combien'),' : ? pattes',ROSE]],XC,205,78,{maxW:980,lueur:1}); tab.maj(); return; }
    for(let k=0;k<7;k++) if(T>=mq('Sept')-.2+k*.08) sauterelleMU21(c,80+k*148,575,.68); et(mq('Sept'),'7 sauterelles',255,85,62,VERT); et(mq('six'),'6 pattes chacune',775,85,54,ORANGE); if(T>=mq('Combien')) li([[mq('Combien'),'7 × 6 = ?',ROSE]],XC,255,110,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien',mq('Combien')),ph(`de pattes${NBSP}?`,mq('de'),mq('pattes',2))], choix=['42','48','36'];
  const rep=[ph('7 × 6 = 42',mr('Sept'),mr('fois'),mr('six'),mr('quarante-deux')),ph('42 pattes',mr('quarante-deux'),mr('pattes'))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`7 sauterelles&nbsp;:<br>combien de pattes&nbsp;?`,ardoiseMini([['7 × 6','#ffd43b'],['= ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les sauterelles",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf(BONNE),tBon:lettre('01b-reponse',BONNE)-r,
      phrase:phraseQ,pause:pauseQ,choix:choixDe('01-question',choix),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse',BONNE),BONNE+' !']],reponse:rep,suite:[] },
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
