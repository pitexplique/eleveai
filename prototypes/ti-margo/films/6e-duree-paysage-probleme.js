/* ============================================================
   Série Durées 6e — PAYSAGE 04 : « Résoudre un problème d'horaires » (duree_probleme), ceinture verte, 09/12/2026.
   Voix : manim/voix/6e-duree-temps-probleme.json (lot 0, validée le 17/11). Socle : films/6e-duree-paysage.js (filmDureeP).
   Ismaël, chauffeur du car jaune, à La Réunion. Le TABLEAU D'HORAIRES (lignes = arrêts, colonnes = cars) : car 1 Église 6 h 52,
   Mairie 7 h 05, Marché 7 h 18, Collège 7 h 41 ; car 2 trente minutes plus tard (7 h 22, 7 h 35, 7 h 48, 8 h 11).
   Trajet Église → Collège par l'heure ronde : + 8 min, + 41 min = 49 min. Lina arrive à 7 h 10 : le car 1 (7 h 05) est passé,
   elle prend le car 2 (7 h 35). Q1 → A (7 h 35 → 8 h 11 : 25 + 11 = 36 min) ; piège : un horaire dit QUAND, une durée
   COMBIEN DE TEMPS ; Q2 → B (7 h 12 + 14 min = 7 h 26, après 7 h 18 : trop tard) ; défi : le car 1, 34 min d'avance.
   Questions à x < 500.
   ============================================================ */
/* Ismaël, chauffeur : chemise bleu clair, casquette, un volant dans la main */
function pbIsmael(c,x,yBas,s,T,bras='bas'){ duPerso(c,x,yBas,s,{peau:'#8d5524',cheveux:'#212529',coiffure:'court',haut:'#74c0fc',bas:'#364fc7',chaussures:'#212529',bras,T,
  corps:c=>{ c.fillStyle='#1c7ed6'; c.beginPath(); c.moveTo(-8,-252); c.lineTo(8,-252); c.lineTo(4,-200); c.lineTo(0,-192); c.lineTo(-4,-200); c.closePath(); c.fill();
    c.fillStyle='#ffd43b'; c.beginPath(); c.roundRect(14,-238,24,16,4); c.fill(); },
  tete:c=>{ c.fillStyle='#364fc7'; c.beginPath(); c.arc(0,-302,38,Math.PI,0); c.fill(); c.beginPath(); c.roundRect(-8,-306,62,12,6); c.fill();
    c.fillStyle='#ffd43b'; c.beginPath(); c.arc(0,-320,7,0,7); c.fill(); },
  outil:(c,x,y)=>{ c.strokeStyle='#343a40'; c.lineWidth=9; c.beginPath(); c.arc(x+20,y-6,32,0,7); c.stroke(); c.lineWidth=6; c.beginPath(); c.moveTo(x-12,y-6); c.lineTo(x+52,y-6); c.moveTo(x+20,y-6); c.lineTo(x+20,y+26); c.stroke(); } }); }
/* Le car jaune vu de côté : (x, yBas) = le milieu du bas, s (1 → 400 px de long) ; n = le numéro du car */
function pbCar(c,x,yBas,s=1,n=''){ c.save(); c.translate(x,yBas); c.scale(s,s);
  c.fillStyle='#fcc419'; c.strokeStyle='#a06c00'; c.lineWidth=5; c.beginPath(); c.roundRect(-200,-190,400,160,22); c.fill(); c.stroke();
  c.fillStyle='#a5d8ff'; for(let i=0;i<5;i++){ c.beginPath(); c.roundRect(-180+i*68,-170,54,56,8); c.fill(); }
  c.beginPath(); c.roundRect(162,-170,30,90,6); c.fill();
  c.fillStyle='#212529'; c.fillRect(-200,-96,400,12); if(n) ecrire(c,'CAR '+n,-40,-60,34,'#212529');
  for(const wx of [-120,120]){ c.fillStyle='#212529'; c.beginPath(); c.arc(wx,-30,34,0,7); c.fill(); c.fillStyle='#adb5bd'; c.beginPath(); c.arc(wx,-30,14,0,7); c.fill(); }
  c.fillStyle='#ffe066'; c.beginPath(); c.arc(194,-52,8,0,7); c.fill(); c.restore(); }
