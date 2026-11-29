/* ============================================================
   Série Ti Margo, multiplication CE1 — SHORT 04 : « Les barques » (micro ce1_nombre_parite), 29/11/2026.
   Voix (validée) : manim/voix/margo-mul-ce1-parite-short.json.
   Dix-sept enfants montent dans les barques, deux par barque. 17 : pair ou impair ? Bonne réponse C (impair) :
   8 barques de deux et un enfant tout seul ; 17 finit par 7. Commentaire : 126 (1 plaque, 2 barres, 6 cubes). Ceinture blanche.
   ============================================================ */
/* Une formule écrite mot à mot (comme formuleE), mais chaque morceau prend au moins sa vraie largeur */
function formuleM(c,T,x0,y,toks,ts,taille=90,cols=null){ c.font=`800 ${taille}px "Segoe UI"`;
  const w=toks.map(s=>Math.max(s.length>1?taille*(.42+.5*s.length):taille*.98,c.measureText(s).width+taille*.32)), L=w.reduce((a,b)=>a+b,0);
  let x=x0-L/2; toks.forEach((s,k)=>{ const cx=x+w[k]/2; x+=w[k]; if(T<ts[k]) return; const fin=k===toks.length-1;
    ecrire(c,s,cx,y,taille*(fin?1.08*zoom(T,ts[k],.4):1),cols?cols[k]:(fin?CRAIE.ok:CRAIE.blanc)); }); }

