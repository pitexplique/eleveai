/* ============================================================
   « 6e, 16 micros sans vidéo propre » — PAYSAGE 01 : « Lire et écrire les grands nombres » (entier_lire_ecrire), ceinture verte, 23/12/2026.
   Voix : manim/voix/6e-entier-lire-ecrire.json (Julie −6). Socle : films/6e-sm-paysage.js (filmAlgebreP du lot 6).
   Bastien, apiculteur (combinaison blanche, chapeau à voile, enfumoir) : 40 ruches de 50 000 abeilles = 2 000 000 ;
   les groupes de 3 chiffres depuis la DROITE : unités, mille, millions ; 12 450 000 ; les zéros qu'on n'entend pas (3 000 005).
   Q1 → C (3 040 005) ; piège : 1 008 600 se découpe depuis la droite ; Q2 → A (2 millions 70 mille 300) ; défi : 100 000 000, 8 zéros.
   Couleurs des classes : millions violet, mille orange, unités bleu (les craies des rangs). Pendant une question, x < 512.
   Dessins propres à ce film : préfixe smA.
   ============================================================ */
const SMA_MIL='#b197fc', SMA_K='#ffc078', SMA_U='#74c0fc';
/* Bastien, apiculteur : combinaison blanche, chapeau à large bord et voile grillagé, gants jaunes, l'enfumoir à la main */
function smABastien(c,x,yBas,s,T,bras='bas'){ alPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#6b4a2b',coiffure:'court',haut:'#f1f3f5',bas:'#dee2e6',chaussures:'#495057',bras,T,
  tete:c=>{ c.strokeStyle='rgba(0,0,0,.18)'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-250); c.lineTo(0,-110); c.stroke();
    c.fillStyle='#ced4da'; c.fillRect(-30,-200,22,18); c.fillRect(8,-200,22,18);
    c.fillStyle='rgba(33,37,41,.28)'; c.beginPath(); c.moveTo(-52,-316); c.lineTo(52,-316); c.lineTo(44,-246); c.lineTo(-44,-246); c.closePath(); c.fill();
    c.strokeStyle='rgba(33,37,41,.45)'; c.lineWidth=1.5; for(let xx=-44;xx<=44;xx+=8){ c.beginPath(); c.moveTo(xx,-316); c.lineTo(xx*.86,-248); c.stroke(); }
    for(let yy=-306;yy<=-250;yy+=8){ c.beginPath(); c.moveTo(-50,yy); c.lineTo(50,yy); c.stroke(); }
    c.fillStyle='#f8f9fa'; c.strokeStyle='#adb5bd'; c.lineWidth=3; c.beginPath(); c.ellipse(0,-318,66,13,0,0,7); c.fill(); c.stroke();
    c.beginPath(); c.arc(0,-326,34,Math.PI,0); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#fcc419'; c.beginPath(); c.arc(-44,-140,14,0,7); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#fcc419'; c.beginPath(); c.arc(x,y,14,0,7); c.fill();
    c.fillStyle='#adb5bd'; c.strokeStyle='#495057'; c.lineWidth=3; c.beginPath(); c.roundRect(x+6,y-6,34,56,6); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x+10,y-6); c.lineTo(x+23,y-26); c.lineTo(x+36,y-6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='rgba(233,236,239,.55)'; const b=Math.sin(T*2)*4; for(const [dx,dy,r] of [[26,-38,9],[34,-56,12],[28,-78,14]]){ c.beginPath(); c.arc(x+dx+b,y+dy,r,0,7); c.fill(); } }}); }
/* Une fleur (tige, pétales) : pied en (x, yBas), hauteur h */
function smAFleur(c,x,yBas,h,coul='#f783ac'){ c.strokeStyle='#2f9e44'; c.lineWidth=6; c.beginPath(); c.moveTo(x,yBas); c.lineTo(x,yBas-h); c.stroke();
  c.fillStyle='#2f9e44'; c.beginPath(); c.ellipse(x+14,yBas-h*.45,14,6,-.5,0,7); c.fill();
  c.fillStyle=coul; for(let k=0;k<6;k++){ const a=k*Math.PI/3; c.beginPath(); c.ellipse(x+Math.cos(a)*16,yBas-h+Math.sin(a)*16,12,9,a,0,7); c.fill(); }
  c.fillStyle='#fab005'; c.beginPath(); c.arc(x,yBas-h,10,0,7); c.fill(); }
