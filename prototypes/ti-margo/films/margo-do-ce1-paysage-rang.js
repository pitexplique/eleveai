/* ============================================================
   Série Ti Margo, durées + ordinaux CE1 — PAYSAGE 10 : « Les boxes de la palefrenière » (micro ce1_ordinal_utiliser), 03/12/2026.
   Voix (validée le 03/12) : manim/voix/margo-do-ce1-rang-paysage.json.
   Mila, la palefrenière (bottes, fourche, seau d'avoine) ; six boxes, une tête de cheval à chaque porte
   (de gauche à droite : brun, noir, blanc, gris, roux, beige) ; la porte de l'écurie à gauche.
   Depuis la porte, le blanc est 3ᵉ ; depuis l'autre bout, 4ᵉ (rangDO, exposant dessiné ; une flèche montre toujours d'où l'on compte).
   Questions : le 5ᵉ box depuis la porte → B le roux ; six boxes, le dernier → C sixième.
   Zone visible du tableau ≈ x 0 → 1056 ; questions et réponses à x < 480 (la carte est à droite). Ceinture blanche.
   ============================================================ */

const CHEVAUX_DO10=['#8b5a2b','#2b2b2b','#f8f9fa','#adb5bd','#d9480f','#e9d3a8'];
/* L'intérieur de l'écurie : le mur de planches, le sol de paille */
function ecurieDo10PE(c){ c.fillStyle='#c9a27a'; c.fillRect(-170,-40,1396,800);
  c.strokeStyle='rgba(107,58,16,.25)'; c.lineWidth=3; for(let y=0;y<720;y+=46){ c.beginPath(); c.moveTo(-170,y); c.lineTo(1226,y); c.stroke(); }
  c.fillStyle='#f2d17a'; c.fillRect(-170,640,1396,120); c.strokeStyle='rgba(166,124,46,.55)'; c.lineWidth=3;
  for(let x=-160;x<1226;x+=23){ c.beginPath(); c.moveTo(x,650+(x*7)%30); c.lineTo(x+14,640+(x*3)%20); c.stroke(); } }
/* La porte de l'écurie, ouverte sur le dehors : (x0, x1) = ses bords, du haut yH au sol yB */
function porteDo10PE(c,x0,x1,yH,yB){ c.fillStyle='#a5d8ff'; c.fillRect(x0,yH,x1-x0,yB-yH); c.fillStyle='#8ce99a'; c.fillRect(x0,yB-(yB-yH)*.3,x1-x0,(yB-yH)*.3);
  c.strokeStyle='#6b3a10'; c.lineWidth=10; c.strokeRect(x0,yH,x1-x0,yB-yH); }
