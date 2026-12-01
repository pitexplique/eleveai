/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 04 : « La planche du menuisier » (micro ce1_fraction_tiers), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-tiers-paysage.json.
   Noé, le menuisier, coupe une longue planche en trois parts égales pour trois étagères : chaque morceau est un tiers
   (« tiers » ressemble à « trois ») ; il s'écrit 1 en haut, 3 en bas ; trois tiers font la planche entière.
   Questions : la planche dont la part coloriée est un tiers → C ; deux morceaux utilisés sur trois → B (deux tiers).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp4=' ';
/* Noé, le menuisier : chemise à carreaux, tablier de cuir, crayon sur l'oreille, mètre ruban à la ceinture ; (x, yBas) = les pieds (≈ 330 px à s = 1) */
function menuisierFp4E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#f1c27d';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#5c3a1e'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#c92a2a'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#c92a2a'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=4; for(const u of [-24,0,24]){ c.beginPath(); c.moveTo(-42,-252+(u+40)*1.6); c.lineTo(42,-252+(u+40)*1.6); c.moveTo(u,-252); c.lineTo(u,-122); c.stroke(); }
  c.fillStyle='#a0522d'; c.beginPath(); c.roundRect(-38,-175,76,130,[4,4,16,16]); c.fill();
  c.fillStyle='#fcc419'; c.strokeStyle='#e67700'; c.lineWidth=3; c.beginPath(); c.roundRect(18,-140,26,26,5); c.fill(); c.stroke();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#a0522d'; c.beginPath(); c.arc(0,-294,37,Math.PI*1.05,Math.PI*1.95); c.fill();
  c.save(); c.translate(34,-300); c.rotate(-.5); c.fillStyle='#fcc419'; c.fillRect(-4,-26,9,52); c.fillStyle='#212529'; c.beginPath(); c.moveTo(-4,26); c.lineTo(5,26); c.lineTo(.5,34); c.fill(); c.restore();
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.arc(sx*12,-286,4.5,0,7); c.fill(); }
  c.strokeStyle='#5c1d1d'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une planche de bois couchée : (x, y) = le centre, w × h ; lueur ; pris (0 → 1) : coloriée */
function plancheFp4(c,x,y,w,h,{lueur=0,pris=0}={}){
  if(lueur>0){ c.fillStyle=`rgba(255,212,59,${.5*lueur})`; c.beginPath(); c.roundRect(x-w/2-14,y-h/2-14,w+28,h+28,12); c.fill(); }
  c.fillStyle=pris>0?'#74c0fc':'#e9c46a'; c.strokeStyle='#7a4a1d'; c.lineWidth=5; c.beginPath(); c.roundRect(x-w/2,y-h/2,w,h,5); c.fill(); c.stroke();
  c.strokeStyle=pris>0?'rgba(24,100,171,.45)':'rgba(166,124,46,.6)'; c.lineWidth=3; for(const v of [-.22,.18]){ c.beginPath(); c.moveTo(x-w/2+10,y+v*h); c.bezierCurveTo(x-w/6,y+v*h-6,x+w/6,y+v*h+7,x+w/2-10,y+v*h); c.stroke(); } }
/* Une planche debout partagée en parts (proportions P, de bas en haut), la 1re (en bas) coloriée */
function plancheDeboutFp4(c,x,y,w,h,P,{z=1,lueur=0,pale=0}={}){ if(z<=0) return; c.save(); c.globalAlpha=1-.65*pale;
  bandePartsE(c,x,y,w,h,P.length,1,{fond:'#e9c46a',bord:'#5c3a1e',coul:'#74c0fc',vertical:true,inegal:P,z,lueur,rayon:6}); c.restore(); }