/* Les groupes de 3 chiffres dans leurs cases : g = [{s, t (chiffres), tB (case), coul, nom, tN}], de GAUCHE à droite ; (cx, y) = centre de la ligne.
   minW = largeur minimale d'une case ; les noms de classe sous les cases. Renvoie les centres x des cases. */
function smAGroupes(c,T,{cx,y,taille,g,minW=0,gap=34,tailleNom=48,dyNom=null,flou=false}){
  c.font=`800 ${taille}px "Segoe UI"`; const ws=g.map(q=>Math.max(minW,c.measureText(q.s.replace(/·/g,'0')).width+44)), h=taille*1.32;
  const W=ws.reduce((a,b)=>a+b,0)+gap*(g.length-1); let xx=cx-W/2; const cs=[];
  g.forEach((q,i)=>{ const w=ws[i], m=xx+w/2; cs.push(m); xx+=w+gap;
    if(q.tB!=null&&T>=q.tB){ const u=alAp(T,q.tB,.35); c.save(); c.globalAlpha=u; c.fillStyle='rgba(255,255,255,.06)'; c.strokeStyle=q.coul||AL_BLANC; c.lineWidth=6;
      c.beginPath(); c.roundRect(m-w/2,y-h/2,w,h,16); c.fill(); c.stroke(); c.restore(); }
    if(q.t==null||T>=q.t){ const z=q.t!=null?Math.min(1.1,alZ(T,q.t)):1; ecrire(c,q.s,m,y+3,taille*z,q.coulS||q.coul||AL_BLANC); }
    if(q.nom&&q.tN!=null&&T>=q.tN) etiqCraie(c,q.nom,m,y+(dyNom??h/2+tailleNom*.9),tailleNom*Math.min(1.1,alZ(T,q.tN)),q.coul||AL_BLANC); });
  return cs; }
/* Une flèche de craie horizontale de x1 vers x2 (tracée de u = 0 à 1), pointe au bout */
function smAFleche(c,x1,x2,y,u=1,coul=AL_TOTAL,lw=8){ if(u<=0) return; u=Math.min(1,u); const x=x1+(x2-x1)*u, s=Math.sign(x2-x1);
  c.strokeStyle=coul; c.fillStyle=coul; c.lineWidth=lw; c.lineCap='round'; c.beginPath(); c.moveTo(x1,y); c.lineTo(x,y); c.stroke();
  c.beginPath(); c.moveTo(x+s*8,y); c.lineTo(x-s*24,y-18); c.lineTo(x-s*24,y+18); c.closePath(); c.fill(); }