/* Une tête de cheval qui dépasse de la porte du box : (x, y) = le haut de l'encolure ; s = l'échelle ; lueur = halo doré */
function chevalDo10PE(c,x,y,s,coul,lueur=0){ c.save(); c.translate(x,y); c.scale(s,s);
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.55*Math.min(1,lueur)})`; c.beginPath(); c.ellipse(0,-50,58,82,0,0,7); c.fill(); }
  const fonce=coul==='#2b2b2b'?'#000':'rgba(0,0,0,.45)', criniere=coul==='#f8f9fa'||coul==='#e9d3a8'?'#ced4da':coul==='#2b2b2b'?'#000':'#4a2a10';
  c.fillStyle=coul; c.strokeStyle=fonce; c.lineWidth=3;
  c.beginPath(); c.moveTo(-26,20); c.lineTo(-22,-40); c.quadraticCurveTo(-24,-92,0,-102); c.quadraticCurveTo(26,-92,24,-40); c.lineTo(26,20); c.closePath(); c.fill(); c.stroke();
  for(const sx of [-1,1]){ c.beginPath(); c.moveTo(sx*8,-96); c.lineTo(sx*20,-122); c.lineTo(sx*22,-90); c.closePath(); c.fill(); c.stroke(); }
  c.fillStyle=criniere; c.beginPath(); c.ellipse(0,-98,10,14,0,0,7); c.fill();
  c.fillStyle=coul==='#2b2b2b'?'#495057':'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(0,-10,22,20,0,0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-6,-12,3.5,0,7); c.arc(6,-12,3.5,0,7); c.fill();
  c.fillStyle=coul==='#2b2b2b'?'#f8f9fa':'#212529'; c.beginPath(); c.arc(-14,-60,5,0,7); c.arc(14,-60,5,0,7); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-12,-62,1.8,0,7); c.arc(16,-62,1.8,0,7); c.fill();
  c.restore(); }
/* Les six boxes : de x0, largeur w chacun, du haut yH à la porte basse (yP) et au sol yB ; lu(i) = la lueur du box i, hors(i) = box entouré */
function boxesDo10PE(c,x0,w,yH,yP,yB,{lu=()=>0,s=1,entoure=-1}={}){
  c.fillStyle='#8a5a2b'; c.fillRect(x0-10,yH-26,6*w+20,26);
  for(let i=0;i<6;i++){ const x=x0+i*w, l=lu(i);
    c.fillStyle='#5c3d1e'; c.fillRect(x,yH,w,yP-yH);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.6*Math.min(1,l)})`; c.fillRect(x+3,yH,w-6,yB-yH); }
    chevalDo10PE(c,x+w/2,yP+8,s,CHEVAUX_DO10[i]);
    c.fillStyle='#b5651d'; c.strokeStyle='#6b3a10'; c.lineWidth=Math.max(3,5*s); c.beginPath(); c.rect(x+4,yP,w-8,yB-yP); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x+4,yP); c.lineTo(x+w-4,yB); c.moveTo(x+w-4,yP); c.lineTo(x+4,yB); c.stroke();
    if(l>0){ c.strokeStyle=`rgba(255,212,59,${Math.min(1,l)})`; c.lineWidth=8; c.strokeRect(x+4,yH+4,w-8,yB-yH-8); }
    c.fillStyle='#6b3a10'; c.fillRect(x-5,yH,10,yB-yH); }
  c.fillStyle='#6b3a10'; c.fillRect(x0+6*w-5,yH,10,yB-yH);
  if(entoure>=0){ const x=x0+(entoure+.5)*w; c.strokeStyle='#e67700'; c.lineWidth=8; c.beginPath(); c.ellipse(x,(yH+yB)/2,w*.68,(yB-yH)*.62,0,0,7); c.stroke(); }
  return i=>x0+(i+.5)*w; }
