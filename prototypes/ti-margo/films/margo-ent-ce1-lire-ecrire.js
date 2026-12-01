/* ============================================================
   Série Ti Margo, nombres entiers CE1 — SHORT 02 : « Le numéro de la dernière porte » (micro ce1_entier_lire_ecrire), 30/11/2026.
   Voix (validée) : manim/voix/margo-ent-ce1-lire-ecrire-short.json.
   Le peintre doit écrire « neuf cent quatre » : 9 centaines, 0 dizaine, 4 unités → 904. Bonne réponse C. Le piège : oublier le zéro (94).
   Commentaire : trois cent soixante en chiffres. Ceinture blanche.
   ============================================================ */

/* Hugo, le peintre : salopette blanche tachée de peinture, tee-shirt bleu, casquette, un pinceau dans la main droite ; (x, yBas) = les pieds ; ≈ 380 px à s = 1 */
function peintreLe2E(c,x,yBas,s=1,{z=1,salut=0,T=0}={}){ if(z<=0) return; c.save(); c.translate(x,yBas); c.scale(s*Math.min(1.1,z),s*Math.min(1.1,z));
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(-36,-20,32,20,6); c.roundRect(4,-20,32,20,6); c.fill();
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.fillRect(-30,-130,26,112); c.fillRect(4,-130,26,112);
  c.fillStyle='#339af0'; c.beginPath(); c.roundRect(-48,-268,96,150,22); c.fill();
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-40,-210,80,100,10); c.fill(); c.stroke(); c.fillRect(-34,-264,10,56); c.fillRect(24,-264,10,56);
  /* les taches de peinture */
  for(const [dx,dy,r,k] of [[-18,-180,7,'#e03131'],[14,-150,6,'#fcc419'],[-6,-128,5,'#2f9e44'],[-20,-70,6,'#1971c2'],[18,-96,5,'#e03131'],[10,-40,6,'#fcc419']]){ c.fillStyle=k; c.beginPath(); c.arc(dx,dy,r,0,7); c.fill(); }
  const a=salut*(.9+.25*Math.sin(T*7));
  c.strokeStyle='#339af0'; c.lineWidth=22; c.lineCap='round';
  c.beginPath(); c.moveTo(-44,-246); c.lineTo(-66,-168); c.stroke();
  const mx=44+32*Math.cos(-.9*a+1.2), my=-246+96*Math.sin(1.2-1.9*a);
  c.beginPath(); c.moveTo(44,-246); c.lineTo(44+30*Math.cos(-.9*a+1.2),-246+90*Math.sin(1.2-1.9*a)); c.stroke(); c.lineCap='butt';
  /* le pinceau dans la main droite */
  c.save(); c.translate(mx,my); c.rotate(-.5); c.fillStyle='#a0703c'; c.fillRect(-5,-60,10,58); c.fillStyle='#adb5bd'; c.fillRect(-8,-74,16,16);
  c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-9,-98,18,26,5); c.fill(); c.restore();
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(-68,-158,13,0,7); c.arc(mx,my,13,0,7); c.fill();
  c.fillStyle='#f1c27d'; c.beginPath(); c.arc(0,-302,34,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-12,-304,4.5,0,7); c.arc(12,-304,4.5,0,7); c.fill();
  c.strokeStyle='#212529'; c.lineWidth=3; c.beginPath(); c.arc(0,-294,12,.3,2.8); c.stroke();
  c.fillStyle='#7a4a2a'; c.beginPath(); c.arc(0,-310,35,Math.PI*1.05,Math.PI*1.95); c.fill();
  /* la casquette */
  c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.arc(0,-318,33,Math.PI,0); c.fill(); c.stroke();
  c.beginPath(); c.roundRect(0,-322,52,10,4); c.fill(); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-8,-334,5,0,7); c.fill();
  c.restore(); }
