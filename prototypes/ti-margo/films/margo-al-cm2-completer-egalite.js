/* ============================================================
   Série Ti Margo, algèbre CM2 (lot 7 de la fin du CM2) — SHORT 59 : « Les suricates », 17/12/2026.
   Voix (« go » du 16/12) : manim/voix/margo-al-cm2-completer-egalite-short.json.
   17 grands + 8 petits = 12 grands + ? petits : A 13, B 37 (tout ajouté), C 25 (le total de gauche) → A. À toi : 18 + 9 = 20 + ?
   Ceinture blanche. Dessins propres à l'épisode (suffixe AL59).
   ============================================================ */

/* Une LIGNE de calcul dans un carton clair, construite morceau par morceau sans bouger ; parts = [[t, 'texte', couleur?], …] ; réduite pour tenir dans maxW */
function formuleAL59(c,T,parts,x,y,taille,{coul='#212529',fond='#fff9db',lueur=0,maxW=2000}={}){ if(T<parts[0][0]) return;
  const larg=t=>parts.map(p=>texteAL59(c,p[1],0,0,t,'','',false)); let ws=larg(taille), W=ws.reduce((a,b)=>a+b,0); const k=Math.min(1,(maxW-taille*.8)/W); if(k<1){ taille*=k; ws=larg(taille); W=ws.reduce((a,b)=>a+b,0); }
  const w=W+taille*.8, h=taille*1.45;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  let xx=x-W/2; parts.forEach((p,i)=>{ if(T>=p[0]) texteAL59(c,p[1],xx,y+taille*.04,taille,p[2]||coul); xx+=ws[i]; }); }
/* Une étiquette d'une ou plusieurs lignes centrées, qui paraît à t ; réduite pour tenir dans maxW */
function etiqAL59(c,T,t,txt,x,y,taille,coul,{lueur=0,maxW=2000,fond='#fff9db'}={}){ if(T<t) return; const l=Array.isArray(txt)?txt:[txt], n=l.length, lg=(s,q)=>texteAL59(c,s,0,0,q,'','',false); c.save();
  const W0=Math.max(...l.map(s=>lg(s,taille)))+taille*.8; taille*=Math.min(1,maxW/W0)*Math.min(1.1,zoom(T,t,.45));
  const w=Math.max(...l.map(s=>lg(s,taille)))+taille*.8, pas=taille*1.16, h=pas*(n-1)+taille*1.45;
  if(lueur>0){ c.fillStyle='rgba(255,212,59,.45)'; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,taille*.4); c.fill(); }
  c.fillStyle=fond; c.strokeStyle='#868e96'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,taille*.28); c.fill(); c.stroke();
  l.forEach((s,i)=>texteAL59(c,s,x-lg(s,taille)/2,y+(i-(n-1)/2)*pas+taille*.04,taille,coul)); c.restore(); }
/* Un texte, avec la virgule des nombres décimaux plus grande et en rouge, et « ¤ » dessiné comme la lettre x en italique, en couleur ; (x, y) = le début, au milieu de la ligne ; renvoie sa largeur (trace = false : mesure seulement) */
function texteAL59(c,s,x,y,taille,coul,cv='#e03131',trace=true){ c.save(); c.textAlign='left'; c.textBaseline='middle'; const l=String(s).split(/(¤|(?<=\d),(?=\d))/), x0=x;
  for(const m of l){ if(!m) continue; const v=m===',', lx=m==='¤'; c.font=lx?`italic 700 ${taille*1.16}px Cambria, Georgia, serif`:`800 ${v?taille*1.22:taille}px "Segoe UI"`; const t=lx?'x':m; if(trace){ c.fillStyle=lx?(coul==='#fff'||coul==='#f8f9fa'?'#e599f7':'#9c36b5'):v?cv:coul; c.fillText(t,x,lx?y-taille*.05:y); } x+=c.measureText(t).width+(lx?taille*.06:0); } c.restore(); return x-x0; }