/* Mila, la palefrenière : (x, y) = les pieds ; bottes, pantalon, chemise à carreaux, fourche et seau d'avoine */
function milaDo10PE(c,x,y,s,T=0){ c.save(); c.translate(x,y); c.scale(s,s); const peau='#e0a370';
  c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-30,-60,24,60,6); c.roundRect(6,-60,24,60,6); c.fill();
  c.fillStyle='#364fc7'; c.beginPath(); c.roundRect(-30,-150,60,96,10); c.fill();
  c.fillStyle='#c92a2a'; c.beginPath(); c.roundRect(-36,-250,72,108,16); c.fill();
  c.strokeStyle='rgba(255,255,255,.45)'; c.lineWidth=3; for(let k=-24;k<=24;k+=16){ c.beginPath(); c.moveTo(k,-248); c.lineTo(k,-144); c.stroke(); } for(let k=-232;k<=-150;k+=18){ c.beginPath(); c.moveTo(-34,k); c.lineTo(34,k); c.stroke(); }
  /* la fourche, tenue à droite */
  c.strokeStyle='#8a5a2b'; c.lineWidth=8; c.beginPath(); c.moveTo(62,-20); c.lineTo(62,-330); c.stroke();
  c.strokeStyle='#868e96'; c.lineWidth=5; c.beginPath(); c.moveTo(44,-330); c.lineTo(80,-330); for(const dx of [-18,0,18]){ c.moveTo(62+dx,-330); c.lineTo(62+dx,-385); } c.stroke();
  c.strokeStyle=peau; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(30,-232); c.lineTo(58,-170); c.moveTo(-30,-232); c.lineTo(-62,-150); c.stroke();
  /* le seau d'avoine, à gauche */
  c.fillStyle='#868e96'; c.strokeStyle='#495057'; c.lineWidth=4; c.beginPath(); c.moveTo(-100,-140); c.lineTo(-40,-140); c.lineTo(-48,-80); c.lineTo(-92,-80); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#e9c46a'; c.beginPath(); c.ellipse(-70,-140,30,8,0,0,7); c.fill();
  c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.arc(-70,-140,32,Math.PI,2*Math.PI); c.stroke();
  /* la tête, la queue de cheval */
  c.fillStyle=peau; c.beginPath(); c.arc(0,-292,38,0,7); c.fill();
  c.fillStyle='#e8590c'; c.beginPath(); c.arc(0,-302,40,Math.PI*1.02,Math.PI*1.98); c.fill(); c.beginPath(); c.ellipse(44,-296,14,34,-.5+.08*Math.sin(T*2),0,7); c.fill();
  c.fillStyle='#212529'; c.beginPath(); c.arc(-13,-292,4.5,0,7); c.arc(13,-292,4.5,0,7); c.fill();
  c.strokeStyle='#7f3b1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-280,11,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une flèche horizontale épaisse de x1 vers x2 (u = son avancée), son mot au départ */
function flecheDo10PE(c,x1,x2,y,mot,{coul='#e67700',z=1,u=1,taille=44}={}){ if(z<=0||u<=0) return; const d=Math.sign(x2-x1), xe=x1+(x2-x1)*Math.min(1,u);
  c.strokeStyle=coul; c.lineWidth=13; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(xe-d*20,y); c.stroke();
  c.fillStyle=coul; c.beginPath(); c.moveTo(xe+d*14,y); c.lineTo(xe-d*28,y-28); c.lineTo(xe-d*28,y+28); c.closePath(); c.fill();
  if(mot) etiquetteME(c,mot,x1+d*Math.max(60,taille*2.1),y-66,taille,{z,coul,fond:'#fff4e6',bord:coul}); }