/* Le TABLEAU D'HORAIRES : coin haut gauche (x, y) ; o = { t (apparition), vus:[[instant de chaque cellule car 1], [car 2]],
   lig: n° de ligne surlignée (0 → 3) , col: n° de colonne surlignée (1 | 2), barre:[lig, col, t] (une cellule barrée : passé),
   rond:[lig, col, t] (une cellule entourée en vert), taille, ws (largeurs), h (hauteur de ligne) } */
const PB_ARRETS=['Église','Mairie','Marché','Collège'], PB_H=[[[6,52],[7,5],[7,18],[7,41]],[[7,22],[7,35],[7,48],[8,11]]];
function pbTableau(c,T,x,y,o={}){ const {t=0,vus=[[0,0,0,0],[0,0,0,0]],lig=-1,col=-1,barre=null,rond=null,taille=46,ws=[260,220,220],h=78,ligT=0,colT=0}=o;
  if(T<t) return; const u=alAp(T,t,.5), W=ws[0]+ws[1]+ws[2], H=h*5; c.save(); c.globalAlpha=u;
  c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(x-10,y-10,W+20,H+20,16); c.fill();
  c.fillStyle='#fcc419'; c.fillRect(x,y,W,h);
  if(lig>=0&&T>=ligT){ c.fillStyle='rgba(255,169,77,.45)'; c.fillRect(x,y+h*(lig+1),W,h); }
  if(col>=1&&T>=colT){ c.fillStyle='rgba(77,171,247,.35)'; c.fillRect(x+ws[0]+(col-1)*ws[1],y,ws[col],H); }
  c.strokeStyle='#495057'; c.lineWidth=3; for(let i=0;i<=5;i++){ c.beginPath(); c.moveTo(x,y+h*i); c.lineTo(x+W,y+h*i); c.stroke(); }
  for(const xx of [x,x+ws[0],x+ws[0]+ws[1],x+W]){ c.beginPath(); c.moveTo(xx,y); c.lineTo(xx,y+H); c.stroke(); }
  ecrire(c,'Arrêt',x+ws[0]/2,y+h/2+2,taille,'#212529'); ecrire(c,'Car 1',x+ws[0]+ws[1]/2,y+h/2+2,taille,'#212529'); ecrire(c,'Car 2',x+ws[0]+ws[1]+ws[2]/2,y+h/2+2,taille,'#212529');
  PB_ARRETS.forEach((a,i)=>{ const yy=y+h*(i+1)+h/2+2; ecrire(c,a,x+ws[0]/2,yy,taille,'#212529');
    for(const k of [0,1]){ const tv=vus[k][i]; if(tv==null||T<tv) continue; const [hh,mm]=PB_H[k][i];
      ecrire(c,duHm(hh,mm),x+ws[0]+k*ws[1]+ws[1]/2,yy,taille*alZ(T,tv),k?'#1864ab':'#212529'); } });
  c.restore();
  if(barre&&T>=barre[2]){ const [l,k]=barre, cx=x+ws[0]+(k-1)*ws[1]+ws[1]/2, cy=y+h*(l+1)+h/2; alBarreTrait(c,T,barre[2],cx,cy,ws[1]-40); }
  if(rond&&T>=rond[2]){ const [l,k]=rond, cx=x+ws[0]+(k-1)*ws[1]+ws[1]/2, cy=y+h*(l+1)+h/2; c.strokeStyle='#2f9e44'; c.lineWidth=7;
    c.beginPath(); c.ellipse(cx,cy,ws[1]/2-6,h/2-4,0,0,2*Math.PI*borne01((T-rond[2])/.5)); c.stroke(); } }