/* Un SURICATE debout, de face : (x, yBas) = ses pieds, ≈ 108 px à s = 1 */
function suricateAL59(c,x,yBas,s,r=0){ c.save(); c.translate(x,yBas); c.scale(s,s); c.lineCap='round'; c.lineJoin='round'; c.strokeStyle='#8a5a2b'; c.lineWidth=7; c.beginPath(); c.moveTo(10,-8); c.quadraticCurveTo(34,-2,32,-26); c.stroke(); c.fillStyle='#c98f55'; c.strokeStyle='#7a4f1f'; c.lineWidth=3; c.beginPath(); c.ellipse(-9,-3,9,5,0,0,7); c.ellipse(9,-3,9,5,0,0,7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(-17,-6); c.quadraticCurveTo(-21,-40,-12,-66); c.lineTo(12,-66); c.quadraticCurveTo(21,-40,17,-6); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#f3dcae'; c.beginPath(); c.ellipse(0,-34,9,24,0,0,7); c.fill(); c.strokeStyle='#7a4f1f'; c.lineWidth=6; c.beginPath(); c.moveTo(-14,-56); c.lineTo(-6,-36); c.moveTo(14,-56); c.lineTo(6,-36); c.stroke();
  c.translate(r*4,0); c.fillStyle='#5c3a1a'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*17,-92,6,0,7); c.fill(); } c.fillStyle='#d9a566'; c.strokeStyle='#7a4f1f'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-84,18,20,0,0,7); c.fill(); c.stroke(); c.fillStyle='#4a2f14'; for(const d of [-1,1]){ c.beginPath(); c.ellipse(d*8,-88,6.5,7.5,d*.4,0,7); c.fill(); } c.fillStyle='#fff'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*8,-89,3,0,7); c.fill(); } c.fillStyle='#212529'; for(const d of [-1,1]){ c.beginPath(); c.arc(d*8,-89,1.7,0,7); c.fill(); } c.beginPath(); c.ellipse(0,-75,4,3,0,0,7); c.fill(); c.restore(); }
