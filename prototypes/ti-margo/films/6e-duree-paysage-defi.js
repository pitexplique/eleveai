/* ============================================================
   Série Durées 6e — PAYSAGE 05 : « Défi sur les horaires » (duree_defi), ceinture BLEUE, 09/12/2026. (Pas de short : le short
   « diagonale » existe déjà.) Voix : manim/voix/6e-duree-temps-defi.json (lot 0, validée le 17/11). Socle : films/6e-duree-paysage.js.
   Océane, organisatrice de festival : le dernier concert commence à 22 h 40 et dure 2 h 35. Par l'heure ronde PUIS PAR MINUIT :
   + 20 min (23 h), + 1 h (minuit) ; il reste 1 h 15 ; après minuit l'heure repart de 0 → 1 h 15 du matin, LE LENDEMAIN
   (les bandeaux « samedi » / « dimanche » au-dessus de la frise : le jour change, on le voit). Vérification posée : 75 min = 1 h 15,
   22 + 2 + 1 = 25 h… une journée n'a que 24 h → 1 h 15.
   Q1 → B (20 h 25 + 15 min = 20 h 40, + 50 min = 21 h 30) ; piège : 25 h 15 n'existe pas ; Q2 → A (on recule de 3 h 30
   depuis 2 h 10 : 2 h 10 jusqu'à minuit, puis 1 h 20 → 22 h 40 la veille) ; défi : 6 concerts de 40 min, 5 pauses (pas 6) → 21 h 35.
   ⛔ Les blocs du programme ont des longueurs JUSTES (k px par minute) : alVerifier. Questions à x < 500.
   ============================================================ */
/* Océane, organisatrice : t-shirt noir « STAFF », casque-micro, un porte-bloc dans la main */
function fsOceane(c,x,yBas,s,T,bras='bas'){ duPerso(c,x,yBas,s,{peau:'#e0ac69',cheveux:'#5c3d1e',coiffure:'long',haut:'#212529',bas:'#1864ab',chaussures:'#f8f9fa',bras,T,
  corps:c=>{ c.fillStyle='#fcc419'; c.beginPath(); c.roundRect(-30,-232,60,24,5); c.fill(); ecrire(c,'STAFF',0,-219,17,'#212529'); },
  tete:c=>{ c.strokeStyle='#343a40'; c.lineWidth=6; c.beginPath(); c.arc(0,-292,42,Math.PI*1.05,Math.PI*1.95); c.stroke();
    c.fillStyle='#343a40'; c.beginPath(); c.roundRect(-48,-300,14,30,6); c.roundRect(34,-300,14,30,6); c.fill();
    c.lineWidth=4; c.beginPath(); c.moveTo(-41,-275); c.quadraticCurveTo(-36,-250,-12,-254); c.stroke(); c.fillStyle='#e03131'; c.beginPath(); c.arc(-12,-254,5,0,7); c.fill(); },
  outil:(c,x,y)=>{ c.fillStyle='#8c6239'; c.beginPath(); c.roundRect(x-8,y-64,58,76,6); c.fill(); c.fillStyle='#f8f9fa'; c.fillRect(x-2,y-54,46,60);
    c.fillStyle='#adb5bd'; c.fillRect(x+10,y-70,22,12); c.strokeStyle='#868e96'; c.lineWidth=3; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(x+4,y-40+i*12); c.lineTo(x+38,y-40+i*12); c.stroke(); } } }); }
/* La grande scène la nuit : (x, yBas) = le milieu du bas ; w × h ; T pour les projecteurs qui balaient */
function fsScene(c,x,yBas,w,h,T=0,on=1){ const X=x-w/2, Y=yBas-h;
  c.fillStyle='#343a40'; c.fillRect(X,yBas-50,w,50); c.fillStyle='#212529'; c.fillRect(X+20,Y+40,w-40,h-90);
  c.strokeStyle='#adb5bd'; c.lineWidth=8; c.beginPath(); c.moveTo(X,yBas-50); c.lineTo(X,Y); c.lineTo(X+w,Y); c.lineTo(X+w,yBas-50); c.stroke();
  c.lineWidth=3; for(let i=0;i<w;i+=40){ c.beginPath(); c.moveTo(X+i,Y); c.lineTo(X+i+20,Y+20); c.lineTo(X+i+40,Y); c.stroke(); }
  for(let i=0;i<4;i++){ const lx=X+w*(.2+i*.2), a=Math.sin(T*1.3+i*1.7)*.35; c.fillStyle='#ced4da'; c.beginPath(); c.arc(lx,Y+16,12,0,7); c.fill();
    if(on>0){ c.save(); c.globalAlpha=.22*on; c.fillStyle=['#ffd43b','#f783ac','#74c0fc','#8ce99a'][i]; c.beginPath(); c.moveTo(lx,Y+16);
      c.lineTo(lx+Math.sin(a)*h-70,yBas-50); c.lineTo(lx+Math.sin(a)*h+70,yBas-50); c.closePath(); c.fill(); c.restore(); } }
  c.fillStyle='#495057'; c.beginPath(); c.roundRect(X+w*.3,yBas-120,60,70,6); c.roundRect(X+w*.6,yBas-120,60,70,6); c.fill(); }