FILMS['probleme']=function(outils){
  const DUR={'00-garde':9.87,'01-situation':13.715,'02-tableau':20.895,'03-duree-du-trajet':16.545,'04-prochain-car':14.755,'05-question':20.48,'05b-reponse':10.665,
    '06-piege':15.86,'07-question':25.32,'07b-reponse':13.06,'08-defi':21.56,'08b-correction':22.465,'09-finale':17.86,'10-abonne':6.1};
  let S0=null; const K=(cl,i)=>S0.k(cl,i);
  const zz=alZ, ap=alAp, TX=60, TY=115, PT={taille:56,ws:[300,260,260],h:92};

  const film=filmDureeP(outils,{ DUR, titre:'Un problème d’horaires', ceinture:3,
    mini:'Le car est passé…<br>combien d’attente&nbsp;?', tMini:S=>S.e1+12,
    questions:[
      { choix:['36 min','76 min','24 min'], bonne:0,
        phrase:S=>{ const d=S.d('05-question'); d('Question !'); const p=[d('Avec le car 2, combien dure le trajet'),d('de la mairie au collège ?'),duPh(d,'Il part à 7 h 35')]; d.saute(-1); return [...p,duPh(d,'et arrive à 8 h 11.')]; },
        reponse:S=>{ const d=S.d('05b-reponse'); d('Réponse A.'); return [duPh(d,'De 7 h 35 à'),duPh(d,'8 h : 25 min.'),duPh(d,'Puis 11 min.'),duPh(d,'En tout : 36 min.')]; } },
      { choix:['<span class="moyen">oui, à 7 h 16</span>','<span class="moyen">non, à 7 h 26</span>','<span class="moyen">oui, à 7 h 26</span>'], bonne:1,
        phrase:S=>{ const d=S.d('07-question'); d('Question !'); return [duPh(d,'Il est 7 h 12.'),duPh(d,'Zoé est à 14 min à pied'),d('de l’arrêt Marché.'),duPh(d,'Le car 1 y passe à 7 h 18.'),d('Peut-elle le prendre ?')]; },
        reponse:S=>{ const d=S.d('07b-reponse'); d('Réponse B.'); return [duPh(d,'7 h 12 + 14 min : 7 h 26.'),duPh(d,'C’est après 7 h 18 :'),d('trop tard.'),duPh(d,'Zoé prendra le car 2, à 7 h 48.')]; } } ],
    dessiner(c,T,S){ S0=S;
      if(T>=S.ap){ /* ce que tu as appris */
        const k9=i=>K('09-finale',i), t1=S.ap+.1;
        pbTableau(c,T,-80,120,{t:t1,vus:[[t1,t1,t1,t1],[t1,t1,t1,t1]],taille:44,ws:[220,190,190],h:72,lig:T>=k9(9)?1:-1,col:T>=k9(14)?2:-1});
        if(T>=k9(9)){ ecrire(c,'ligne = arrêt',860,160,52*zz(T,k9(9)),DU_BLANC); ecrire(c,'colonne = car',860,235,52*zz(T,k9(9)),DU_BLANC); }
        if(T>=k9(18)) ecrire(c,'le 1er horaire APRÈS',845,330,46*zz(T,k9(18)),DU_OK);
        if(T>=k9(28)) ecrire(c,'durée : par l’heure ronde',845,420,38*zz(T,k9(28)),DU_BOND);
        if(T>=k9(36)){ etiqCraie(c,'horaire = QUAND',230,580,54*zz(T,k9(36)),DU_H); }
        if(T>=k9(40)) etiqCraie(c,'durée = COMBIEN DE TEMPS',620,655,40*zz(T,k9(40)),DU_DUREE);
        return; }
      if(T>=S.co){ /* correction : le car 2 n'a que 4 min d'avance (trop court) ; le car 1 : 19 + 15 = 34 min d'avance */
        duBandeauDefi(c,T,S.co,'Correction');
        const k8=i=>K('08b-correction',i), t4=k8(11), tC=k8(17), tF=k8(20), t19=k8(38), t15=k8(41), t34=k8(45);
        const FY=380, J=[40,380,720,980];
        duFrise(c,T,{x1:-90,x2:1140,y:FY,u:ap(T,S.co+.2,.6),taille:48,tailleB:46,
          jalons:[{x:J[0],txt:'7 h 41',t:T>=tF?k8(28):1e9,coul:DU_OK},{x:J[1],txt:'8 h',t:k8(36)},{x:J[2],txt:'8 h 11',t:k8(6),coul:DU_FAUX},{x:J[3],txt:'8 h 15',t:k8(14),coul:DU_DUREE}],
          bonds:[{a:J[2],b:J[3],h:45,t:k8(9),tt:t4,txt:'',coul:DU_FAUX,coulT:DU_FAUX},{a:J[0],b:J[1],h:80,t:k8(31),tt:t19,txt:'+ 19 min'},{a:J[1],b:J[3],h:170,t:k8(40),tt:t15,txt:'+ 15 min'}]});
        if(T>=k8(6)) ecrire(c,'car 2',J[2],FY+120,46*zz(T,k8(6)),DU_FAUX);
        if(T>=tF) ecrire(c,'car 1',J[0],FY+120,46*zz(T,tF),DU_OK);
        if(T>=k8(14)) ecrire(c,'cours',J[3],FY+120,46*zz(T,k8(14)),DU_DUREE);
        if(T>=t4) ecrire(c,T>=tC?'4 min : trop court !':'4 min',820,FY+195,52*zz(T,T>=tC?tC:t4),DU_FAUX);
        if(T>=t34) etiqCraie(c,'car 1 : 34 min d’avance',528,660,62*zz(T,t34),DU_OK);
        return; }
      if(T>=S.de){ /* le défi : les cours à 8 h 15, au moins 10 min d'avance ; car 1 à 7 h 41, car 2 à 8 h 11 */
        duBandeauDefi(c,T,S.de);
        const k=i=>K('08-defi',i);
        pbCar(c,170,420,.8,'');
        if(T>=k(8)) ecrire(c,'cours : 8 h 15',800,180,62*zz(T,k(8)),DU_DUREE);
        if(T>=k(17)) ecrire(c,'au moins 10 min avant',770,265,48*zz(T,k(17)),DU_BLANC);
        if(T>=k(22)) ecrire(c,'car 1 : arrive 7 h 41',770,360,50*zz(T,k(27)),DU_BLANC);
        if(T>=k(30)) ecrire(c,'car 2 : arrive 8 h 11',800,440,54*zz(T,k(34)),'#a5d8ff');
        if(T>=k(37)) etiqCraie(c,'quel car ? combien d’avance ?',528,545,56*zz(T,k(37)),DU_DUREE);
        return; }
      if(T>=S.q2){ /* question 2 : 7 h 12 + 14 min = 7 h 26 ; le car 1 passe au Marché à 7 h 18 : trop tard */
        const k=i=>K('07-question',i), kr=i=>K('07b-reponse',i), FY=380, J=[30,230,430];
        duFrise(c,T,{x1:-90,x2:500,y:FY,u:ap(T,k(3),.5),taille:46,tailleB:50,
          jalons:[{x:J[0],txt:'7 h 12',t:k(3)},{x:J[1],txt:'7 h 18',t:k(22),coul:DU_H},{x:J[2],txt:'7 h 26',t:kr(8),coul:DU_FAUX}],
          bonds:T>=S.r2?[{a:J[0],b:J[2],h:120,t:kr(2),tt:kr(6),txt:'+ 14 min'}]:[]});
        if(T>=k(15)) ecrire(c,'arrêt Marché',210,110,56*zz(T,k(15)),DU_BLANC);
        if(T>=k(16)){ pbCar(c,J[1],FY-30,.42,''); ecrire(c,'car 1',J[1],FY+120,46*zz(T,k(16)),DU_H); }
        if(T<S.r2){ if(T>=k(9)) etiqCraie(c,'Zoé : 14 min à pied',215,560,48*zz(T,k(9)),DU_BLANC); if(T>=k(25)) etiqCraie(c,'à temps ?',210,650,62*zz(T,k(25)),DU_DUREE); return; }
        if(T>=kr(11)) etiqCraie(c,'7 h 26 : après 7 h 18 ✗',215,560,42*zz(T,kr(11)),DU_FAUX);
        if(T>=kr(18)) ecrire(c,'car 2 : 7 h 48',210,650,58*zz(T,kr(18)),DU_OK);
        return; }
      if(T>=S.pi){ /* le piège : un horaire dit QUAND, une durée dit COMBIEN DE TEMPS */
        duBandeauPiege(c,T,S.pi);
        const k=i=>K('06-piege',i);
        duHorloge(c,170,320,165,7,35,{z:ap(T,S.pi+.3,.5)});
        if(T>=k(3)) etiqCraie(c,'horaire = QUAND ?',190,540,44*zz(T,k(3)),DU_H);
        if(T>=k(7)) ecrire(c,'7 h 35',170,612,58*zz(T,k(7)),DU_H);
        if(T>=k(10)){ duFrise(c,T,{x1:540,x2:1140,y:330,u:ap(T,k(10),.5),taille:50,tailleB:50,jalons:[{x:600,txt:'7 h 35',t:k(10)},{x:1060,txt:'8 h 11',t:k(10)+.3}],
          bonds:[{a:600,b:1060,h:80,t:k(10)+.4,tt:k(16),txt:'36 min'}]});
          etiqCraie(c,'durée =',830,470,46*zz(T,k(13)),DU_DUREE); etiqCraie(c,'COMBIEN DE TEMPS ?',830,535,42*zz(T,k(13)),DU_DUREE); }
        if(T>=k(26)) ecrire(c,'un car passé ne revient pas !',700,640,50*zz(T,k(26)),DU_FAUX);
        return; }
      if(T>=S.q1){ /* question 1 : car 2, mairie 7 h 35 → collège 8 h 11 ; 25 + 11 = 36 min */
        const k=i=>K('05-question',i), kr=i=>K('05b-reponse',i), FY=380, J=[45,310,460];
        duFrise(c,T,{x1:-90,x2:500,y:FY,u:ap(T,S.q1+.2,.5),taille:52,tailleB:50,
          jalons:[{x:J[0],txt:'7 h 35',t:k(17)},{x:J[1],txt:'8 h',t:kr(7)},{x:J[2],txt:'8 h 11',t:k(23),dy:60}],
          bonds:T>=S.r1?[{a:J[0],b:J[1],h:90,t:kr(2),tt:kr(9),txt:'+ 25 min'},{a:J[1],b:J[2],h:60,t:kr(11),tt:kr(12),txt:'+ 11',taille:40}]:[]});
        if(T>=k(1)) ecrire(c,'car 2 : mairie → collège',215,130,38*zz(T,k(1)),'#a5d8ff');
        if(T<S.r1){ if(T>=k(5)) etiqCraie(c,'durée ?',210,600,70*zz(T,k(5)),DU_DUREE); return; }
        alProg(c,[[kr(14),'25 + 11'],[kr(16),'25 + 11 = 36 min']],T,210,620,60,DU_OK);
        return; }
      if(T>=S.e3){ /* le prochain car : Lina à la mairie à 7 h 10 ; le car 1 (7 h 05) est passé ; le car 2, 7 h 35 */
        const k=i=>K('04-prochain-car',i), tv=S.sit;
        pbTableau(c,T,TX,TY,{...PT,t:0,vus:[[tv,tv,tv,tv],[tv,tv,tv,tv]],lig:1,ligT:k(4),barre:[1,1,k(18)],rond:[1,2,k(32)]});
        if(T>=k(0)) etiqCraie(c,'Lina, à la mairie : 7 h 10',528,55,52*zz(T,k(0)),DU_DUREE);
        if(T>=k(18)) ecrire(c,'trop tard !',1015,TY+92*2.5,38*zz(T,k(18)),DU_FAUX);
        if(T>=k(20)) ecrire(c,'le 1er horaire APRÈS 7 h 10',528,645,56*zz(T,k(20)),DU_OK);
        return; }
      if(T>=S.e2){ /* la durée du trajet Église → Collège : par l'heure ronde, 8 + 41 = 49 min */
        const k=i=>K('03-duree-du-trajet',i), FY=430, J=[50,320,1020];
        ecrire(c,'Église → Collège (car 1)',528,70,58*zz(T,S.e2),DU_DUREE);
        duFrise(c,T,{x1:-80,x2:1140,y:FY,u:ap(T,S.e2+.2,.6),taille:60,tailleB:58,
          jalons:[{x:J[0],txt:'6 h 52',t:S.e2+.4},{x:J[1],txt:'7 h',t:k(17)},{x:J[2],txt:'7 h 41',t:S.e2+.7}],
          bonds:[{a:J[0],b:J[1],h:80,t:k(12)+.2,tt:k(19),txt:'+ 8 min'},{a:J[1],b:J[2],h:120,t:k(21)+.2,tt:k(28),txt:'+ 41 min'}]});
        alProg(c,[[k(30),'8 min + 41 min'],[k(32),'8 min + 41 min = 49 min']],T,528,620,64,DU_OK);
        return; }
      if(T>=S.e1){ /* le tableau : lignes = arrêts, colonnes = cars ; le car 2 passe 30 min plus tard */
        const k=i=>K('02-tableau',i), t2=k(33);
        pbTableau(c,T,TX,TY,{...PT,t:S.e1+.1,vus:[[k(16),k(20),k(24),k(28)],[t2+.3,t2+.5,t2+.7,t2+.9]],lig:T<k(8)?0:-1,ligT:k(4),col:T>=k(8)&&T<k(13)?1:T>=t2?2:-1,colT:k(8)});
        if(T>=k(4)&&T<k(13)) ecrire(c,T<k(8)?'une ligne = un arrêt':'une colonne = un car',528,58,54*zz(T,T<k(8)?k(4):k(8)),DU_DUREE);
        if(T>=k(35)) etiqCraie(c,'car 2 : 30 min plus tard',528,650,58*zz(T,k(35)),'#a5d8ff');
        return; }
      if(T>=S.sit){ /* Ismaël et son car jaune, à La Réunion ; à chaque arrêt, un tableau */
        const k=i=>K('01-situation',i);
        pbIsmael(c,0,745,1.7,T,T>=k(4)&&T<k(4)+2?'leve':'bas');
        if(T>=k(4)) ecrire(c,'chauffeur du car jaune',580,60,60*zz(T,k(4)),DU_DUREE);
        if(T>=k(9)) ecrire(c,'La Réunion',580,135,50*zz(T,k(9)),DU_OK);
        const xc=T<k(14)?620:620+260*lisse(borne01((T-k(14))/3));
        pbCar(c,Math.min(xc,840),650,1.15,'');
        if(T>=k(19)){ const z=zz(T,k(19)); c.save(); c.translate(1080,650); c.scale(Math.min(1.1,z),Math.min(1.1,z));
          c.fillStyle='#868e96'; c.fillRect(-6,-330,12,330); c.fillStyle='#1971c2'; c.beginPath(); c.roundRect(-70,-420,140,80,12); c.fill(); ecrire(c,'ARRÊT',0,-379,36,'#f8f9fa');
          if(T>=k(23)){ c.fillStyle='#f8f9fa'; c.beginPath(); c.roundRect(-60,-320,120,150,8); c.fill(); c.fillStyle='#fcc419'; c.fillRect(-60,-320,120,26);
            c.strokeStyle='#495057'; c.lineWidth=3; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(-50,-275+i*28); c.lineTo(50,-275+i*28); c.stroke(); } }
          c.restore(); }
        return; }
    } });
  return film;
};
