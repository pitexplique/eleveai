/* ============================================================
   Série Ti Margo, multiplication CM2 (lot 3 de la fin du CM2) — SHORT 22 : « Les pompes » (micro multiplication_mental), 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-mu-cm2-multiplier-de-tete-short.json.
   25 pompes par jour pendant 12 jours : 25 × 12. A 250, B 300, C 275 → B (4 × 25 = 100, 12 = 3 × 4). ✗ A : 10 jours ; ✗ C : 11 jours. À toi : 20 jours.
   Ceinture blanche. Dessins propres à l'épisode (suffixe MU22).
   ============================================================ */

/* Un texte dont la virgule des nombres décimaux est plus grande et en rouge ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteMU22(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(?<=\d),(?=\d)/), x0=x;
  l.forEach((m,i)=>{ if(i){ c.font=`800 ${taille*1.22}px "Segoe UI"`; if(trace){ c.fillStyle=cv; c.fillText(',',x,y); } x+=c.measureText(',').width; }
    c.font=`800 ${taille}px "Segoe UI"`; if(trace){ c.fillStyle=coul; c.fillText(m,x,y); } x+=c.measureText(m).width; }); c.restore(); return x-x0; }
/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function ligneMU22(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteMU22(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteMU22(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqMU22(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteMU22(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteMU22(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Ti Margo fait des POMPES, de profil (la tête à droite) : (x, ySol) = le sol sous les mains, s = l'échelle, u = 0 (en bas) à 1 (bras tendus) */
function pompesMU22(c,x,ySol,s,u){ c.save(); c.translate(x,ySol); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; const V='#7cc242', VF='#2b8a3e', h=-46-u*44, pied=[-250,-12], ep=[-8,h], a=Math.atan2(ep[1]-pied[1],ep[0]-pied[0]);
  c.strokeStyle=V; c.lineWidth=17; c.beginPath(); c.moveTo(-176,-12+(h+12)*.34); c.quadraticCurveTo(-270,-120,-306,-70); c.quadraticCurveTo(-318,-40,-292,-38); c.stroke();
  const bras=(dx,k)=>{ const cd=[ep[0]+dx-26*(1-u)-8,(ep[1])/2-6]; c.strokeStyle=k; c.lineWidth=15; c.beginPath(); c.moveTo(ep[0]+dx,ep[1]+8); c.lineTo(...cd); c.lineTo(dx+6,-8); c.stroke(); c.fillStyle=k; c.beginPath(); c.ellipse(dx+14,-6,17,8,0,0,7); c.fill(); };
  bras(16,VF); c.strokeStyle=V; c.lineWidth=19; c.beginPath(); c.moveTo(-130,pied[1]+(h-pied[1])*.5); c.lineTo(pied[0]+8,pied[1]); c.stroke(); c.fillStyle=VF; c.beginPath(); c.ellipse(pied[0]-2,-13,9,15,0,0,7); c.fill();
  c.save(); c.translate(-72,-12+(h+12)*.745); c.rotate(a); c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,82,33,0,0,7); c.fill(); c.stroke(); c.fillStyle='#ffe066'; c.beginPath(); c.ellipse(6,13,62,15,0,0,7); c.fill(); c.restore(); bras(-8,V);
  c.translate(52,h-26); c.fillStyle=V; c.strokeStyle=VF; c.lineWidth=4; c.beginPath(); c.ellipse(0,0,46,35,0,0,7); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.moveTo(-42,-13); c.quadraticCurveTo(0,-40,42,-13); c.lineTo(38,-27); c.quadraticCurveTo(0,-54,-38,-27); c.closePath(); c.fill(); for(const ex of [-12,24]){ c.fillStyle=V; c.strokeStyle=VF; c.beginPath(); c.arc(ex,-36,17,0,7); c.fill(); c.stroke(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex,-37,12,0,7); c.fill(); c.fillStyle='#1c3f7a'; c.beginPath(); c.arc(ex+4,-36,7,0,7); c.fill(); } c.strokeStyle='#5c1f0e'; c.lineWidth=5; c.beginPath(); c.arc(16,4,17,.1*Math.PI,.75*Math.PI); c.stroke(); c.restore(); }