/* Une porte de couleur avec sa plaque blanche en haut ; renvoie le centre de la plaque {px, py} */
function porteLe2E(c,x,yBas,w,h,coul,{z=1,lueur=0}={}){ if(z<=0) return {px:x,py:yBas-h*.82}; const k=Math.min(1.1,z); c.save(); c.translate(x,yBas); c.scale(k,k);
  c.fillStyle='#868e96'; c.fillRect(-w/2-18,-h-18,w+36,h+18);
  c.fillStyle=coul; c.strokeStyle='rgba(0,0,0,.4)'; c.lineWidth=5; c.beginPath(); c.roundRect(-w/2,-h,w,h,6); c.fill(); c.stroke();
  c.strokeStyle='rgba(0,0,0,.25)'; c.lineWidth=4; c.beginPath(); c.roundRect(-w*.36,-h*.62,w*.72,h*.24,8); c.roundRect(-w*.36,-h*.32,w*.72,h*.26,8); c.stroke();
  c.fillStyle='#fcc419'; c.beginPath(); c.arc(w*.36,-h*.45,w*.05,0,7); c.fill();
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.45*lueur})`; c.beginPath(); c.roundRect(-w*.46,-h*.94,w*.92,h*.24,12); c.fill(); }
  c.fillStyle='#fff'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(-w*.4,-h*.92,w*.8,h*.2,10); c.fill(); c.stroke();
  c.restore(); return {px:x,py:yBas-h*.82}; }
/* Des chiffres peints l'un après l'autre (chacun se dévoile de gauche à droite) : chiffres = [[c, t], …] ; centre (x, y) */
function peindreLe2E(c,T,x,y,taille,chiffres,coul='#1864ab'){ const pas=taille*.62, x0=x-pas*(chiffres.length-1)/2;
  chiffres.forEach(([ch,t],i)=>{ if(T<t) return; const u=Math.min(1,(T-t)/.35), cx=x0+i*pas;
    c.save(); c.beginPath(); c.rect(cx-pas*.6,y-taille*.7,pas*1.2*u,taille*1.4); c.clip(); ecrire(c,ch,cx,y,taille,coul); c.restore(); }); }
/* Le tableau C D U : trois cases ; chiffres = {c:[v,t], d:[v,t], u:[v,t]} ; lu = {c,d,u} lueurs ; (x, y) = le centre de la case D */
function cduLe2E(c,T,x,y,col,{chiffres={},lu={},taille=110,z=1}={}){ if(z<=0) return; const K=['c','d','u'], N=['C','D','U'], COL=[CRAIE.r2,CRAIE.r1,CRAIE.r0];
  K.forEach((k,i)=>{ const cx=x+(i-1)*col, l=lu[k]||0;
    c.fillStyle=l>0?`rgba(255,212,59,${.35*l})`:'rgba(255,255,255,.07)'; c.strokeStyle=COL[i]; c.lineWidth=5; c.beginPath(); c.roundRect(cx-col*.46,y-taille*.75,col*.92,taille*1.5,14); c.fill(); c.stroke();
    ecrire(c,N[i],cx,y-taille*1.15,taille*.45,COL[i]);
    const ch=chiffres[k]; if(ch&&T>=ch[1]) ecrire(c,ch[0],cx,y+taille*.04,taille*Math.min(1.1,zoom(T,ch[1],.4)),ch[2]||CRAIE.blanc); }); }
/* La rue : un mur clair, le trottoir */
function rueLe2E(c){ c.fillStyle='#d0ebff'; c.fillRect(0,0,1056,140); c.fillStyle='#f3d9b1'; c.fillRect(0,140,1056,520);
  c.strokeStyle='rgba(160,110,60,.18)'; c.lineWidth=3; for(let y=180;y<660;y+=60){ c.beginPath(); c.moveTo(0,y); c.lineTo(1056,y); c.stroke(); }
  c.fillStyle='#adb5bd'; c.fillRect(0,660,1056,60); c.fillStyle='#868e96'; c.fillRect(0,660,1056,8); }
/* Un pot de peinture ouvert */
function potLe2E(c,x,yBas,w,coul){ c.fillStyle='#ced4da'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.roundRect(x-w/2,yBas-w*.9,w,w*.9,8); c.fill(); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.ellipse(x,yBas-w*.9,w/2,w*.14,0,0,7); c.fill(); c.stroke(); c.fillRect(x-w*.3,yBas-w*.9,w*.18,w*.35); }

FILMS['lire-ecrire']=function(outils){
  const DUR={'00-accroche':5.855,'01-question':14.04,'01b-reponse':8.385,'02-commentaire':7.915,'03-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.4,'01-question':8.4,'01b-reponse':1.4,'02-commentaire':1.6});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,q,r,com,f]=clips.map(x=>x[1]), FIN=+(f+DUR['03-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=poserTableau({L:4.4,H:3,x:0,y:4.55});
  outils.panneau.style.display='none'; cssCartes(); carteCoteE(); finShortE();
  const css=document.createElement('style'); css.textContent='#titre{font-size:60px;}'; document.head.append(css);

  const m0=w=>mot('00-accroche',w);
  const tLe=m0('Le'), tPeintre0=m0('peintre'), tNeuf0=m0('neuf'), tPorte0=m0('porte');
  const mq=w=>mot('01-question',w), tQuel=mq('Quel');
  const mr=(w,n=1)=>mot('01b-reponse',w,n);
  const tC=mr('C'), tN1=mr('Neuf'), tZ1=mr('zéro'), tQ1=mr('quatre'), tN2=mr('Neuf',2), tZ2=mr('zéro',2), tQ2=mr('quatre',2);
  const mc=(w,n=1)=>mot('02-commentaire',w,n), tTroisC=mc('trois'), tChiffresC=mc('chiffres'), tDis=mc('Dis-le');
  const finTitre=tLe-.08;

  const XP=480, WP=270, HP=470, YP=660;
  function dessiner(T){ const c=tab.c; tab.effacer();
    rueLe2E(c);
    if(T>=com){ /* une autre porte, « trois cent soixante » */
      const {px,py}=porteLe2E(c,XP,YP,WP,HP,'#1c7ed6',{z:zoom(T,com,.4)});
      peintreLe2E(c,150,700,1.4,{T});
      if(T>=tTroisC) bulleE(c,330,92,540,112,180,200,'trois cent soixante',46,zoom(T,tTroisC,.4));
      if(T>=tChiffresC) ecrire(c,'?',px,py,110*zoom(T,tChiffresC,.5),'#e67700');
      tab.maj(); return; }

    const rep=T>=r;
    const {px,py}=porteLe2E(c,XP,YP,WP,HP,'#e03131',{z:zoom(T,tPorte0-.4,.4),lueur:rep&&T>=tN2&&T<tQ2+1?.6:0});
    potLe2E(c,300,662,80,'#1971c2');
    peintreLe2E(c,150,700,1.4,{z:zoom(T,tPeintre0-.3,.4),salut:T>=tPeintre0&&T<tPeintre0+1.4?1:0,T});
    if(!rep&&T>=tNeuf0) bulleE(c,320,92,500,112,180,200,'neuf cent quatre',46,zoom(T,tNeuf0,.4));
    if(T>=q&&!rep&&T>=tQuel) ecrire(c,'?',px,py,110*zoom(T,tQuel,.5),'#e67700');
    if(rep){
      c.fillStyle='rgba(31,59,44,.94)'; c.beginPath(); c.roundRect(650,150,390,520,26); c.fill();
      cduLe2E(c,T,840,400,120,{chiffres:{c:['9',tN1],d:['0',tZ1,CRAIE.jaune],u:['4',tQ1]},lu:{c:T>=tN1&&T<tZ1?.9:0,d:T>=tZ1&&T<tQ1?.9:0,u:T>=tQ1&&T<tN2?.9:0},taille:120});
      peindreLe2E(c,T,px,py,96,[['9',tN2],['0',tZ2],['4',tQ2]]);
      if(T>=tN1){ ecrire(c,'neuf cent',845,575,50*zoom(T,tN1,.4),CRAIE.blanc); ecrire(c,'quatre',845,632,50*zoom(T,tN1,.4),CRAIE.blanc); }
    }
    tab.maj();
  }

  const qd=dit('01-question');
  qd('Question !'); const phraseQ=[qd('Quel numéro ?')];
  const tq=(w,n=1)=>mot('01-question',w,n)-q;
  qd.jusque('Mets'); const pauseQ=[qd('Mets pause, et choisis !')];
  const rep1=phraseE('9 0 4',[tN2,tZ2,tQ2]);

  poserMiniature(outils,q-.3,'Quel<br>numéro ?',ardoiseMini([['neuf cent quatre','#ffd43b'],['94 ? 940 ? 904 ?']]));
  return { clips,FIN,titre:'Le numéro de la dernière porte',ceinture:0,finTitre,groupes:[],finClip:'03-abonne',
    cuts:[finTitre,q,r,com,f],
    question:{ qc:'01-question',rc:'01b-reponse',finR:com,cpt:fin('01-question')+.1,rebours:8,bonne:2,tBon:tC-r,
      phrase:phraseQ,pause:pauseQ,
      choix:[['94',tq('A'),tq('quatre')],['940',tq('B'),tq('zéro')],['904',tq('C'),tq('quatre',3)]],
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
      else if(T<com){ T>=tQ2?g.fier():g.montre(); }
      else if(T<f){ T<tDis?g.montre():g.ouvre(); }
      else g.ouvre();

      if(window.MINI){ scene.x=.1; scene.ry=-.12; cam.x=.2; cam.y=2.62; cam.d=9.2; cam.e=.04; P.jaw=.62; g.fier(); }
    } };
};
