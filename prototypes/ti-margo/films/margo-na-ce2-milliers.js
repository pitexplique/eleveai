/* ============================================================
   Série Ti Margo, nombres jusqu'à 10 000 + addition-soustraction CE2 (lot 1 de la fin du CE2) — SHORT 02 : « La fourmilière »
   (micro ce2_entier_milliers), 09/12/2026. Voix (« go » du 09/12) : manim/voix/margo-na-ce2-milliers-short.json.
   Le panneau du garde : 4 625 fourmis. Le chiffre des milliers : A 46, B 4, C 6 → B.
   Réponse : M C D U 4, 6, 2, 5 ; on compte depuis la droite : unités, dizaines, centaines, milliers ; le 4 s'éclaire.
   Commentaire : dans 4 625, combien de centaines en tout ? Ceinture blanche. Dessins propres à l'épisode (suffixe Na02).
   ============================================================ */

/* Une fourmi (vue de côté) : (x, y), s ; T pour les pattes */
function fourmiNa02(c,x,y,s,T,k=0){ c.save(); c.translate(x,y); c.scale(s,s); const p=Math.sin(T*8+k)*4;
  c.strokeStyle='#212529'; c.lineWidth=2.5; for(const dx of [-8,0,8]){ c.beginPath(); c.moveTo(dx,0); c.lineTo(dx-6+p,12); c.moveTo(dx,0); c.lineTo(dx+6-p,12); c.stroke(); }
  c.fillStyle='#5c2d12'; c.beginPath(); c.ellipse(-16,-2,10,8,0,0,7); c.ellipse(0,-2,6,5,0,0,7); c.ellipse(14,-4,7,6,0,0,7); c.fill();
  c.beginPath(); c.moveTo(18,-8); c.lineTo(26,-18); c.stroke(); c.restore(); }
/* Le sous-bois et la fourmilière (un grand dôme d'aiguilles) ; panneau du garde (txt) */
function sousBoisNa02(c,T,{txt='',tz=1,fourmis=true,panneau=true}={}){
  c.fillStyle='#d3f9d8'; c.fillRect(0,0,1056,720);
  for(const [x,w] of [[60,60],[300,50],[880,70],[1010,46]]){ c.fillStyle='#8a5a2b'; c.fillRect(x-w/2,0,w,480); }
  c.fillStyle='#2f9e44'; for(const [x,y,r] of [[60,40,140],[300,20,120],[880,50,150],[1010,10,110]]){ c.beginPath(); c.arc(x,y,r,0,7); c.fill(); }
  c.fillStyle='#94d82d'; c.fillRect(0,480,1056,240); c.fillStyle='#82c91e'; for(let k=0;k<26;k++){ c.beginPath(); c.arc((k*97)%1056,500+(k*53)%200,14,0,7); c.fill(); }
  /* la fourmilière */
  c.fillStyle='#b5651d'; c.beginPath(); c.ellipse(640,600,330,250,0,Math.PI,0); c.fill();
  c.strokeStyle='rgba(92,45,18,.45)'; c.lineWidth=3; for(let k=0;k<70;k++){ const a=Math.PI+(k*.618%1)*Math.PI, r=(k*37%100)/100; const x=640+Math.cos(a)*330*r, y=600+Math.sin(a)*250*r; c.beginPath(); c.moveTo(x,y); c.lineTo(x+10,y-6); c.stroke(); }
  c.fillStyle='#5c2d12'; c.beginPath(); c.ellipse(640,380,26,14,0,0,7); c.fill();
  if(fourmis) [[520,520],[600,460],[700,500],[760,560],[650,420],[820,600],[470,590]].forEach(([x,y],k)=>fourmiNa02(c,x+Math.sin(T*.6+k)*8,y,1.4,T,k));
  /* le panneau du garde */
  if(!panneau) return; c.fillStyle='#8a5a2b'; c.fillRect(205,330,24,250);
  c.fillStyle='#e9b872'; c.strokeStyle='#7a4a1e'; c.lineWidth=6; c.beginPath(); c.roundRect(40,180,360,170,14); c.fill(); c.stroke();
  if(txt&&tz>0){ ecrire(c,txt,220,240,72*tz,'#5c2d12'); ecrire(c,'fourmis',220,305,48*tz,'#5c2d12'); } }

