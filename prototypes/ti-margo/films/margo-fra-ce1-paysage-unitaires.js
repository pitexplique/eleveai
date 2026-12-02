/* ============================================================
   Série Ti Margo, fractions CE1 — PAYSAGE 05 : « Les tablettes du chocolatier » (micro ce1_fraction_unitaires), 01/12/2026.
   Voix (validée le 01/12) : manim/voix/margo-fra-ce1-unitaires-paysage.json.
   Mathis, le chocolatier, coupe ses tablettes (chocolat et vanille) en 5, 6, 8 ou 10 parts égales : un cinquième, un sixième,
   un huitième, un dixième. Le nombre du bas donne le nom de la part ; en haut, toujours 1 (une seule part).
   Questions : une tablette en 8, une part coloriée → B (un huitième) ; comment écrit-on un dixième → A (1 en haut, 10 en bas).
   ⭐ Pendant les questions et les réponses, les dessins restent à gauche (x < 480) ; la carte est à droite.
   ============================================================ */

const NBp5=' ';
/* Mathis, le chocolatier : veste marron, toque marron, tablier crème ; (x, yBas) = les pieds (≈ 360 px à s = 1) */
function chocolatierFp5E(c,x,yBas,s=1,{T=0,tend=0}={}){ c.save(); c.translate(x,yBas); c.scale(s,s); const PEAU='#5c3a1e';
  c.fillStyle='#495057'; c.fillRect(-28,-135,24,125); c.fillRect(4,-135,24,125);
  c.fillStyle='#212529'; c.beginPath(); c.roundRect(-34,-16,32,16,6); c.roundRect(2,-16,32,16,6); c.fill();
  c.strokeStyle='#8d5524'; c.lineWidth=18; c.lineCap='round';
  c.beginPath(); c.moveTo(-38,-235); c.lineTo(-56,-150); c.stroke();
  const a=.3+tend*1.1+Math.sin(T*2)*.05; c.beginPath(); c.moveTo(38,-235); c.lineTo(38+82*Math.sin(a),-235+82*Math.cos(a)); c.stroke(); c.lineCap='butt';
  c.fillStyle='#8d5524'; c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=3; c.beginPath(); c.roundRect(-42,-252,84,130,16); c.fill(); c.stroke();
  c.fillStyle='#fff4e6'; c.beginPath(); c.roundRect(-38,-165,76,120,[4,4,18,18]); c.fill();
  c.fillStyle=PEAU; c.beginPath(); c.arc(0,-286,36,0,7); c.fill(); c.strokeStyle='rgba(0,0,0,.3)'; c.stroke();
  c.fillStyle='#8d5524'; c.strokeStyle='#5c3a1e'; c.lineWidth=3; c.beginPath(); c.roundRect(-32,-345,64,38,6); c.fill(); c.stroke();
  for(const u of [-22,0,22]){ c.beginPath(); c.arc(u,-352,22,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#fff'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-288,6,7,0,0,7); c.fill(); }
  c.fillStyle='#212529'; for(const sx of [-1,1]){ c.beginPath(); c.ellipse(sx*12,-287,3.5,4.5,0,0,7); c.fill(); }
  c.strokeStyle='#fff'; c.lineWidth=3; c.beginPath(); c.arc(0,-274,10,.15*Math.PI,.85*Math.PI); c.stroke();
  c.restore(); }
/* Une gousse de vanille */
function vanilleFp5(c,x,y,L){ c.strokeStyle='#3b2314'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(x-L/2,y); c.quadraticCurveTo(x,y-L*.2,x+L/2,y+L*.05); c.stroke();
  c.strokeStyle='#6b4a2b'; c.lineWidth=5; c.beginPath(); c.moveTo(x-L/2+8,y-3); c.quadraticCurveTo(x,y-L*.2-3,x+L/2-8,y+L*.05-3); c.stroke(); c.lineCap='butt';
  c.fillStyle='#fff9db'; c.strokeStyle='#e8a849'; c.lineWidth=3; for(let k=0;k<5;k++){ const a=k*2*Math.PI/5-Math.PI/2; c.beginPath(); c.ellipse(x+L/2+34+Math.cos(a)*18,y-30+Math.sin(a)*18,15,9,a,0,7); c.fill(); c.stroke(); }
  c.fillStyle='#ffd43b'; c.beginPath(); c.arc(x+L/2+34,y-30,9,0,7); c.fill(); }
/* Une tablette de n parts égales (cols × rangs), la part 0 coloriée en crème vanille */
const GR5={5:[5,1],6:[3,2],8:[4,2],10:[5,2]};
function tabletteFp5(c,x,y,w,h,n,{pris=1,z=1,lueur=0}={}){ const [co,ra]=GR5[n]; grillePartsE(c,x,y,w,h,co,ra,pris,{fond:'#8d5524',bord:'#3b1f0b',coul:'#ffe8a3',z,lueur}); }
const NOMS5={5:'un cinquième',6:'un sixième',8:'un huitième',10:'un dixième'};
/* Une fraction empilée en HTML (pour la carte) */
const fracH5=(n,d)=>`<span style="display:inline-flex;flex-direction:column;align-items:center;vertical-align:middle;line-height:.92;font-size:.74em"><span>${n}</span><span style="border-top:6px solid currentColor;padding:0 10px">${d}</span></span>`;

FILMS['unitaires']=function(outils){
  const DUR={'00-accroche':12.555,'01-nom':7.82,'02-autres':7.36,'03-ecrire':5.98,'04-question':12.75,'04b-reponse':5.69,
    '05-question':14.515,'05b-reponse':5.355,'06-appris':9.92,'07-abonne':6.1};
  const clips=enchainer(.4,Object.keys(DUR),DUR,{'00-accroche':1.1,'01-nom':1.2,'02-autres':1.2,'03-ecrire':1.4,
    '04-question':8.4,'04b-reponse':1.4,'05-question':8.4,'05b-reponse':1.4,'06-appris':1.4});
  const A=Object.fromEntries(clips), {dit,mot}=voixDe(A);
  const [acc,no,au,ec,q1,r1,q2,r2,ap,f]=clips.map(x=>x[1]), FIN=+(f+DUR['07-abonne']+1.5).toFixed(2);
  const fin=x=>A[x]+DUR[x];

  poserClasse(); const tab=cadrePaysageE();
  outils.panneau.style.display='none'; cssCartes();
  const css=document.createElement('style'); css.textContent='#carte .choix{font-size:60px!important;}'; document.head.append(css);

  const m0=(w,n=1)=>mot('00-accroche',w,n), tMathis0=m0('Mathis'), tTab0=m0('tablettes'), tVan0=m0('vanille'), tEgales0=m0('égales'),
    tCinq0=m0('cinq'), tSix0=m0('six'), tHuit0=m0('huit'), tDix0=m0('dix');
  const m1=(w,n=1)=>mot('01-nom',w,n), tCinq1=m1('cinq'), tUne1=m1('une'), tCinquieme1=m1('cinquième'), tBas1=m1('bas'), tNom1=m1('nom');
  const m2=(w,n=1)=>mot('02-autres',w,n), tSix2=m2('six'), tSixieme2=m2('sixième'), tHuit2=m2('huit'), tHuitieme2=m2('huitième'), tDix2=m2('dix'), tDixieme2=m2('dixième');
  const m3=(w,n=1)=>mot('03-ecrire',w,n), tUn3=m3('un'), tBas3=m3('bas');
  const mq1=(w,n=1)=>mot('04-question',w,n), tPartQ1=mq1('part');
  const mr1=(w,n=1)=>mot('04b-reponse',w,n), tB1=mr1('B'), tHuit1=mr1('Huit'), tHuitieme1=mr1('huitième');
  const mq2=(w,n=1)=>mot('05-question',w,n), tDixiemeQ2=mq2('dixième');
  const mr2=(w,n=1)=>mot('05b-reponse',w,n), tA2=mr2('A'), tUne2=mr2('Une'), tDix2r=mr2('dix');
  const mA=(w,n=1)=>mot('06-appris',w,n), tBasA=mA('bas'), tCinqA=mA('cinquième'), tSixA=mA('sixième'), tHuitA=mA('huitième'), tDixA=mA('dixième');
  const finTitre=tMathis0-.08;
  const zz=(T,t)=>T>=t?zoom(T,t,.4):0;
  const fracBoite=(c,x,y,num,den,t,{taille=110,lu=0,luBas=0}={})=>{ const w=taille*(String(den).length>1?2.6:2.1);
    c.fillStyle='rgba(33,37,41,.88)'; c.beginPath(); c.roundRect(x-w/2,y-taille*1.75,w,taille*3.5,taille*.3); c.fill();
    if(lu>0){ c.fillStyle=`rgba(255,212,59,${.4*lu})`; c.beginPath(); c.roundRect(x-w/2+8,y-taille*1.6,w-16,taille*1.45,taille*.2); c.fill(); }
    if(luBas>0){ c.fillStyle=`rgba(255,212,59,${.4*luBas})`; c.beginPath(); c.roundRect(x-w/2+8,y+taille*.15,w-16,taille*1.45,taille*.2); c.fill(); }
    fractionE(c,num,den,x,y,taille,{coul:CRAIE.blanc,coulNum:CRAIE.jaune,coulDen:'#74c0fc',z:t}); };
  const atelier=c=>{ c.fillStyle='#fff4e6'; c.fillRect(-170,0,1396,720); c.fillStyle='#d9a066'; c.fillRect(-170,620,1396,100); c.fillStyle='#8a5a2b'; c.fillRect(-170,620,1396,12); };
  const QUATRE=[[5,tCinqA],[6,tSixA],[8,tHuitA],[10,tDixA]];

  function dessiner(T){ const c=tab.c; tab.effacer();
    if(T>=ap){ /* ce que tu as appris : les quatre fractions et leurs noms */
      const luB=T>=tBasA&&T<tCinqA?.5+.5*Math.sin(T*8):0;
      QUATRE.forEach(([n,t],i)=>{ const x=150+i*252; fracBoite(c,x,320,1,n,zz(T,ap+.1),{taille:72,luBas:luB});
        if(T>=t) ecrire(c,NOMS5[n].replace('un ',''),x,520,46*zz(T,t),'#ffa94d'); });
      tab.maj(); return; }

    if(T>=q2){ /* question 2 : comment écrit-on un dixième ? */
      atelier(c);
      if(T>=tDixiemeQ2){ bandeauE(c,240,110,430,110,1); ecrire(c,'un dixième',240,112,66*zz(T,tDixiemeQ2),'#ffa94d'); }
      if(T<r2) { if(T>=q2+.3) rondNombreE(c,'?',240,360,80,{z:zz(T,q2+.3),coul:'#e8590c'}); }
      else { tabletteFp5(c,240,300,400,190,10);
        fracBoite(c,240,575,T>=tUne2?1:null,T>=tDix2r?10:null,1,{taille:56}); }
      tab.maj(); return; }

    if(T>=q1){ /* question 1 : une tablette en 8, une part coloriée */
      atelier(c); tabletteFp5(c,240,300,420,230,8,{z:zz(T,q1+.3)});
      if(T>=r1&&T>=tHuit1) for(let i=0;i<8;i++){ const t=tHuit1-.3+i*.1; if(T>=t) ecrire(c,String(i+1),240-157.5+(i%4)*105,300-57.5+Math.floor(i/4)*115,52*zz(T,t),i===0?'#5c2d0e':'#ffe8a3'); }
      if(T>=r1&&T>=tHuitieme1) fracBoite(c,240,575,1,8,zz(T,tHuitieme1),{taille:56});
      tab.maj(); return; }

    if(T>=ec){ /* toujours 1 en haut ; en bas, le nombre de parts égales */
      atelier(c); const luH=T>=tUn3&&T<tBas3?1:0, luB=T>=tBas3?1:0;
      QUATRE.forEach(([n],i)=>{ const x=150+i*252; fracBoite(c,x,330,1,n,1,{taille:80,lu:luH,luBas:luB}); });
      if(T>=tUn3) ecrire(c,'1 seule part',528,90,58*zz(T,tUn3),'#e67700');
      if(T>=tBas3) ecrire(c,'le nombre de parts égales',528,600,52*zz(T,tBas3),'#1864ab');
      tab.maj(); return; }

    if(T>=au){ /* en six, en huit, en dix */
      atelier(c);
      [[6,tSix2,tSixieme2],[8,tHuit2,tHuitieme2],[10,tDix2,tDixieme2]].forEach(([n,t,tn],i)=>{ if(T<t) return; const x=190+i*338;
        tabletteFp5(c,x,170,270,140,n,{z:zz(T,t)});
        if(T>=tn){ fracBoite(c,x,400,1,n,zz(T,tn),{taille:56}); ecrire(c,NOMS5[n],x,580,44*zz(T,tn),'#c92a2a'); } });
      tab.maj(); return; }

    if(T>=no){ /* coupée en cinq : une part, c'est un cinquième ; le 5 du bas donne le nom */
      atelier(c); tabletteFp5(c,300,320,480,160,5,{pris:T>=tUne1?1:0});
      if(T>=tCinq1) rondNombreE(c,'5',300,140,50,{z:zz(T,tCinq1)});
      if(T>=tCinquieme1){ const cl=T>=tBas1?.5+.5*Math.sin((T-tBas1)*6):0; fracBoite(c,780,300,1,5,zz(T,tCinquieme1),{taille:90,luBas:cl});
        ecrire(c,'un cinquième',780,560,60*zz(T,tCinquieme1),'#c92a2a'); }
      if(T>=tNom1){ bandeauE(c,300,560,500,96,1); ecrire(c,'le nombre du bas',300,562,48*zz(T,tNom1),'#74c0fc'); }
      tab.maj(); return; }

    /* l'atelier : Mathis, la vanille, les tablettes en 5, 6, 8 et 10 */
    atelier(c);
    if(T>=tMathis0-.3) chocolatierFp5E(c,150,705,1.5,{T,tend:T>=tTab0?1:0});
    if(T>=tVan0){ vanilleFp5(c,600,590,240); ecrire(c,'vanille',640,665,44*Math.min(1,zz(T,tVan0)),'#5c2d0e'); }
    if(T>=tTab0&&T<tCinq0) tabletteFp5(c,640,300,420,220,8,{pris:0,z:zz(T,tTab0)});
    [[5,tCinq0],[6,tSix0],[8,tHuit0],[10,tDix0]].forEach(([n,t],i)=>{ if(T<t) return; const x=470+(i%2)*340, y=190+Math.floor(i/2)*250;
      tabletteFp5(c,x,y,270,150,n,{pris:0,z:zz(T,t)}); rondNombreE(c,String(n),x,y-112,38,{z:zz(T,t)}); });
    if(T>=tEgales0&&T<tCinq0){ bandeauE(c,640,560,440,96,1); ecrire(c,'parts égales',640,562,58*zz(T,tEgales0),CRAIE.ok); }
    tab.maj();
  }

  const qa=dit('04-question'), qb=dit('05-question'), ra=dit('04b-reponse'), rb=dit('05b-reponse');
  qa('Question !'); const phrase1=[qa("Comment s'appelle cette part ?")];
  qa.jusque('Mets'); const pause1=[qa('Mets pause, et choisis !')];
  qb('Question !'); const phrase2=[qb('Comment écrit-on un dixième ?')];
  qb.jusque('Mets'); const pause2=[qb('Mets pause, et choisis !')];
  ra('Réponse B !'); const rep1=[phraseE(`8${NBp5}parts égales${NBp5}:`,[tHuit1,mr1('égales')]),ra.jusque('une')("une part, c'est un huitième.")];
  rb('Réponse A !'); const rep2=[rb('Une part,'),rb(`en haut${NBp5};`),phraseE(`10${NBp5}parts égales,`,[tDix2r,mr2('égales')]),phraseE('en bas.',[mr2('en',2),mr2('bas')])];
  const tqa=(w,n=1)=>mot('04-question',w,n)-q1, tqb=(w,n=1)=>mot('05-question',w,n)-q2;
  const questions=[
    { qc:'04-question',rc:'04b-reponse',finR:fin('04b-reponse')+.8,cpt:fin('04-question')+.1,rebours:8,bonne:1,tBon:tB1-r1,
      phrase:phrase1,pause:pause1,
      choix:[['un sixième',tqa('A'),tqa('sixième')],['un huitième',tqa('B'),tqa('huitième')],['un dixième',tqa('C'),tqa('dixième')]],
      tete:[[r1+.1,'Réponse '],[tB1,'B !']],reponse:rep1,suite:[] },
    { qc:'05-question',rc:'05b-reponse',finR:fin('05b-reponse')+.8,cpt:fin('05-question')+.1,rebours:8,bonne:0,tBon:tA2-r2,
      phrase:phrase2,pause:pause2,
      choix:[[fracH5(1,10),tqb('A'),tqb('bas')],[fracH5(10,1),tqb('B'),tqb('bas',2)],[fracH5(1,5),tqb('C'),tqb('bas',3)]],
      tete:[[r2+.1,'Réponse '],[tA2,'A !']],reponse:rep2,suite:[] }
  ];
  const groupes=[groupe(ap+.05,f,30,60,phraseE('Ce que tu as appris',[ap+.05,ap+.05,ap+.05,ap+.05,ap+.05]))];

  miniPaysageE(outils,fin('02-autres')-.3,'Cinquième,<br>sixième…');
  return { clips,FIN,titre:'Les tablettes du chocolatier',ceinture:0,finTitre,groupes,finClip:'07-abonne',
    cuts:[finTitre,no,au,ec,q1,r1,q2,r2,ap,f],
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