FILMS['entier-lire-ecrire']=function(outils){
  { const css=document.createElement('style'); css.textContent='body #carte .choix .long{display:block!important;}'; document.head.append(css); }
  const DUR={'00-garde':10.715,'01-situation':16.105,'02-classes':19.985,'03-lire':17.63,'04-zeros':16.095,'05-question':21.405,'05b-reponse':21.265,
    '06-piege':18.33,'07-question':23.03,'07b-reponse':17.15,'08-defi':13.295,'08b-correction':12.35,'09-finale':15.635,'10-abonne':6.1};
  const V=rsVoix(); let S0=null; const K=(cl,i)=>V.K(S0.A)(cl,i);
  const zz=alZ, ap=alAp, JA=AL_TOTAL, OK=AL_OK, RO=AL_FAUX, N='\u00a0';
  const nb=s=>s.replace(/ /g,N);
  /* une ligne de carte faite à la main : le texte et l'instant de chacun de ses mots */
  const ph=(txt,...ts)=>[ts[0],ts[ts.length-1],txt,ts];
  /* les 40 ruches (8 × 5) : on les compte, il y en a bien 40 */
  const ruches40=(c,T,t0)=>{ let n=0; for(let r=0;r<5;r++) for(let k=0;k<8;k++){ const ti=t0+n*.025; n++; if(T<ti) continue;
    c.save(); c.globalAlpha=ap(T,ti,.25); alRuche(c,566+k*72,316+r*82,38,50); c.restore(); } return n; };

  const film=filmAlgebreP(outils,{ DUR, titre:'Lire et écrire les grands nombres', ceinture:3,
    mini:'2 000 000 :<br>tu sais le lire ?', tMini:S=>S.e1+19.2,
    questions:[
      { choix:[nb('3 400 005'),nb('340 005'),nb('3 040 005')], bonne:2, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('05-question'); d('Question !'); return [d('Une colonie géante'),d('compte 3 millions'),d('40 mille 5 abeilles.'),d('Comment s’écrit'),d('ce nombre en chiffres ?')]; },
        reponse:S=>{ S0=S; const r=i=>K('05b-reponse',i); return [ph('Millions : 3.',r(3),r(3),r(4)),ph('Mille : 040.',r(5),r(6),r(12)),ph('Unités : 005.',r(13),r(14),r(17)),ph(`Donc 3${N}040${N}005.`,r(18),r(19))]; } },
      { choix:['2 millions<br>70 mille 300','2 millions<br>700 mille 300','207 mille 300'].map(s=>`<span class="long">${nb(s)}</span>`), bonne:0, lettres:[1,1,1],
        phrase:S=>{ S0=S; const d=S.d('07-question'); d('Question !'); const q=i=>K('07-question',i); return [d('En une saison, les abeilles'),d('de Bastien volent'),ph(nb('2 070 300')+' km en tout.',q(9),q(12),q(13),q(14)),ph('Comment se lit',q(15),q(16),q(17)),ph('ce nombre ?',q(18),q(19),q(19))]; },
        reponse:S=>{ S0=S; const r=i=>K('07b-reponse',i); return [ph('Depuis la droite :',r(2),r(3),r(4)),ph('300, puis 070, puis 2.',r(5),r(6),r(7),r(8),r(9))]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris : les 3 cases depuis la droite, le nom de chaque classe, le groupe vide = 000 */
        const kf=i=>K('09-finale',i);
        smAGroupes(c,T,{cx:528,y:250,taille:84,minW:260,gap:40,g:[
          {s:'• • •',tB:kf(10)+.6,t:kf(10)+.6,coul:SMA_MIL,nom:'millions',tN:kf(19)},{s:'• • •',tB:kf(10)+.3,t:kf(10)+.3,coul:SMA_K,nom:'mille',tN:kf(18)},
          {s:'• • •',tB:kf(10),t:kf(10),coul:SMA_U,nom:'unités',tN:kf(17)}]});
        if(T>=kf(13)) smAFleche(c,1000,56,150,ap(T,kf(13),1.2),JA,7);
        if(T>=kf(13)) etiqCraie(c,'en partant de la droite',528,150,48*zz(T,kf(13)),JA);
        alProg(c,[[kf(21),'je lis'],[kf(23),'je lis chaque groupe,'],[kf(26),'je lis chaque groupe, puis le nom'],[kf(29),'je lis chaque groupe, puis le nom de sa classe']],T,528,490,50,AL_BLANC);
        if(T>=kf(33)) rsLigne(c,T,[{s:'un groupe vide',t:kf(33)},{s:'=',t:kf(34)},{s:'000',t:kf(37),coul:OK}],528,610,72);
        return; }
      if(T>=S.co){ /* correction : 100 | 000 | 000 ; 100 000 000 ; 8 zéros */
        alBandeauDefi(c,T,S.co,'Correction');
        const kc=i=>K('08b-correction',i);
        smAGroupes(c,T,{cx:528,y:225,taille:96,minW:250,gap:40,g:[
          {s:'100',t:kc(5),tB:kc(4),coul:SMA_MIL,nom:'millions',tN:kc(4)},{s:'000',t:kc(7),tB:kc(7),coul:SMA_K,nom:'mille',tN:kc(10)},
          {s:'000',t:kc(12),tB:kc(12),coul:SMA_U,nom:'unités',tN:kc(15)}]});
        if(T>=kc(16)){ /* chaque chiffre dans sa place fixe (un peu d'air entre eux) ; au mot « 8 », les zéros passent en vert et se numérotent, sans halo */
          const z=Math.min(1.1,zz(T,kc(16))), t=104*z, s='100'+N+'000'+N+'000', ec=10; c.font=`800 104px "Segoe UI"`;
          const ws=[...s].map(ch=>c.measureText(ch).width+ec), W=ws.reduce((a,b)=>a+b,0)-ec; let x=528-W/2, n=0;
          [...s].forEach((ch,i)=>{ const w=ws[i]-ec; if(ch==='0'){ n++; if(T>=kc(21)){ const tn=kc(21)-.9+n*.11; if(T>=tn) ecrire(c,String(n),x+w/2,430,36,OK); } }
            ecrire(c,ch,x+w/2,515,t,ch==='0'&&T>=kc(21)?OK:AL_BLANC); x+=ws[i]; }); }
        if(T>=kc(21)) etiqCraie(c,'8 zéros !',528,640,62*zz(T,kc(21)),OK);
        return; }
      if(T>=S.de){ /* le défi : 100 millions de ruches dans le monde */
        alBandeauDefi(c,T,S.de);
        const kd=i=>K('08-defi',i);
        c.save(); c.translate(105,385); c.scale(.87,.87); c.translate(-150,-370);
        if(T>=kd(4)){ const u=ap(T,kd(4),.6); c.save(); c.globalAlpha=u; c.fillStyle='#1c7ed6'; c.beginPath(); c.arc(150,370,190,0,7); c.fill();
          c.fillStyle='#51cf66'; for(const [x,y,rx,ry,a] of [[90,300,70,48,.4],[210,420,60,80,-.3],[100,470,40,30,0],[230,280,40,24,.6]]){ c.beginPath(); c.ellipse(x,y,rx,ry,a,0,7); c.fill(); }
          c.restore(); }
        if(T>=kd(11)){ for(const [x,y] of [[70,300],[190,410],[95,465],[225,290]]) alRuche(c,x,y+28,34,44); }
        c.restore();
        if(T>=kd(6)) etiqCraie(c,'le monde',105,180,48*zz(T,kd(6)),AL_BLANC);
        smABastien(c,1022,705,1.1,T,'bas');
        if(T>=kd(11)) rsLigne(c,T,[{s:'100 millions',t:kd(11),coul:SMA_MIL},{s:'de ruches',t:kd(14)}],600,200,58);
        if(T>=kd(19)) etiqCraie(c,'en chiffres : ?',600,330,58*zz(T,kd(19)),JA);
        if(T>=kd(22)) etiqCraie(c,'combien de zéros ?',600,450,58*zz(T,kd(22)),OK);
        return; }
      if(T>=S.q2){ /* question 2 : les abeilles volent 2 070 300 km ; réponse : 300, puis 070, puis 2 */
        const kq=i=>K('07-question',i), kr=i=>K('07b-reponse',i);
        if(T<S.r2){ smABastien(c,20,705,1.0,T,'montre');
          alRuche(c,272,705,120,200);
          c.strokeStyle='rgba(255,212,59,.55)'; c.lineWidth=4; c.setLineDash([10,10]); c.beginPath(); c.moveTo(300,470); c.bezierCurveTo(370,410,340,360,462,345); c.stroke(); c.setLineDash([]);
          for(const [x,y,s] of [[305,452,1.6],[362,406,1.6],[418,370,1.6],[470,345,1.6]]) alAbeille(c,x,y,s,T);
          if(T>=kq(9)) etiqCraie(c,nb('2 070 300 km'),206,95,58*zz(T,kq(9)),JA);
          if(T>=kq(13)) ecrire(c,'en tout',206,170,48*zz(T,kq(13)),AL_BLANC);
          if(T>=kq(17)) etiqCraie(c,'on le lit : ?',250,255,52*zz(T,kq(17)),JA);
          return; }
        if(T>=kr(2)) smAFleche(c,480,-60,70,ap(T,kr(2),1),JA,7);
        if(T>=kr(2)) etiqCraie(c,'depuis la droite',206,70,48*zz(T,kr(2)),JA);
        smAGroupes(c,T,{cx:206,y:205,taille:82,gap:26,g:[{s:'2',t:kr(9),tB:kr(9),coul:SMA_MIL},{s:'070',t:kr(7),tB:kr(7),coul:SMA_K},{s:'300',t:kr(5),tB:kr(5),coul:SMA_U}]});
        alProg(c,[[kr(10),'2 millions']],T,206,335,58,SMA_MIL);
        alProg(c,[[kr(12),'70 mille'],[kr(14),'70 mille 300']],T,206,410,58,OK);
        if(T>=kr(15)){ rsLigne(c,T,[{s:'B :',t:kr(15),coul:RO},{s:'700 mille',t:kr(17),coul:RO},{s:'✗',t:kr(19),coul:RO}],206,520,50);
          if(T>=kr(21)) etiqCraie(c,'le groupe est 070',206,585,48*zz(T,kr(21)),SMA_K); }
        if(T>=kr(26)) rsLigne(c,T,[{s:'C :',t:kr(26),coul:RO},{s:'oublie les millions',t:kr(27),coul:RO}],206,668,44);
        return; }
      if(T>=S.pi){ /* le piège : 1008600 se découpe depuis la DROITE */
        alBandeauPiege(c,T,S.pi);
        const kp=i=>K('06-piege',i);
        if(T>=kp(3)&&T<kp(10)) etiqCraie(c,'on ne découpe pas depuis la gauche',528,200,54*zz(T,kp(3)),AL_ECART);
        if(T>=kp(10)&&T<kp(18)) ecrire(c,'1008600',528,250,120*Math.min(1.1,zz(T,kp(10))),AL_BLANC);
        if(T>=kp(18)){ smAGroupes(c,T,{cx:528,y:250,taille:110,minW:250,gap:40,g:[
            {s:'1',t:kp(18),tB:kp(22),coul:SMA_MIL,coulS:AL_BLANC,nom:'1 million',tN:kp(24)},{s:'008',t:kp(18),tB:kp(20),coul:SMA_K,coulS:AL_BLANC,nom:'8 mille',tN:kp(26)},
            {s:'600',t:kp(18),tB:kp(18),coul:SMA_U,coulS:AL_BLANC,nom:'600',tN:kp(28)}]}); }
        if(T>=kp(13)) smAFleche(c,1010,80,150,ap(T,kp(13),1.3),JA,7);
        if(T>=kp(29)){ ecrire(c,'depuis la gauche :',265,560,52*zz(T,kp(29)),AL_BLANC);
          const W=rsLigne(c,T,[{s:'100',t:kp(30),coul:RO},{s:'860',t:kp(30),coul:RO},{s:'0',t:kp(30),coul:RO}],800,560,70);
          if(T>=kp(34)){ alBarreTrait(c,T,kp(34),800,560,W+30); etiqCraie(c,'mauvaises classes !',800,650,50*zz(T,kp(34)),RO); } }
        return; }
      if(T>=S.q1){ /* question 1 : une colonie géante de 3 millions 40 mille 5 abeilles */
        const kq=i=>K('05-question',i), kr=i=>K('05b-reponse',i);
        if(T<S.r1){ smABastien(c,40,705,1.15,T,'montre');
          alRuche(c,340,705,170,300,'#e8590c');
          for(const [x,y,s] of [[300,340,1.6],[392,330,1.6],[238,300,1.4],[450,300,1.4],[345,285,1.5]]) alAbeille(c,x,y,s,T);
          alProg(c,[[kq(5),'3 millions']],T,230,70,56,SMA_MIL);
          alProg(c,[[kq(7),'40 mille']],T,230,140,56,SMA_K);
          alProg(c,[[kq(9),'5 abeilles']],T,230,210,56,SMA_U);
          return; }
        rsLigne(c,T,[{s:'millions :',t:kr(3),coul:SMA_MIL},{s:'3',t:kr(4),coul:SMA_MIL}],206,80,58);
        rsLigne(c,T,[{s:'mille :',t:kr(6),coul:SMA_K},{s:'40',t:kr(7),coul:SMA_K},{s:'→',t:kr(12),coul:SMA_K},{s:'040',t:kr(12),coul:OK}],206,160,58);
        rsLigne(c,T,[{s:'unités :',t:kr(14),coul:SMA_U},{s:'5',t:kr(15),coul:SMA_U},{s:'→',t:kr(17),coul:SMA_U},{s:'005',t:kr(17),coul:OK}],206,240,58);
        smAGroupes(c,T,{cx:206,y:360,taille:80,gap:22,g:[{s:'3',t:kr(19),tB:kr(19),coul:SMA_MIL},{s:'040',t:kr(19),tB:kr(19),coul:SMA_K},{s:'005',t:kr(19),tB:kr(19),coul:SMA_U}]});
        if(T>=kr(22)) rsLigne(c,T,[{s:'A :',t:kr(22),coul:RO},{s:'400 mille',t:kr(24),coul:RO},{s:'✗',t:kr(24),coul:RO}],206,475,50);
        if(T>=kr(26)) rsLigne(c,T,[{s:'au lieu de',t:kr(26),coul:AL_BLANC},{s:'40 mille',t:kr(29),coul:OK}],206,540,50);
        if(T>=kr(31)) rsLigne(c,T,[{s:'B :',t:kr(31),coul:RO},{s:'oublie les millions',t:kr(32),coul:RO}],206,630,44);
        return; }
      if(T>=S.e3){ /* les zéros qu'on n'entend pas : « 3 millions 5 » s'écrit 3 000 005 */
        const kz=i=>K('04-zeros',i);
        rsLigne(c,T,[{s:'« 3 millions',t:kz(6),coul:SMA_MIL},{s:'5 »',t:kz(8),coul:SMA_U}],528,90,66);
        if(T>=kz(9)) rsLigne(c,T,[{s:'à l’oral :',t:kz(9)},{s:N+N},{s:'rien entre les deux',t:kz(11),coul:AL_ECART}],528,180,50);
        if(T>=kz(16)) ecrire(c,'à l’écrit :',528,285,54*zz(T,kz(16)),AL_BLANC);
        const vide=T<kz(32);
        smAGroupes(c,T,{cx:528,y:410,taille:100,minW:240,gap:40,g:[
          {s:'3',t:kz(16),tB:kz(18),coul:SMA_MIL,nom:'sauf le premier',tN:kz(25)},
          {s:vide?'_ _ _':'000',t:vide?kz(21):kz(32),tB:kz(18),coul:SMA_K,coulS:vide?AL_BLANC:OK},
          {s:vide?'_ _ 5':'005',t:vide?kz(21):kz(32),tB:kz(18),coul:SMA_U,coulS:vide?AL_BLANC:OK}]});
        if(T>=kz(21)&&T<kz(25)) etiqCraie(c,'3 chiffres par groupe',650,545,50*zz(T,kz(21)),JA);
        if(T>=kz(33)) rsLigne(c,T,[{s:nb('3 000 005'),t:kz(33),coul:OK}],528,650,90);
        return; }
      if(T>=S.e2){ /* lire 12 450 000 : 12, puis 450, puis 000 ; 12 millions 450 mille */
        const kl=i=>K('03-lire',i);
        for(const [x,h,co] of [[-40,120,'#f783ac'],[30,150,'#da77f2'],[1010,150,'#ffa94d'],[1080,120,'#f783ac']]) smAFleur(c,x,700,h,co);
        alAbeille(c,1050,470,1.8,T); alAbeille(c,-10,450,1.8,T);
        if(T>=kl(6)) rsLigne(c,T,[{s:nb('12 450 000'),t:kl(6),coul:JA},{s:N+N},{s:'fleurs',t:kl(9)}],528,85,78);
        smAGroupes(c,T,{cx:528,y:270,taille:104,minW:240,gap:40,g:[
          {s:'12',t:kl(12),tB:kl(12),coul:SMA_MIL,nom:'millions',tN:kl(26)},{s:'450',t:kl(14),tB:kl(14),coul:SMA_K,nom:'mille',tN:kl(26)},
          {s:'000',t:kl(16),tB:kl(16),coul:SMA_U,nom:'unités',tN:kl(26)}]});
        if(T>=kl(18)&&T<kl(27)) alProg(c,[[kl(18),'je lis chaque groupe,'],[kl(21),'je lis chaque groupe, puis sa classe']],T,528,520,50,AL_BLANC);
        rsLigne(c,T,[{s:'12 millions',t:kl(27),coul:SMA_MIL},{s:'450 mille',t:kl(29),coul:SMA_K}],528,520,72);
        return; }
      if(T>=S.e1){ /* 40 × 50 000 = 2 000 000 ; les groupes de 3 chiffres depuis la droite : unités, mille, millions */
        const kc=i=>K('02-classes',i);
        rsLigne(c,T,[{s:'40',t:kc(0)},{s:'×',t:kc(1)},{s:nb('50 000'),t:kc(2)},{s:'=',t:kc(4)},{s:nb('2 000 000'),t:kc(4),coul:JA}],528,85,86);
        if(T>=kc(9)) smAGroupes(c,T,{cx:528,y:290,taille:110,minW:250,gap:40,g:[
          {s:'2',tB:kc(14)+.6,coul:SMA_MIL,nom:'millions',tN:kc(35)},{s:'000',tB:kc(14)+.3,coul:SMA_K,nom:'mille',tN:kc(31)},
          {s:'000',tB:kc(14),coul:SMA_U,nom:'unités',tN:kc(27)}]});
        if(T>=kc(16)) smAFleche(c,1000,56,500,ap(T,kc(16),1.2),JA,7);
        if(T>=kc(16)) etiqCraie(c,'en partant de la droite',528,500,48*zz(T,kc(16)),JA);
        if(T>=kc(38)) etiqCraie(c,'2 millions d’abeilles !',528,630,62*zz(T,kc(38)),OK);
        return; }
      if(T>=S.sit-.35){ /* Bastien, ses ruches, ses abeilles ; 1 ruche = 50 000 abeilles ; 40 ruches */
        const ks=i=>K('01-situation',i);
        smABastien(c,95,705,1.25,T,T>=ks(17)&&T<ks(24)?'montre':'bas');
        if(T>=ks(6)) etiqCraie(c,'apiculteur',95,190,54*zz(T,ks(6)),JA);
        alRuche(c,345,705,150,230);
        for(const [x,y,s] of [[300,380,1.85],[400,360,1.85],[262,300,1.6],[440,280,1.6]]) if(T>=ks(10)) alAbeille(c,x,y,s,T);
        if(T>=ks(14)) alPot(c,482,705,64,86,.9,'miel');
        if(T>=ks(21)) etiqCraie(c,'1 ruche : '+nb('50 000')+' abeilles',765,80,50*zz(T,ks(21)),JA);
        if(T>=ks(26)){ ruches40(c,T,ks(26)); etiqCraie(c,'40 ruches',820,175,52*zz(T,ks(26)),AL_BLANC); }
        if(T>=ks(28)) etiqCraie(c,'en tout : ? abeilles',872,684,46*zz(T,ks(28)),OK);
        return; }
    } });
  /* 23/12 (défaut de socle réglé EN LOCAL) : dans la fin (« Entraîne-toi… »), la main gauche, levée au repos, sortait par le bord gauche de l'écran ;
     ici elle redescend près du corps, à la hanche (la main droite garde son geste, loin du cadre blanc) */
  { const j0=film.jouer, tF=film.cuts[film.cuts.length-1];
    film.jouer=function(P,T,cam){ const r=j0.apply(this,arguments); if(T>=tF&&!window.MINI){ P.mg.set(-.55,1.86,.36); P.cg.set(-.7,1.6,.12); } return r; }; }
  V.rendre();
  return film;
};