FILMS['milliers']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.1,'01-question':14.385,'01b-reponse':7.895,'02-commentaire':8.895,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  /* le pot de plante de la classe, coupé au bord droit derrière la carte : retiré (relecture HD de la mère) */
  try{ scene3d.children.forEach(o=>{ if(Math.abs(o.position.x-3.1)<.05&&Math.abs(o.position.z+2.2)<.05) o.visible=false; }); }catch(e){}
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;} #carte .choix{min-height:90px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tDans0=m0('Dans'), tFourm0=m0('fourmilière'), tGarde0=m0('garde'), tQuatre0=m0('quatre');
  const mq=(w,n=1)=>mot('01-question',w,n), tQuatreQ=mq('Quatre'), tChiffreQ=mq('chiffre');
  const mr=(w,n=1)=>mot('01b-reponse',w,n), tB=mr('B'), tU=mr('Unités'), tD=mr('dizaines'), tC=mr('centaines'), tM=mr('milliers'), tQuatreR=mr('quatre');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tToiC=mc('toi'), tQuatreC=mc('quatre'), tCombienC=mc('combien'), tDis=mc('Dis-le');
  const finTitre=tDans0-.08;
  const ORANGE='#e67700', ROSE='#c2255c';
  const N='4'+NBSP+'625';

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ /* à toi : combien de centaines en tout ? */
      sousBoisNa02(c,T,{panneau:false}); c.fillStyle='rgba(33,37,41,.45)'; c.fillRect(0,0,1056,720);
      if(T>=tToiC) etiquetteME(c,`À toi${NBSP}!`,180,90,58,{z:zoom(T,tToiC,.45),coul:ORANGE});
      if(T>=tQuatreC) etiquetteME(c,N,620,90,70,{z:zoom(T,tQuatreC,.45),coul:'#5f3dc4'});
      if(T>=tCombienC){ etiquetteME(c,'combien de centaines',528,300,56,{z:zoom(T,tCombienC,.45),coul:ROSE,lueur:1}); etiquetteME(c,`en tout${NBSP}?`,528,410,56,{z:zoom(T,tCombienC,.45),coul:ROSE,lueur:1}); }
      tab.maj(); return; }

    if(T>=q){ /* la question : 4 625 en grand ; la réponse : M C D U, je compte depuis la droite */
      const enR=T>=r; sousBoisNa02(c,T,{panneau:false}); c.fillStyle='rgba(33,37,41,.4)'; c.fillRect(0,0,1056,720);
      if(!enR){ if(T>=tQuatreQ){ c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.roundRect(258,170,540,230,30); c.fill(); ecrire(c,N,528,290,170*zoom(T,tQuatreQ,.4),'#212529'); }
        if(T>=tChiffreQ) etiquetteME(c,`chiffre des milliers${NBSP}?`,528,500,54,{z:zoom(T,tChiffreQ,.45),coul:ROSE,lueur:1});
        tab.maj(); return; }
      c.fillStyle='rgba(31,59,44,.96)'; c.beginPath(); c.roundRect(70,60,916,620,28); c.fill();
      const L=(a,b)=>T>=a&&T<b?.9:0;
      const X=mcduNA(c,T,528,280,200,['4','6','2','5'],{lueurs:{u:L(tU,tD),d:L(tD,tC),c:L(tC,tM),m:T>=tM?.9:0}});
      [['unités',tU,'u',CRAIE.r0],['dizaines',tD,'d',CRAIE.r1],['centaines',tC,'c',CRAIE.r2],['milliers',tM,'m',CRAIE.r3]].forEach(([s,t,k,col],i)=>{ if(T>=t) ecrire(c,s,X[k],i%2?488:440,48*zoom(T,t,.4),col); });
      if(T>=tU){ const u=entreE(T,tU,tM+.3), xa=X.u+80, xb=xa-(X.u-X.m+160)*u; c.strokeStyle=CRAIE.jaune; c.fillStyle=CRAIE.jaune; c.lineWidth=8;
        c.beginPath(); c.moveTo(xa,555); c.lineTo(xb,555); c.stroke(); c.beginPath(); c.moveTo(xb-16,555); c.lineTo(xb+6,539); c.lineTo(xb+6,571); c.closePath(); c.fill(); }
      if(T>=tQuatreR){ bandeauE(c,528,632,560,84,1); ecrire(c,`milliers${NBSP}: 4`,528,634,58*zoom(T,tQuatreR,.4),CRAIE.ok); }
      tab.maj(); return; }

    /* l'accroche : le sous-bois, la fourmilière ; le panneau du garde : 4 625 fourmis */
    sousBoisNa02(c,T,{txt:T>=tQuatre0?N:'',tz:zoom(T,tQuatre0,.4)});
    if(T>=tFourm0) etiquetteME(c,'une fourmilière',790,110,52,{z:zoom(T,tFourm0,.45),coul:'#2b8a3e'});
    if(T>=tGarde0&&T<tQuatre0) { const z=zoom(T,tGarde0,.4); ecrire(c,'le garde',220,238,54*z,'#1864ab'); ecrire(c,'a compté',220,300,54*z,'#1864ab'); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd(`Question${NBSP}!`); const phraseQ=[phraseE(N,[tQuatreQ])]; qd.jusque('quel'); phraseQ.push(qd('quel est le chiffre'),qd(`des milliers${NBSP}?`));
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd(`Mets pause, et choisis${NBSP}!`)];
  const rd=dit('01b-reponse'); rd(`Réponse B${NBSP}!`);
  const rep=[rd('Unités, dizaines,'),rd(`centaines, milliers${NBSP}:`),rd('le chiffre des milliers,'),rd(`c'est quatre.`)];

  poserMiniature(outils,q-.3,'Le chiffre<br>des milliers&nbsp;?',ardoiseMini([['4 625','#ffd43b'],['milliers ?']]));
  return { clips,FIN,titre:'La fourmilière',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:1,tBon:tB-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['46',tq('A'),tq('quarante-six')],['4',tq('B'),tq('quatre',2)],['6',tq('C'),tq('six',2)]],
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
      else if(T<com){ T>=tQuatreR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