/* Le GYMNASE : mur clair, espalier, parquet, tapis bleu dont le bord avant est à yTapis */
function gymMU22(c,yTapis){ c.fillStyle='#e7f5ff'; c.fillRect(0,0,1056,470); c.fillStyle='#e0b070'; c.fillRect(0,470,1056,250); c.strokeStyle='#c98f4d'; c.lineWidth=4; c.beginPath(); for(let k=0;k<5;k++){ c.moveTo(0,510+k*48); c.lineTo(1056,510+k*48); } c.stroke(); c.fillStyle='#4263eb'; c.strokeStyle='#24378f'; c.lineWidth=5; c.beginPath(); c.moveTo(150,yTapis-76); c.lineTo(906,yTapis-76); c.lineTo(985,yTapis); c.lineTo(71,yTapis); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(71,yTapis,914,20,6); c.fill(); c.stroke(); }
/* Le CALENDRIER des jours : n cases en rangées de col ; (x0, y0), case w × h ; txt = ce qu'on fait chaque jour ; fond(k) = la couleur de la case k */
function joursMU22(c,n,col,x0,y0,w,h,{vu=()=>1,fond=()=>'#fff',txt='25'}={}){ for(let k=0;k<n;k++) if(vu(k)){ const x=x0+(k%col)*w, y=y0+Math.floor(k/col)*h; c.fillStyle=fond(k); c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x+5,y+5,w-10,h-10,10); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.roundRect(x+7,y+7,w-14,h*.17,[8,8,0,0]); c.fill(); ecrire(c,txt,x+w/2,y+h*.6,Math.min(h*.52,w*.46),'#1864ab'); } }

FILMS['multiplier-de-tete']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.095, '01-question':13.595, '01b-reponse':13.39, '02-commentaire':4.915, '03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['multiplier-de-tete'];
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
  const finTitre=m0('Mon')-.08, BONNE='B', F3=['#d0ebff','#d3f9d8','#ffe8cc'];

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqMU22(c,T,t,txt,x,y,taille,coul,o), li=(parts,x,y,taille,o)=>ligneMU22(c,T,parts,x,y,taille,o);
    if(T>=r&&T<com){ /* la réponse : 3 paquets de 4 jours, 3 × 100 = 300 */
      ardoise(c); const t4=mr('Quatre'), tc=mr('cent'), t12=mr('Douze'), t3=mr('trois',2), tf=mr('trois',3), tA=R('A'), tC=R('C');
      const ec=T>=t12?entreE(T,t12,t12+.5):0, xg=g=>48-28*ec+g*(320+24*ec); for(let g=0;g<3;g++) joursMU22(c,4,4,xg(g),22,80,118,{fond:k=>T>=t12?F3[g]:T>=t4&&g===0?F3[0]:'#fff'}); if(T>=t12) for(let g=0;g<3;g++){ c.strokeStyle='#ffd43b'; c.lineWidth=7; c.beginPath(); c.roundRect(xg(g)-9,14,330,134,14); c.stroke(); } if(T>=t3) for(let g=0;g<3;g++) et(t3+g*.15,'100',xg(g)+156,202,56,ORANGE);
      li([[t4,'4 × 25'],[tc,' = 100']],270,315,76,{maxW:500}); li([[t12,'12'],[mr('trois'),' = 3 × 4']],790,315,76,{coul:BLEU,maxW:500}); li([[t3,'3 × 100'],[tf,' = '],[tf,'300',VERT],[mr('pompes'),' pompes']],XC,460,96,{maxW:1000,lueur:T>=tf&&T<tA?1:0});
      et(tA,'✗ A : 10 jours',275,630,58,ROUGE); et(tC,'✗ C : 11 jours',785,630,58,ROUGE); tab.maj(); return; }
    if(T<q){ gymMU22(c,660); pompesMU22(c,620,632,1.72,.5+.5*Math.cos(T*2.6)); const td=m0('douze'); et(m0('vingt-cinq'),'25 pompes par jour',335,75,52,BLEU); if(T>=td-.2) joursMU22(c,12,6,655,24,66,62,{txt:'25',vu:k=>T>=td-.2+k*.05}); et(td,'12 jours',852,200,54,ORANGE); tab.maj(); return; }
    if(T>=com){ ardoise(c); const t=mc('vingt'); joursMU22(c,20,10,28,165,100,128,{vu:k=>T>=t-.2+k*.04}); et(mc('toi'),`À toi${NBSP}!`,XC,80,60,ORANGE); li([[t-.1,'25 pompes × '],[t,'20 jours'],[mc('jours'),' = ?',ROSE]],XC,560,84,{maxW:1000,lueur:1}); tab.maj(); return; }
    ardoise(c); joursMU22(c,12,6,78,150,150,160); et(q+.1,'25 pompes par jour, 12 jours',XC,75,60,BLEU,{maxW:1000}); if(T>=mq('Combien')) li([[mq('Combien'),'25 × 12 = ?',ROSE]],XC,600,120,{lueur:1});
    tab.maj();
  }

  const phraseQ=[ph('Combien de',mq('Combien'),mq('de')),ph(`pompes en tout${NBSP}?`,mq('pompes'),mq('en'),mq('tout'))], choix=['250','300','275'];
  const rep=[ph('4 × 25 = 100',mr('Quatre'),mr('fois'),mr('vingt-cinq'),mr('cent')),ph('3 × 100 = 300',mr('trois',2),mr('fois',3),mr('cent',2),mr('trois',3))];
  const qd=dit('01-question'); qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`25 pompes par jour,<br>12 jours&nbsp;: combien&nbsp;?`,ardoiseMini([['25 × 12','#ffd43b'],['= ?','#ff8787']]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les pompes",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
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