function svgPlancheFp4(P){ const s=P.reduce((a,b)=>a+b,0), h0=72*P[0]/s; let y=0, r='';
  P.forEach((p,i)=>{ const h=72*p/s; if(i) r+=`<line x1="6" y1="${(76-y).toFixed(1)}" x2="38" y2="${(76-y).toFixed(1)}"/>`; y+=h; });
  return `<svg width="44" height="80" viewBox="0 0 44 80" style="vertical-align:middle"><g stroke="#5c3a1e" stroke-width="4"><rect x="6" y="4" width="32" height="72" rx="3" fill="#e9c46a"/>`+
    `<rect x="6" y="${(76-h0).toFixed(1)}" width="32" height="${h0.toFixed(1)}" fill="#74c0fc"/>${r}<rect x="6" y="4" width="32" height="72" rx="3" fill="none"/></g></svg>`; }

FILMS['tiers']=function(outils){
  const DUR={'00-accroche':8.015,'01-tiers':5.87,'02-ecrire':3.53,'03-trois-tiers':3.325,'04-question':9.86,'04b-reponse':5.65,
    '05-question':15.545,'05b-reponse':5.29,'06-appris':6.035,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-tiers':1.2,'02-ecrire':1.2,'03-trois-tiers':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,ti,ec,tt,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;} #carte .choix svg{width:50px;height:92px;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tNoe0=m0('Noé'), tPlanche0=m0('planche'), tTrois0=m0('trois'), tEgales0=m0('égales'), tTrois0b=m0('trois',2), tEtag0=m0('étagères');
  const m1=(w,n=1)=>mot('01-tiers',w,n), tTiers1=m1('tiers'), tTiers1b=m1('Tiers',2), tTrois1=m1('trois');
  const m2=(w,n=1)=>mot('02-ecrire',w,n), tUn2=m2('un',2), tTrois2=m2('trois');
  const m3=(w,n=1)=>mot('03-trois-tiers',w,n), tTrois3=m3('Trois'), tEntiere3=m3('entière');
  const mq1=(w,n=1)=>mot('04-question',w,n), tAq1=mq1('A'), tBq1=mq1('B'), tCq1=mq1('C');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tC1=mr1('C'), tTiers1r=mr1('tiers');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDeuxQ2=mq2('deux'), tMorceauxQ2=mq2('morceaux');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tB2=mr2('B'), tDeux2=mr2('Deux'), tTrois2r=mr2('trois'), tDeux2b=mr2('deux',2);
  const mA=(w,n=1)=>mot('06-appris',w,n), tTiersA=mA('tiers'), tTroisA=mA('Trois'), tToutA=mA('tout');
  const finTitre=tNoe0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const PL=[[2.4,1,1],[1,1],[1,1,1]], PX=[90,240,390], PW=90, PH=340, PY=390;
  const MW=270, MH=100;

  function atelier(c){ c.fillStyle='#fff4e6'; c.fillRect(-170,0,1396,720); c.fillStyle='#d9a066'; c.fillRect(-170,640,1396,80);
    c.fillStyle='#f4e1c1'; for(const [x,y] of [[120,670],[300,690],[700,675],[900,695],[520,700]]){ c.beginPath(); c.ellipse(x,y,22,8,.4,0,7); c.fill(); } }
  function etabli(c,x,y,w){ c.fillStyle='#a0522d'; c.fillRect(x-w/2,y,w,26); c.fillStyle='#8a4a2b'; c.fillRect(x-w/2+20,y+26,24,640-y-26+80); c.fillRect(x+w/2-44,y+26,24,640-y-26+80); }
  const fracBoite=(c,x,y,num,den,t,{taille=110}={})=>{ c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(x-taille*1.05,y-taille*1.75,taille*2.1,taille*3.5,taille*.3); c.fill();
    fractionE(c,num,den,x,y,taille,{coul:CRAIE.blanc,coulNum:CRAIE.jaune,coulDen:'#74c0fc',z:t}); };
  const trois=(c,y,{e=0,lu=[0,0,0],pris=[0,0,0]}={})=>[0,1,2].forEach(i=>plancheFp4(c,528+(i-1)*(MW+e),y,MW,MH,{lueur:lu[i],pris:pris[i]}));

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris */
      atelier(c); trois(c,180,{e:20,pris:[1,0,0]});
      if(T>=tTiersA) fracBoite(c,300,440,1,3,zz(T,tTiersA),{taille:70});
      if(T>=tTroisA) ecrire(c,'3 tiers = 1',740,440,76*zz(T,tTroisA),'#c92a2a');
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : deux morceaux au mur, le 3e sur l'établi */
      atelier(c); const lu=T>=r2&&T>=tDeux2?1:0;
      c.fillStyle='#868e96'; for(const y of [150,290]){ c.fillRect(220-MW/2+20,y+MH/2,16,30); c.fillRect(220+MW/2-36,y+MH/2,16,30); }
      if(T>=q2+.3){ plancheFp4(c,220,150,MW,MH,{lueur:lu}); plancheFp4(c,220,290,MW,MH,{lueur:lu}); }
      etabli(c,220,520,420); plancheFp4(c,220,520-MH/2,MW,MH);
      if(T>=tDeuxQ2&&T<r2) rondNombreE(c,'2',415,220,46,{z:zz(T,tDeuxQ2)});
      if(T>=r2&&T>=tTrois2r) rondNombreE(c,'3',415,470,46,{z:zz(T,tTrois2r)});
      if(T>=r2&&T>=tDeux2b) fracBoite(c,420,220,2,3,zz(T,tDeux2b),{taille:52});
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : trois planches debout, une part coloriée sur chacune */
      atelier(c); const lu=T>=r1&&T>=tC1;
      [tAq1,tBq1,tCq1].forEach((t,i)=>{ const tp=q1+.3+i*.15; if(T<tp) return;
        plancheDeboutFp4(c,PX[i],PY,PW,PH,PL[i],{z:zz(T,tp),lueur:lu&&i===2?1:0,pale:lu&&i!==2?1:0});
        if(T>=t) rondNombreE(c,'ABC'[i],PX[i],615,46,{z:zz(T,t),coul:lu&&i===2?CRAIE.ok:CRAIE.jaune}); });
      if(T>=r1&&T>=tTiers1r){ c.fillStyle='rgba(33,37,41,.85)'; c.beginPath(); c.roundRect(310,0,160,205,22); c.fill(); fractionE(c,1,3,390,102,62,{coul:CRAIE.ok,z:zz(T,tTiers1r)}); }
      tab.maj(); return; }

    if(T>=tt){ /* trois tiers bout à bout : la planche entière */
      atelier(c); const u=douxE(entreE(T,tTrois3+.2,tEntiere3)); trois(c,260,{e:30*(1-u),lu:[1-u,1-u,1-u]});
      if(T>=tTrois3) ecrire(c,'3 tiers',528,460,80*zz(T,tTrois3),'#c92a2a');
      if(T>=tEntiere3) ecrire(c,'= 1 planche',528,580,80*zz(T,tEntiere3),'#2b8a3e');
      tab.maj(); return; }

    if(T>=ec){ /* un tiers s'écrit : un en haut, trois en bas */
      atelier(c); trois(c,200,{e:30,pris:[1,0,0]});
      fracBoite(c,528,470,T>=tUn2?1:null,T>=tTrois2?3:null,1,{taille:80});
      if(T>=tUn2) ecrire(c,'en haut',800,410,54*zz(T,tUn2),'#e67700');
      if(T>=tTrois2) ecrire(c,'en bas',800,540,54*zz(T,tTrois2),'#1864ab');
      tab.maj(); return; }

    if(T>=ti){ /* chaque morceau est un tiers ; « tiers » ressemble à « trois » */
      atelier(c); trois(c,220,{e:30,lu:T>=tTiers1&&T<tTiers1b?[1,1,1]:[0,0,0]});
      if(T>=tTiers1) [0,1,2].forEach(i=>ecrire(c,'un tiers',528+(i-1)*(MW+30),330,56*zz(T,tTiers1),'#c92a2a'));
      if(T>=tTiers1b){ bandeauE(c,528,520,560,140,1); ecrire(c,'tiers',460,522,90*zz(T,tTiers1b),'#ffa94d'); }
      if(T>=tTrois1){ ecrire(c,'3',660,522,100*zz(T,tTrois1),'#ffa94d'); }
      tab.maj(); return; }

    /* l'atelier : Noé, l'établi, la longue planche ; trois étagères dessinées au mur */
    atelier(c); etabli(c,630,470,780);
    if(T>=tNoe0-.3) menuisierFp4E(c,150,705,1.6,{T,tend:T>=tPlanche0?1:0});
    if(T>=tEtag0){ c.strokeStyle='rgba(138,90,43,.7)'; c.lineWidth=5; c.setLineDash([16,10]);
      for(let k=0;k<3;k++) c.strokeRect(630+(k-1)*(MW+24)-(MW-10)/2,110,MW-10,50); c.setLineDash([]); }
    if(T>=tPlanche0){ const coupe=T>=tTrois0;
      if(!coupe) plancheFp4(c,630,420,3*MW,MH);
      else { const e=douxE(entreE(T,tTrois0,tTrois0+.6))*24; [0,1,2].forEach(i=>plancheFp4(c,630+(i-1)*(MW+e),420,MW,MH)); } }
    if(T>=tTrois0) rondNombreE(c,'3',630,300,52,{z:zz(T,tTrois0)});
    if(T>=tEgales0){ bandeauE(c,630,590,400,90,1); ecrire(c,'parts égales',630,592,56*Math.min(1,zz(T,tEgales0)),CRAIE.ok); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa('Sur quelle planche la part coloriée'),qa('est-elle un tiers ?')];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[phraseE(`Noé utilise 2${NBp4}morceaux.`,[mq2('Noé'),mq2('utilise'),tDeuxQ2]),qb.jusque('Quelle')('Quelle part de la planche'),qb('a-t-il utilisée ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  ra('Réponse C !'); const rep1=[phraseE(`3${NBp4}parts égales, une coloriée${NBp4}:`,[mr1('Trois'),mr1('égales'),mr1('une'),mr1('coloriée')]),ra.jusque('un')('un tiers.')];
  rb('Réponse B !'); const rep2=[phraseE(`2${NBp4}parts sur 3${NBp4}parts égales${NBp4}:`,[tDeux2,mr2('sur'),tTrois2r,mr2('égales')]),phraseE('deux tiers.',[tDeux2b,mr2('tiers')])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:2,tBon:tC1-r1,
      phrase:phrase1,pause:pause1,
      choix:[0,1,2].map(i=>[svgPlancheFp4(PL[i]),tqa('ABC'[i]),tqa('ABC'[i])]),
      tete:[[r1+.1,'Réponse '],[tC1,'C !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:1,tBon:tB2-r2,
      phrase:phrase2,pause:pause2,
      choix:[['deux quarts',tqb('A'),tqb('quarts')],['deux tiers',tqb('B'),tqb('tiers')],['un tiers',tqb('C'),tqb('tiers',2)]],
      tete:[[r2+.1,'Réponse '],[tB2,'B !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('01-tiers')-.3,'Un tiers');
  return { clips,FIN,titre:'La planche du menuisier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,ti,ec,tt,q1,r1,q2,r2,ap,f],
    question:questions[0], questions,
    jouer(P,T,cam){
      const g=gestes(P,T); dessiner(T);
      const dansF=T>=f, gros=T<finTitre;
      tab.g.visible=!gros&&!dansF&&!window.MINI;
      camPaysageE(cam,{gros,fin:dansF});
      const dansQ=(T>=q1&&T<r1)||(T>=q2&&T<r2);

      if(T<acc+1.4) g.salut(T-acc,1.4);
      else if(gros) g.ouvre();
      else if(T<q1) (T>=tt&&T>=tEntiere3)?g.fier():g.montre();
      else if(dansQ) g.reflechit();
      else if(T<ap) g.fier();
      else if(T<f) g.montre();
      else g.ouvre();

      if(window.MINI){ tab.g.visible=false; scene.x=-3.1; scene.ry=.2; cam.x=0; cam.y=2.75; cam.d=7.6; cam.e=.02; P.jaw=.62; g.fier(); }
    } };
};