FILMS['rang']=function(outils){
  const NBSP=' ';
  const DUR={'00-accroche':9.51,'01-depart':7.33,'02-compter':5.83,'03-autre-bout':11.29,'04-question':13.86,'04b-reponse':9.82,
    '05-question':15.36,'05b-reponse':5.475,'06-appris':8.425,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-depart':1.2,'02-compter':1.2,'03-autre-bout':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,dep,cpt,ab,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:46px!important;min-height:84px;} #carte .q{font-size:48px!important;line-height:1.1;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMila0=m0('Mila'), tBoxes0=m0('boxes');
  const m1=(w,n=1)=>mot('01-depart',w,n), tOu1=m1('d\'où'), tPorte1=m1('porte');
  const m2=(w,n=1)=>mot('02-compter',w,n), tP2=[m2('Premier'),m2('deuxième'),m2('troisième')], tBlanc2=m2('blanc'), tTroisB2=m2('troisième',2);
  const m3=(w,n=1)=>mot('03-autre-bout',w,n), tBout3=m3('bout'), tP3=[m3('premier'),m3('deuxième'),m3('troisième'),m3('quatrième')], tQuatB3=m3('quatrième',2), tDepend3=m3('dépend');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPorteQ1=mq1('porte'), tCinqQ1=mq1('cinquième');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tPorteR1=mr1('porte'), tP1r=[mr1('premier'),mr1('deuxième'),mr1('troisième'),mr1('quatrième'),mr1('cinquième')], tRoux1r=mr1('roux');
  const mq2=(w,n=1)=>mot('05-question',w,n), tSixQ2=mq2('six'), tPorteQ2=mq2('porte'), tDernQ2=mq2('dernier');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tC2=mr2('C'), tSix2r=mr2('six'), tDern2r=mr2('dernier'), tSixieme2r=mr2('sixième');
  const mA=(w,n=1)=>mot('06-appris',w,n), tOuA=mA('d\'où'), tParsA=mA('pars'), tPA=[mA('premier'),mA('deuxième'),mA('troisième')];
  const finTitre=tMila0-.08;
  const ORANGE='#e67700', ROSE='#c2255c', BLEU='#1c7ed6', FONCE='#212529';
  const lueurA=(T,ts,i,dur=99)=>T>=ts[i]&&T<ts[i]+dur?1:0;

  /* le grand décor (accroche → autre bout) : la porte à gauche, six boxes de 140 */
  const GX0=146, GW=136;
  /* le petit décor des questions (x < 520, la carte commence vers 530) : porte de 8 à 50, six boxes de 76 */
  const PX0=-44, PW=92;

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      if(T>=tOuA){ const u=entreE(T,tOuA,tParsA); flecheDo10PE(c,180,560,300,T>=tParsA?'départ':'',{u:Math.max(.05,u),z:T>=tParsA?zoom(T,tParsA,.45):1,taille:50}); }
      tPA.forEach((t,i)=>{ if(T>=t) rangDO(c,i+1,250+i*220,470,110,{coul:CRAIE.blanc,z:zoom(T,t,.45)}); });
      if(T>=tPA[2]) ecrire(c,'…',880,480,100,CRAIE.blanc);
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : six boxes, le dernier */
      ecurieDo10PE(c); porteDo10PE(c,-100,-56,230,640); const enR=T>=r2;
      const lu=i=>enR&&T>=tSix2r?(T>=tSix2r+i*((tSixieme2r-tSix2r)/6)?(i===5&&T>=tSixieme2r?1:.7):0):0;
      const px=boxesDo10PE(c,PX0,PW,240,470,640,{lu,s:1.55,entoure:(!enR&&T>=tDernQ2)||(enR&&T>=tDern2r)?5:-1});
      flecheDo10PE(c,-90,150,166,'départ',{z:zoom(T,T>=tPorteQ2&&!enR?tPorteQ2:q2+.3,.45),taille:40});
      if(!enR){ if(T>=tSixQ2) etiquetteME(c,'6 boxes',390,70,50,{z:zoom(T,tSixQ2,.45),coul:BLEU}); }
      else { if(T>=tSix2r) etiquetteME(c,'6 boxes',390,70,50,{coul:BLEU});
        if(T>=tSixieme2r) rangDO(c,6,px(5),562,52,{carton:true,z:zoom(T,tSixieme2r,.45),lueur:1}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : depuis la porte, le cinquième box */
      ecurieDo10PE(c); porteDo10PE(c,-100,-56,230,640); const enR=T>=r1;
      const lu=i=>enR&&T>=tP1r[i]?(i===4?1:.7):0;
      const px=boxesDo10PE(c,PX0,PW,240,470,640,{lu,s:1.55});
      flecheDo10PE(c,-90,150,166,'départ',{z:enR?(T>=tPorteR1?1.15-.15*Math.min(1,(T-tPorteR1)/.5):1):zoom(T,T>=tPorteQ1?tPorteQ1:q1+.3,.45),taille:40});
      if(!enR){ if(T>=tCinqQ1){ rangDO(c,5,350,70,54,{suite:'box',carton:true,z:zoom(T,tCinqQ1,.45)}); rondNombreE(c,'?',488,70,34,{z:zoom(T,tCinqQ1+.4,.5),coul:ORANGE}); } }
      else { tP1r.forEach((t,i)=>{ if(T>=t) rangDO(c,i+1,px(i),562,i===0?44:50,{carton:true,z:zoom(T,t,.45),lueur:i===4&&T>=tRoux1r?1:0}); });
        if(T>=tRoux1r) etiquetteME(c,'le roux',370,70,52,{z:zoom(T,tRoux1r,.45),coul:'#d9480f',lueur:1}); }
      tab.maj(); return; }

    /* le grand décor */
    ecurieDo10PE(c); porteDo10PE(c,18,126,200,640);
    if(T<dep){ /* l'accroche : Mila devant ses boxes */
      boxesDo10PE(c,GX0,GW,230,420,640,{s:1.55});
      milaDo10PE(c,138,712,1.32,T);
      if(T>=tMila0) etiquetteME(c,'Mila',270,110,56,{z:zoom(T,tMila0,.45),coul:ROSE});
      tab.maj(); return; }
    const deDroite=T>=ab;
    const lu=i=>{ if(!deDroite) return T>=cpt&&i<3&&T>=tP2[i]?(i===2?1:.7):0;
      const j=5-i; return j<4&&T>=tP3[j]?(i===2?1:.7):0; };
    const px=boxesDo10PE(c,GX0,GW,230,420,640,{lu,s:1.55});
    /* la flèche de la porte, puis celle de l'autre bout */
    if(T>=tPorte1) flecheDo10PE(c,30,330,100,'départ',{z:deDroite?.001:zoom(T,tPorte1,.45),u:deDroite?0:entreE(T,tPorte1,tPorte1+.6)});
    if(T>=tOu1&&T<tPorte1) rondNombreE(c,'?',80,100,42,{z:zoom(T,tOu1,.5),coul:ORANGE});
    if(deDroite&&T>=tBout3) flecheDo10PE(c,1030,730,100,'départ',{z:zoom(T,tBout3,.45),u:entreE(T,tBout3,tBout3+.6),coul:ROSE});
    if(T>=cpt) tP2.forEach((t,i)=>{ if(T>=t) rangDO(c,i+1,px(i),688,58,{carton:true,coul:BLEU,z:deDroite?1:zoom(T,t,.45),lueur:!deDroite&&i===2&&T>=tBlanc2?1:0}); });
    if(deDroite) tP3.forEach((t,j)=>{ if(T>=t) rangDO(c,j+1,px(5-j),168,46,{carton:true,coul:ROSE,z:zoom(T,t,.45),lueur:j===3&&T>=tQuatB3?1:0}); });
    if(deDroite&&T>=tDepend3) etiquetteME(c,'la place dépend du départ',390,36,38,{z:zoom(T,tDepend3,.45)});
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question');
  qa('Question !'); const phrase1=[qa('Depuis la porte,'),qa('quel cheval est dans'),qa(`le cinquième box${NBSP}?`)];
  qa.jusque('Mets'); const pause1=[qa('Mets pause,'),qa(`et choisis${NBSP}!`)];
  qb('Question !'); const phrase2=[qb('Il y a six boxes.'),qb('Depuis la porte,'),qb('le dernier box'),qb('est le…')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause,'),qb(`et choisis${NBSP}!`)];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const ra=dit('04b-reponse'); ra('Réponse B !'); const rb=dit('05b-reponse'); rb('Réponse C !');
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['le noir',tqa('A'),tqa('noir')],['le roux',tqa('B'),tqa('roux')],['le gris',tqa('C'),tqa('gris')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],
      reponse:[ra(`Depuis la porte${NBSP}:`),ra('premier, deuxième,'),ra('troisième,'),ra('quatrième, cinquième.'),ra(`C'est le roux${NBSP}!`)],suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:2,tBon:tC2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['premier',tqb('A'),tqb('premier')],['septième',tqb('B'),tqb('septième')],['sixième',tqb('C'),tqb('sixième')]],
      tete:[[r2+.1,'Réponse '],[tC2,'C !']],
      reponse:[rb(`Il y a six boxes${NBSP}:`),rb('le dernier'),rb('est le sixième.')],suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('03-autre-bout')-.3,'Le 3<sup>e</sup><br>ou le 4<sup>e</sup>&nbsp;?');
  return { clips,FIN,titre:'Les boxes de la palefrenière',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,dep,cpt,ab,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
