/* Dessins communs aux films Ti Margo « margo-nd-cm1 » et « margo-de-cm1 » (nombres entiers, fractions et décimaux du CM1, lots 1-2 de la fin du CM1, 16/12/2026).
   Relu en dernier, après margo-dessins-ce2-nombres.js (mêmes aides : ecrire, zoom, CRAIE ; droiteNA, mcduNA, fractionE, bandePartsE servent tels quels).
   ⛔ Une seule session écrit ici : la mère du CM1. Un dessin qui manque à un film : fonction LOCALE dans le film, avec le suffixe de l'épisode.
   Couleurs des rangs : dizaines CRAIE.r1 (orange), unités CRAIE.r0 (bleu) comme au CE2 ; dixièmes turquoise, centièmes mauve ; la VIRGULE en rouge vif. */

const COUL_VIRGULE_ND='#ff6b6b';
function coulRangND(r){ return {c:CRAIE.r2,d:CRAIE.r1,u:CRAIE.r0,di:'#63e6be',ce:'#e599f7'}[r]; }
const NOM_RANG_ND={c:'centaines',d:'dizaines',u:'unités',di:'dixièmes',ce:'centièmes'};

/* Le TABLEAU DES RANGS décimal : (x, y) = le centre du tableau ; w = largeur d'une case.
   rangs : liste des colonnes, de gauche à droite, parmi 'c','d','u','di','ce' (par défaut ['u','di','ce']) ;
   chiffres : un caractère par colonne (« '' » = case vide) ; tCh : instant où chaque chiffre paraît (0 = dès le début, même ordre que rangs) ;
   tVirgule : instant où la virgule (rouge, sur le trait entre unités et dixièmes, en bas) paraît ; longs : en-têtes en toutes lettres (sinon « D U , d c ») ;
   lueurs = {rang: 0..1} : la colonne s'éclaire ; coul : couleur des chiffres (sinon celle du rang). Renvoie les centres X des colonnes. */
function tableauND(c,T,x,y,w,chiffres,{rangs=['u','di','ce'],tCh=null,tVirgule=0,longs=true,lueurs={},coul=null,z=1}={}){ const X={}; if(z<=0) return X;
  const n=rangs.length, h=w*1.05, hE=longs?w*.42:w*.5, x0=x-n*w/2, k=Math.min(1,z), courts={c:'C',d:'D',u:'U',di:'d',ce:'c'};
  rangs.forEach((r,i)=>{ X[r]=x0+w*(i+.5); });
  c.save(); c.globalAlpha=k;
  /* en-têtes : une seule taille, le nom le plus long tient dans 84 % de sa colonne (« centièmes » touchait les traits) */
  let tE=w*.34; if(longs){ c.font='800 100px "Segoe UI"'; const L=Math.max(...rangs.map(r=>c.measureText(NOM_RANG_ND[r]).width)); tE=Math.min(40,L>0?w*84/L:w*.16); }
  rangs.forEach((r,i)=>{ const l=lueurs[r]||0;
    c.fillStyle='rgba(255,255,255,.07)'; c.fillRect(x0+i*w,y-h/2,w,h);
    if(l>0){ c.fillStyle=`rgba(255,212,59,${.32*l})`; c.fillRect(x0+i*w,y-h/2-hE,w,h+hE); }
    ecrire(c,longs?NOM_RANG_ND[r]:courts[r],X[r],y-h/2-hE/2,tE,coulRangND(r)); });
  c.strokeStyle=CRAIE.blanc; c.lineWidth=Math.max(3,w*.03); c.strokeRect(x0,y-h/2-hE,n*w,h+hE);
  c.beginPath(); c.moveTo(x0,y-h/2); c.lineTo(x0+n*w,y-h/2); const iv=rangs.indexOf('u')+1; for(let i=1;i<n;i++){ if(i===iv) continue; c.moveTo(x0+i*w,y-h/2-hE); c.lineTo(x0+i*w,y+h/2); } c.stroke();
  /* le trait unités | dixièmes, plus épais et rouge, porte la virgule ; il s'arrête au-dessus d'elle pour qu'on la reconnaisse */
  const iu=rangs.indexOf('u');
  if(iu>=0&&iu<n-1){ const xv=x0+(iu+1)*w;
    c.strokeStyle=COUL_VIRGULE_ND; c.lineWidth=Math.max(5,w*.05); c.beginPath(); c.moveTo(xv,y-h/2-hE); c.lineTo(xv,T>=tVirgule?y+h*.1:y+h/2); c.stroke();
    if(T>=tVirgule) ecrire(c,',',xv,y+h*.08,w*.85*zoom(T,tVirgule,.4),COUL_VIRGULE_ND); }
  rangs.forEach((r,i)=>{ const s=chiffres[i]; if(s==null||s==='') return; const t=tCh?tCh[i]:0; if(T<t) return;
    ecrire(c,String(s),X[r],y+h*.04,w*.62*zoom(T,t,.4),coul||coulRangND(r)); });
  c.restore(); return X; }

/* Un NOMBRE DÉCIMAL écrit en grand, la virgule en rouge vif, chaque chiffre de la couleur de son rang (si rangs=true).
   texte : « 2,75 », « 12,45 », « 0,05 » (espaces de milliers permis) ; (x, y) = le centre ; lueurs = {indice du caractère: 0..1}. Renvoie la largeur. */
function decimalND(c,texte,x,y,taille=110,{rangs=false,coul=CRAIE.blanc,z=1,lueurs={}}={}){ if(z<=0) return 0;
  const s=String(texte), t=taille*Math.min(1.15,z), pas=t*.6, larg=[...s].reduce((a,ch)=>a+(ch===','?pas*.55:ch===' '?pas*.35:pas),0);
  const iv=s.indexOf(','), entiers=(iv<0?s:s.slice(0,iv)).replace(/ /g,'');
  let xx=x-larg/2, ie=0, id=0;
  [...s].forEach((ch,i)=>{ const w=ch===','?pas*.55:ch===' '?pas*.35:pas, cx=xx+w/2;
    if((lueurs[i]||0)>0){ c.fillStyle=`rgba(255,212,59,${.35*lueurs[i]})`; c.beginPath(); c.roundRect(cx-w/2-4,y-t*.62,w+8,t*1.24,10); c.fill(); }
    if(ch===',') ecrire(c,',',cx,y,t,COUL_VIRGULE_ND);
    else if(ch!==' '){ let r=null;
      if(rangs){ if(iv<0||i<iv){ const p=entiers.length-1-ie; r=['u','d','c'][p]||null; ie++; } else { r=['di','ce'][id]||null; id++; } }
      ecrire(c,ch,cx,y,t,r?coulRangND(r):coul); }
    xx+=w; });
  return larg; }