/* Un TERRIER : la butte de terre et son trou, (x, y) = le bas du milieu */
function terrierAL59(c,x,y,w){ c.fillStyle='#b97a45'; c.strokeStyle='#8f5a2e'; c.lineWidth=5; c.beginPath(); c.moveTo(x-w/2,y); c.quadraticCurveTo(x-w*.3,y-w*.32,x,y-w*.32); c.quadraticCurveTo(x+w*.3,y-w*.32,x+w/2,y); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#3b2314'; c.beginPath(); c.ellipse(x,y-w*.1,w*.17,w*.09,0,0,7); c.fill(); }
/* Le panneau de SABLE d'un terrier, g grands et p petits bien alignés */
function groupe_AL59(c,x0,g,p,T,{tg=0,tp=0,y2=345}={}){ c.fillStyle='#f3d9a4'; c.strokeStyle='#c98f4e'; c.lineWidth=5; c.beginPath(); c.roundRect(x0,10,498,432,18); c.fill(); c.stroke(); const r=k=>Math.sin(T*1.3+k*2); for(let k=0;k<g;k++) if(T>=tg+k*.03) suricateAL59(c,x0+54+(k%6)*78,122+Math.floor(k/6)*110,.95,r(k)); const n=p>8?7:8, pas=p>8?66:58; for(let k=0;k<p;k++) if(T>=tp+k*.06) suricateAL59(c,x0+(p>8?51:46)+(k%n)*pas,(p>8?335:430)+Math.floor(k/n)*88,.66,r(k+30)); }

FILMS['completer-egalite']=function(outils){
  const NBSP='\u00a0';
  const DUR={'00-accroche':6.255,'01-question':18.195,'01b-reponse':11.495,'02-commentaire':6.225,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.6,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A), CL=window.CUES['completer-egalite'];
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x], M=clip=>(w,k=1)=>mot(clip,w,k);
  /* la lettre A, B ou C elle-même (jamais « a » ni « à ») ; les choix de la carte : [texte, instant de la lettre, instant du dernier mot] */
  const lettre=(clip,L)=>A[clip]+CL[clip].find(x=>x[1]===L)[0];
  const choixDe=(clip,txts)=>{ const l=CL[clip], ix=['A','B','C','Mets'].map(L=>l.findIndex(x=>x[1]===L)); return txts.map((s,i)=>[s,l[ix[i]][0],l[s.length>14?ix[i]+1:ix[i+1]-1][0]]); };

  poserClasse().pot.visible=false; const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .q{font-size:48px!important;} #carte .choix{min-height:96px;font-size:58px!important;}'; document.head.append(css);

  const BLEU='#1c7ed6', VERT='#2b8a3e', ROSE='#c2255c', ORANGE='#e67700', ROUGE='#c92a2a', GRIS='#495057';
  const XG=528, m0=M('00-accroche'), mq=M('01-question'), mr=M('01b-reponse'), mc=M('02-commentaire');
  const finTitre=m0('Ces')-.08;

  function dessiner(T){ const c=tab.c; tab.effacer(); const et=(t,txt,x,y,taille,coul,o)=>etiqAL59(c,T,t,txt,x,y,taille,coul,o), fo=(parts,x,y,taille,o)=>formuleAL59(c,T,parts,x,y,taille,o);
    const enR=T>=r&&T<com;
    if(T<q){ c.fillStyle='#bfe3ff'; c.fillRect(0,0,1056,400); c.fillStyle='#ffe066'; c.beginPath(); c.arc(930,90,50,0,7); c.fill(); c.fillStyle='#e8c477'; c.fillRect(0,370,1056,350); c.strokeStyle='#b58f3c'; c.lineWidth=5; c.lineCap='round'; for(let k=0;k<34;k++){ const x=(k*131)%1050, y=392+(k*37)%30; c.beginPath(); c.moveTo(x,y); c.lineTo(x-8,y-30); c.moveTo(x,y); c.lineTo(x+9,y-27); c.stroke(); } for(const [x,d] of [[270,0],[790,1]]){ terrierAL59(c,x,655,430); [[-165,650,1.35],[-72,540,1.35],[78,540,1.35],[168,652,1.35]].forEach(([a,y,s],k)=>suricateAL59(c,x+a,y,s,Math.sin(T*1.5+k*2+d))); }
      et(m0('suricates'),'les suricates',270,70,54,VERT); et(m0('deux'),'2 terriers',690,70,54,BLEU,{maxW:380}); et(m0('autant'),'autant dans chacun',XG,235,60,ORANGE,{lueur:1}); tab.maj(); return; }
    c.fillStyle='#1f3b2c'; c.fillRect(0,0,1056,720);
    if(T>=com){ et(mc('toi'),`À toi${NBSP}!`,XG,68,58,ORANGE); fo([[mc('dix-huit'),'18'],[mc('plus'),' + '],[mc('neuf'),'9'],[mc('égale'),' = ',ROSE],[mc('vingt'),'20'],[mc('plus',2),' + '],[mc('combien'),'?',ROSE]],XG,260,120,{maxW:1000}); for(const [x,s] of [[290,1.7],[370,1.1],[690,1.7],[770,1.1]]) suricateAL59(c,x,565,s,Math.sin(T*1.5+x)); ecrire(c,'=',XG,470,130,CRAIE.jaune); et(mc('combien'),`combien${NBSP}?`,XG,640,60,ROSE,{lueur:1}); tab.maj(); return; }
    if(!enR){ groupe_AL59(c,12,17,8,T,{tg:mq('dix-sept'),tp:mq('huit')}); groupe_AL59(c,546,12,0,T,{tg:mq('douze')}); if(T>=mq('Combien')) ecrire(c,'?',795,338,140,'#c2255c'); fo([[mq('dix-sept'),'17 grands'],[mq('huit'),' + 8 petits']],261,488,44,{coul:BLEU,maxW:480}); fo([[mq('douze'),'12 grands'],[mq('Combien'),' + ? petits',ROSE]],795,488,44,{coul:ORANGE,maxW:480});
      fo([[mq('dix-sept'),'17'],[mq('et'),' + '],[mq('huit'),'8'],[mq('Combien'),' = '],[mq('Combien'),'12'],[mq('Combien'),' + '],[mq('Combien'),'?',ROSE]],XG,581,56); et(mq('petits',2),`combien de petits à droite${NBSP}?`,XG,674,46,ROSE); tab.maj(); return; }
    const t13=mr('treize'); groupe_AL59(c,12,17,8,T); groupe_AL59(c,546,12,T>=t13?13:0,T,{tp:t13}); if(T<t13) ecrire(c,'?',795,338,140,'#c2255c');
    fo([[mr('gauche'),'17 + 8'],[mr('vingt-cinq'),' = 25',VERT]],261,506,58,{coul:BLEU}); fo([[mr('Vingt-cinq',2),'25'],[mr('moins'),' − '],[mr('douze'),'12'],[t13,' = 13',VERT]],795,506,58,{coul:ORANGE,lueur:T>=t13&&T<mr('B')?1:0});
    et(mr('ajoute'),'✗ B : tout ajouté',261,632,48,ROUGE); et(mr('donne'),'✗ C : le total de gauche',795,632,44,ROUGE,{maxW:480});
    tab.maj();
  }

  const qd=dit('01-question');
  const phraseQ=[phraseE('Combien de petits',[mq('Combien'),mq('de'),mq('petits',2)]),phraseE(`à droite${NBSP}?`,[mq('droite',2),mq('droite',2)])];
  const rep=[phraseE('25 − 12 = 13',[mr('Vingt-cinq',2),mr('moins'),mr('douze'),mr('treize'),mr('treize')])];
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause,'),qd(`et choisis${NBSP}!`)];
  poserMiniature(outils,q-.3,`Combien de petits<br>suricates${NBSP}?`,ardoiseMini([["17 + 8","#ffd43b"],["= 12 + ?","#ff8787"]]));
  const tRepC=mc('Réponds');
  return { clips,FIN,titre:"Les suricates",ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:'ABC'.indexOf('A'),tBon:lettre('01b-reponse','A')-r,
      phrase:phraseQ,pause:pauseQ,
      choix:choixDe('01-question',["13","37","25"]),
      tete:[[r+.1,'Réponse '],[lettre('01b-reponse','A'),'A !']],reponse:rep,suite:[] },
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