/* Un bandeau de jour au-dessus de la frise : de x1 à x2, à la hauteur y ; lune ou soleil */
function fsJour(c,x1,x2,y,txt,coul,z=1){ if(z<=0) return; c.save(); c.globalAlpha=Math.min(1,z); c.fillStyle=coul; c.beginPath(); c.roundRect(x1+4,y-34,x2-x1-8,68,14); c.fill();
  ecrire(c,txt,(x1+x2)/2,y+2,46*Math.min(1.12,z),'#f8f9fa'); c.restore(); }
/* Des étoiles fixes sur la nuit (haut de l'ardoise) */
function fsEtoiles(c,T){ c.fillStyle='#fff3bf'; for(let i=0;i<14;i++){ const x=-60+(i*97)%1160, y=130+(i*53)%120, r=2.5+1.5*Math.sin(T*2+i); c.beginPath(); c.arc(x,y,r,0,7); c.fill(); } }

FILMS['defi']=function(outils){
  const DUR={'00-garde':9.5,'01-situation':18.975,'02-jusqu-a-minuit':13.655,'03-apres-minuit':12.405,'04-calcul-pose':20.115,'05-question':24.175,'05b-reponse':9.735,
    '06-piege':12.92,'07-question':21.53,'07b-reponse':13.675,'08-defi':17.53,'08b-correction':25.435,'09-finale':17.47,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp;
  /* la frise de la nuit : 22 h 40 → 23 h → minuit → 1 h 15 ; minuit au milieu */
  const FY=460, J=[40,280,600,1010];
  /* le programme du défi : 6 concerts de 40 min, 5 pauses de 10 min ; k = 3,6 px par minute (concert 144, pause 36) */
  const kP=3.6, WC=40*kP, WP=10*kP, XP=-70;
  alVerifier(kP,[[WC,40,'concert'],[WP,10,'pause'],[6*WC+5*WP,290,'programme']],'défi programme');
  const programme=(c,T,y,tC,tP,nums)=>{ let x=XP; for(let i=0;i<6;i++){ if(T>=tC+i*.15) alBarre(c,x,y,WC,90,{u:ap(T,tC+i*.15,.3),coul:'#b197fc',txt:'40',taille:42});
      x+=WC; if(i<5){ if(tP!=null&&T>=tP+i*.3){ alBarre(c,x,y+20,WP,50,{coul:'#adb5bd',op:.5,lw:4}); if(nums&&T>=nums+i*.35) ecrire(c,String(i+1),x+WP/2,y+128,48*zz(T,nums+i*.35),DU_DUREE); } x+=WP; } } };

  const film=filmDureeP(outils,{ DUR, titre:'Défi sur les horaires', ceinture:4,
    mini:'22 h 40 + 2 h 35…<br>quelle heure ?', tMini:S=>S.e2+4,
    questions:[
      { choix:['22 h 30','21 h 30','21 h 15'], bonne:1,
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); return [duPh(d,'Le groupe 1 joue de 19 h 30 à 20 h 25.'),duPh(d,'Puis 15 min de pause.'),duPh(d,'Puis le groupe 2 joue 50 min.'),d('À quelle heure finit le groupe 2 ?')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse B.'); return [duPh(d,'20 h 25 + 15 min'),duPh(d,'de pause : 20 h 40.'),duPh(d,'Plus 50 min : 21 h 30.')]; } },
      { choix:['22 h 40','23 h 40','5 h 40'], bonne:0,
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [d('Les techniciens'),d('finissent de ranger'),duPh(d,'à 2 h 10 du matin.'),duPh(d,'Ils ont travaillé 3 h 30.'),d('À quelle heure'),d('ont-ils commencé ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse A.'); return [duPh(d,'De 2 h 10, on recule jusqu’à minuit :'),duPh(d,'2 h 10.'),duPh(d,'Il reste 1 h 20 à reculer.'),duPh(d,'Minuit − 1 h 20 : 22 h 40,'),d('la veille.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const k9=i=>K('09-finale',i), t1=S.ap+.1;
        fsJour(c,-80,520,170,'samedi','#364fc7',ap(T,t1,.4)); if(T>=k9(13)) fsJour(c,520,1140,170,'dimanche','#e8590c',zz(T,k9(13)));
        duFrise(c,T,{x1:-80,x2:1140,y:320,u:ap(T,t1,.6),taille:56,tailleB:50,jalons:[{x:100,txt:'23 h',t:t1},{x:520,txt:'minuit',t:t1+.3,coul:DU_DUREE},{x:940,txt:'1 h',t:k9(13)}],
          bonds:[{a:100,b:520,h:70,t:t1+.4,txt:''},{a:520,b:940,h:70,t:k9(15),txt:''}]});
        if(T>=k9(13)) ecrire(c,'après minuit : on repart de 0',528,445,54*zz(T,k9(13)),DU_DUREE);
        if(T>=k9(20)) ecrire(c,'et on change de jour',528,515,54*zz(T,k9(20)),'#ffa8a8');
        if(T>=k9(24)) etiqCraie(c,'pour reculer : les bonds à l’envers',528,595,54*zz(T,k9(24)),DU_BOND);
        if(T>=k9(32)) etiqCraie(c,'les pauses : une de moins que les concerts',528,670,42*zz(T,k9(32)),DU_OK);
        return; }
      if(T>=S.co){ /* correction : 240 min = 4 h ; 5 pauses = 50 min ; 4 h 50 ; 16 h 45 → 17 h, puis 4 h 35 → 21 h 35 */
        duBandeauDefi(c,T,S.co,'Correction');
        const k8=i=>K('08b-correction',i);
        programme(c,T,150,S.co+.2,k8(13),k8(19));
        alProg(c,[[k8(1),'6 × 40'],[k8(6),'6 × 40 = 240 min'],[k8(11),'6 × 40 = 240 min = 4 h']],T,528,350,56,'#d0bfff');
        alProg(c,[[k8(20),'5 pauses'],[k8(22),'5 pauses : 50 min']],T,528,425,56,'#ced4da');
        alProg(c,[[k8(24),'en tout :'],[k8(26),'en tout : 4 h 50']],T,528,500,58,DU_DUREE);
        alProg(c,[[k8(30),'16 h 45 → 17 h'],[k8(36),'16 h 45 → 17 h : 15 min'],[k8(40),'16 h 45 → 17 h : 15 min, reste 4 h 35']],T,528,578,50,DU_BLANC);
        if(T>=k8(48)) etiqCraie(c,'dernier concert : fin à 21 h 35',528,658,60*zz(T,k8(48)),DU_OK);
        return; }
      if(T>=S.de){ /* le défi : ouverture 16 h 45 ; 6 concerts de 40 min ; 10 min de pause entre deux concerts */
        duBandeauDefi(c,T,S.de);
        const k=i=>K('08-defi',i);
        if(T>=k(8)) ecrire(c,'ouverture : 16 h 45',528,165,62*zz(T,k(8)),DU_BLANC);
        programme(c,T,240,k(14),null,null);
        if(T>=k(14)) ecrire(c,'6 concerts de 40 min',528,405,58*zz(T,k(14)),'#d0bfff');
        if(T>=k(19)) ecrire(c,'entre deux concerts : 10 min de pause',528,478,52*zz(T,k(19)),'#ced4da');
        if(T>=k(26)) etiqCraie(c,'fin du dernier concert ?',528,560,58*zz(T,k(26)),DU_DUREE);
        return; }
      if(T>=S.q2){ /* question 2 : on recule de 3 h 30 depuis 2 h 10 du matin → 22 h 40, la veille */
        const k=i=>K('07-question',i), kr=i=>K('07b-reponse',i), Y=430, JQ=[60,265,445];
        const rep=T>=S.r2;
        if(rep){ fsJour(c,-90,JQ[1],210,'la veille','#364fc7',zz(T,kr(25))); fsJour(c,JQ[1],510,210,'le matin','#e8590c',ap(T,S.r2,.4)); }
        duFrise(c,T,{x1:-90,x2:510,y:Y,u:ap(T,k(7),.5),taille:50,tailleB:50,
          jalons:[{x:JQ[2],txt:'2 h 10',t:k(7)},{x:JQ[1],txt:'minuit',t:rep?kr(9):1e9,coul:DU_DUREE},{x:JQ[0],txt:'22 h 40',t:rep?kr(25):1e9,coul:DU_OK}],
          bonds:rep?[{a:JQ[2],b:JQ[1],h:80,t:kr(7),tt:kr(10),txt:'− 2 h 10',taille:40},{a:JQ[1],b:JQ[0],h:80,t:kr(20),tt:kr(22),txt:'− 1 h 20',taille:40}]:[]});
        if(!rep){ if(T>=k(15)) etiqCraie(c,'travail : 3 h 30',210,575,62*zz(T,k(15)),DU_BLANC); if(T>=k(18)) etiqCraie(c,'début ?',210,662,64*zz(T,k(18)),DU_DUREE); return; }
        if(T>=kr(13)) ecrire(c,'3 h 30 − 2 h 10 = 1 h 20',215,610,38*zz(T,kr(13)),DU_BLANC);
        return; }
      if(T>=S.pi){ /* le piège : 25 h 15 n'existe pas ; une journée = 24 h ; après minuit on repart de 0, on change de jour */
        duBandeauPiege(c,T,S.pi);
        const k=i=>K('06-piege',i);
        if(T>=S.pi+.3) alTexteBarre(c,T,k(6),'25 h 15',528,170,92,DU_FAUX);
        if(T>=k(9)) ecrire(c,'une journée : 24 h',528,280,64*zz(T,k(9)),DU_BLANC);
        if(T>=k(15)){ fsJour(c,-80,600,380,'samedi','#364fc7',zz(T,k(15))); if(T>=k(21)) fsJour(c,600,1150,380,'dimanche','#e8590c',zz(T,k(21)));
          duFrise(c,T,{x1:-80,x2:1150,y:530,u:ap(T,k(15),.5),taille:60,jalons:[{x:100,txt:'23 h',t:k(15)},{x:600,txt:'0 h',t:k(16),coul:DU_DUREE},{x:1000,txt:'1 h',t:k(18)}],
            bonds:[{a:100,b:600,h:75,t:k(15)+.3,txt:''},{a:600,b:1000,h:75,t:k(18),txt:''}]});
          if(T>=k(16)) ecrire(c,'minuit',600,655,52*zz(T,k(16)),DU_DUREE); }
        return; }
      if(T>=S.q1){ /* question 1 : groupe 1 de 19 h 30 à 20 h 25, 15 min de pause, groupe 2 50 min */
        const k=i=>K('05-question',i), kr=i=>K('05b-reponse',i);
        if(T>=k(2)) ecrire(c,'groupe 1',215,85,46*zz(T,k(2)),'#d0bfff'); ecrire(c,'19 h 30 → 20 h 25',215,150,46*zz(T,k(2)),'#d0bfff');
        if(T>=k(14)) ecrire(c,'pause : 15 min',210,228,54*zz(T,k(14)),'#ced4da');
        if(T>=k(19)) ecrire(c,'groupe 2 : 50 min',210,305,54*zz(T,k(19)),'#d0bfff');
        if(T<S.r1){ if(T>=k(25)) etiqCraie(c,'fin du groupe 2 ?',215,420,54*zz(T,k(25)),DU_DUREE); return; }
        alProg(c,[[kr(2),'20 h 25 + 15 min'],[kr(10),'20 h 25 + 15 min = 20 h 40']],T,220,430,42,DU_BLANC);
        alProg(c,[[kr(13),'20 h 40 + 50 min'],[kr(16),'20 h 40 + 50 min = 21 h 30']],T,220,515,42,DU_OK);
        return; }
      if(T>=S.e3){ /* on vérifie en posant l'addition : 75 min = 1 h 15 ; 22 + 2 + 1 = 25 h… une journée n'a que 24 h → 1 h 15 */
        const k=i=>K('04-calcul-pose',i), t75=k(10), t25=k(26), t24=k(28), tF=k(40);
        duPose(c,T,300,300,{taille:84,pas:135,entete:S.e3+.2,lignes:[{h:22,m:40,t:S.e3+.2},{s:'+',h:2,m:35,t:S.e3+.4}],trait:S.e3+.7,
          res:{h:T>=tF?1:25,m:T>=k(12)?15:75,th:T>=tF?tF:t25,tm:T>=k(12)?k(12):t75,coul:T>=tF?DU_OK:T>=t25?DU_FAUX:DU_BLANC}});
        if(T>=k(23)) ecrire(c,'+ 1',300-1.5*84,300-80,42*zz(T,k(23)),DU_RET);
        alProg(c,[[k(7),'40 +'],[k(9),'40 + 35'],[t75,'40 + 35 = 75 min']],T,880,170,52,DU_BLANC);
        alProg(c,[[k(12),'75 min'],[k(13),'75 min = 1 h 15']],T,880,250,52,DU_DUREE);
        alProg(c,[[k(18),'22 +'],[k(20),'22 + 2'],[k(21),'22 + 2 + 1'],[t25,'22 + 2 + 1 = 25 h ?']],T,880,340,50,T>=t24?DU_FAUX:DU_BLANC);
        if(T>=t24) ecrire(c,'une journée : 24 h !',860,430,42*zz(T,t24),DU_DUREE);
        if(T>=k(35)) ecrire(c,'minuit est passé',880,510,48*zz(T,k(35)),DU_DUREE);
        if(T>=tF) etiqCraie(c,'il est 1 h 15',880,610,60*zz(T,tF),DU_OK);
        return; }
      if(T>=S.e1){ /* par l'heure ronde, puis par minuit : la frise de la nuit, le jour change */
        const k2=i=>K('02-jusqu-a-minuit',i), k3=i=>K('03-apres-minuit',i), apres=T>=S.e2;
        ecrire(c,'L’heure ronde, puis minuit',528,55,56*zz(T,S.e1),DU_DUREE);
        fsJour(c,-90,J[2],190,'samedi soir','#364fc7',ap(T,S.e1+.2,.4));
        if(T>=k2(7)) fsJour(c,J[2],1160,190,'dimanche','#e8590c',zz(T,k2(7)));
        duFrise(c,T,{x1:-80,x2:1150,y:FY,u:ap(T,S.e1+.3,.7),taille:56,tailleB:52,
          jalons:[{x:J[0],txt:'22 h 40',t:k2(9)},{x:J[1],txt:'23 h',t:k2(13)},{x:J[2],txt:apres&&T>=k3(12)?'minuit = 0 h':'minuit',t:k2(7),coul:DU_DUREE},...(apres?[{x:J[3],txt:'1 h 15',t:k3(22),coul:DU_OK}]:[])],
          bonds:[{a:J[0],b:J[1],h:75,t:k2(8)+.2,tt:k2(15),txt:'+ 20 min'},{a:J[1],b:J[2],h:110,t:k2(17)+.2,tt:k2(22),txt:'+ 1 h'},...(apres?[{a:J[2],b:J[3],h:110,t:k3(9),tt:k3(9)+.6,txt:'+ 1 h 15',coulT:DU_OK}]:[])]});
        if(T>=k2(24)&&!apres) etiqCraie(c,'déjà : 1 h 20',528,640,58*zz(T,k2(24)),DU_DUREE);
        if(apres){ alProg(c,[[k3(2),'2 h 35'],[k3(5),'2 h 35 − 1 h 20'],[k3(9),'2 h 35 − 1 h 20 = 1 h 15']],T,528,610,50,DU_BLANC);
          if(T>=k3(25)) etiqCraie(c,'1 h 15 du matin, le lendemain',528,668,44*zz(T,k3(25)),DU_OK); }
        return; }
      if(T>=S.sit){ /* Océane, la grande scène la nuit ; le dernier concert : 22 h 40, 2 h 35 */
        const k=i=>K('01-situation',i);
        fsEtoiles(c,T); fsScene(c,500,690,460,300,T,T>=k(15)?1:0);
        fsOceane(c,0,745,1.7,T,T>=k(4)&&T<k(4)+2?'leve':'bas');
        if(T>=k(4)) ecrire(c,'organisatrice de festival',560,55,60*zz(T,k(4)),DU_DUREE);
        if(T>=k(17)){ const z=zz(T,k(17)); etiqCraie(c,'dernier concert',925,160,44*z,'#d0bfff');
          if(T>=k(22)) ecrire(c,'début : 22 h 40',925,245,46*zz(T,k(22)),DU_BLANC);
          if(T>=k(27)) ecrire(c,'durée : 2 h 35',925,325,46*zz(T,k(27)),DU_BOND);
          if(T>=k(30)) etiqCraie(c,'fin : ?',925,420,60*zz(T,k(30)),DU_DUREE); }
        return; }
    } });
  return film;
};