/* Une barque vue de côté : (x, yEau) = le milieu de la ligne d'eau ; w = la longueur ; la coque se dessine APRÈS les passagers */
function coqueBarqueE_par(c,x,yEau,w,coul,{z=1,lueur=0}={}){ if(z<=0) return; const k=Math.min(1.12,z), L=w*k, h=w*.24*k;
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.4*lueur})`; c.beginPath(); c.ellipse(x,yEau-h*.6,L*.62,h*1.9,0,0,7); c.fill(); }
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.45)'; c.lineWidth=4;
  c.beginPath(); c.moveTo(x-L/2,yEau-h); c.lineTo(x+L/2,yEau-h); c.quadraticCurveTo(x+L*.44,yEau+h*.35,x+L*.3,yEau+h*.35); c.lineTo(x-L*.3,yEau+h*.35);
  c.quadraticCurveTo(x-L*.44,yEau+h*.35,x-L/2,yEau-h); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(x-L/2+6,yEau-h+5,L-12,h*.22);
  c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=3; c.beginPath(); c.moveTo(x-L*.55,yEau+h*.55); c.lineTo(x-L*.3,yEau+h*.55); c.moveTo(x+L*.3,yEau+h*.55); c.lineTo(x+L*.55,yEau+h*.55); c.stroke(); }

/* eleveE plafonne son échelle à 1,15 (zk) : ici, un élève à n'importe quelle échelle s */
function eleveGrandE_par(c,x,yBas,s,coul,o={}){ c.save(); c.translate(x,yBas); c.scale(s,s); eleveE(c,0,0,1,coul,o); c.restore(); }

FILMS['parite']=function(outils){
  const DUR={'00-accroche':5.33,'01-question':13.015,'01b-reponse':8.53,'02-commentaire':7.25,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), t17a=m0('Dix-sept'), tBarques0=m0('barques'), tDeux0=m0('deux'), tParB=m0('barque');
  const mq=(w,n=1)=>mot('01-question',w,n), t17q=mq('Dix-sept'), tPairQ=mq('pair'), tOuQ=mq('ou'), tImpQ=mq('impair');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tHuit=mr('Huit'), tBarq=mr('barques'), tDeuxR=mr('deux'), tUn=mr('un'), tSeul=mr('seul'), t17r=mr('Dix-sept'), tSept=mr('sept'), tImpR=mr('impair');
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tCent=mc('cent'), t26=mc('vingt-six'), tPairC=mc('pair'), tOuC=mc('ou'), tImpC=mc('impair'), tDis=mc('Dis-le');
  const finTitre=t17a-.08;

  /* le lac : ciel, rive boisée au loin, eau, le ponton de bois en bas */
  const YP=560;
  function lac(c,T){ c.fillStyle='#a5d8ff'; c.fillRect(0,0,1056,150);
    c.fillStyle='#2b8a3e'; c.beginPath(); c.moveTo(0,150); for(let x=0;x<=1056;x+=88) c.quadraticCurveTo(x+44,96,x+88,150); c.lineTo(1056,170); c.lineTo(0,170); c.closePath(); c.fill();
    c.fillStyle='#1c7ed6'; c.fillRect(0,165,1056,720);
    c.strokeStyle='rgba(255,255,255,.28)'; c.lineWidth=3; for(let k=0;k<16;k++){ const x=(k*211+Math.sin(T*.6+k)*12)%1056, y=200+(k*97)%340; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x+18,y-6,x+36,y); c.stroke(); }
    c.fillStyle='#a0522d'; c.fillRect(0,YP-20,1056,720-YP+20); c.fillStyle='#8a4520'; c.fillRect(0,YP-20,1056,10);
    c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=3; for(let x=70;x<1056;x+=120){ c.beginPath(); c.moveTo(x,YP-10); c.lineTo(x,720); c.stroke(); } }

  /* 17 enfants : sur le ponton (deux rangs décalés, 9 + 8), puis dans les 8 barques (2 rangées de 4), le 17e reste seul */
  const COUL=['#e03131','#1c7ed6','#f08c00','#2f9e44','#ae3ec9','#0c8599','#e64980','#fab005'];
  const PON=[...Array(17)].map((_,k)=>k<9?[130+k*102,YP+50]:[181+(k-9)*102,YP+150]);
  const BX=[160,405,650,895], BY=[290,490];
  const BAR=[...Array(8)].map((_,b)=>[BX[b%4],BY[Math.floor(b/4)]]);
  const SIEGE=k=>{ if(k===16) return [528,YP+140]; const [x,y]=BAR[Math.floor(k/2)]; return [x+(k%2?44:-44),y-6]; };
  const S0=1.5, S1=1.2;
  function enfants(c,T){ const enRep=T>=r;
    const u=enRep?douxE(entreE(T,r+.3,r+1.5)):0;
    /* les barques : vides pendant l'accroche (une seule), toutes à la réponse */
    const bob=(b)=>Math.sin(T*1.6+b)*3;
    if(!enRep){ if(T>=tBarques0&&T<q+.01) coqueBarqueE_par(c,528,330+bob(0),230,COUL[0],{z:zoom(T,tBarques0,.4),lueur:T>=tDeux0&&T<tParB+.8?.7:0}); }
    const ordre=[...Array(17).keys()].sort((a,b)=>PON[a][1]-PON[b][1]);
    if(enRep){ /* d'abord les passagers des barques, puis la coque devant eux */
      for(let b=0;b<8;b++){ const [x,y]=BAR[b], z=zoom(T,r+.1+b*.05,.4);
        for(const k of [2*b,2*b+1]){ const [x0,y0]=PON[k], [x1,y1]=SIEGE(k), X=x0+(x1-x0)*u, Y=y0+(y1-y0)*u+(u>=1?bob(b):0);
          eleveGrandE_par(c,X,Y,S0+(S1-S0)*u,COUL[k%8],{k}); }
        coqueBarqueE_par(c,x,y+(u>=1?bob(b):0)+8,230,COUL[(b+3)%8],{z,lueur:T>=tDeuxR&&T<tUn?.7:0});
        if(T>=tDeuxR) rondNombreE(c,'2',x,y+6,28,{z:zoom(T,tDeuxR+b*.08,.5)}); }
      const [x0,y0]=PON[16], [x1,y1]=SIEGE(16), lu=T>=tUn&&T<t17r+.4?.9:0;
      eleveGrandE_par(c,x0+(x1-x0)*u,y0+(y1-y0)*u,S0*1.1,COUL[0],{k:16,lueur:lu});
      if(T>=tUn) rondNombreE(c,'1',x1+90,y1-110,40,{z:zoom(T,tUn,.5),coul:CRAIE.faux});
      return; }
    ordre.forEach(k=>{ const t=t17a+k*.05; if(T<t) return; const [x,y]=PON[k]; eleveGrandE_par(c,x,y,S0,COUL[k%8],{k,z:zoom(T,t,.35)}); }); }

  /* « 17 » avec le 7 des unités entouré */
  function dixSept(c,T,x,y,taille,t7){ c.font=`800 ${taille}px "Segoe UI"`; const w1=c.measureText('1').width, w7=c.measureText('7').width;
    if(T>=t7){ const z=zoom(T,t7,.5); c.fillStyle='rgba(255,212,59,.3)'; c.beginPath(); c.arc(x+w1/2,y,taille*.55*Math.min(1.1,z),0,7); c.fill(); }
    ecrire(c,'1',x-w7/2,y,taille,CRAIE.blanc); ecrire(c,'7',x+w1/2,y,taille,T>=t7?CRAIE.jaune:CRAIE.blanc); }

  /* le commentaire : 126 en matériel (1 plaque, 2 barres, 6 cubes) */
  function commentaire(c,T){ c.fillStyle='#2f4858'; c.fillRect(0,0,1056,720);
    bandeauE(c,528,80,820,120,entreE(T,tCent-.2,tCent+.1));
    formuleM(c,T,528,80,['126',':','pair','ou','impair','?'],[tCent,t26,tPairC,tOuC,tImpC,tImpC],80,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]);
    if(T>=tCent) materielE(c,170,640,40,1,2,6,{zp:()=>zoom(T,tCent,.4),zb:i=>zoom(T,t26+i*.12,.4),zu:i=>zoom(T,t26+.3+i*.08,.4),ligne:3}); }

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=com){ commentaire(c,T); tab.maj(); return; }
    lac(c,T); enfants(c,T);
    if(T<q){
      if(T>=t17a){ bandeauE(c,272,70,480,110,entreE(T,t17a-.2,t17a+.1)); ecrire(c,'17 enfants',272,70,68*zoom(T,t17a,.4),CRAIE.blanc); }
      if(T>=tDeux0){ bandeauE(c,790,70,500,110,entreE(T,tDeux0-.2,tDeux0+.1)); ecrire(c,'2 par barque',790,70,66*zoom(T,tDeux0,.4),CRAIE.jaune); }
    } else if(T<r){
      bandeauE(c,528,70,800,110,entreE(T,t17q-.2,t17q+.1));
      formuleM(c,T,528,70,['17',':','pair','ou','impair','?'],[t17q,t17q,tPairQ,tOuQ,tImpQ,tImpQ],74,[CRAIE.blanc,CRAIE.blanc,CRAIE.jaune,CRAIE.blanc,CRAIE.jaune,CRAIE.jaune]);
    } else if(T<t17r){
      if(T>=tHuit){ bandeauE(c,528,70,600,110,entreE(T,tHuit-.2,tHuit+.1));
        formuleM(c,T,528,70,['8','barques','de','2'],[tHuit,tBarq,tDeuxR,tDeuxR],76,[CRAIE.blanc,CRAIE.blanc,CRAIE.blanc,CRAIE.jaune]); }
    } else {
      bandeauE(c,528,70,560,110,entreE(T,t17r-.2,t17r+.1));
      dixSept(c,T,400,70,96,tSept);
      if(T>=tImpR) ecrire(c,'impair',640,70,86*zoom(T,tImpR,.4),CRAIE.ok); }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[phraseE('17 est-il pair ou impair ?',[t17q,mq('est-il'),tPairQ,tOuQ,tImpQ,tImpQ])];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('17 finit par 7 : impair',[t17r,mr('finit'),mr('par'),tSept,tImpR,tImpR]);

  poserMiniature(outils,q+1.2,'17 enfants :<br>pair ou<br>impair ?',ardoiseMini([['17','#ffd43b'],['pair ?'],['impair ?']]));
  return { clips,FIN,titre:'Les barques',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['pair',tq('A'),tq('pair',2)],['on ne peut pas savoir',tq('B'),tq('savoir')],['impair',tq('C'),tq('impair',2)]],
      tete:[[r+.1,'Réponse '],[tC,'C !']],reponse:[rep1],suite:[] },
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
      else if(T<com){ T>=tImpR?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
