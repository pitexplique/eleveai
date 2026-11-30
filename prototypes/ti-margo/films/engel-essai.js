/* ============================================================
   ENGEL : planche de contrôle (30/11/2026). Pas de voix, pas de film à publier :
   seulement des images fixes pour choisir la variante avec Frédéric.
     CONTROLE=<dossier> node scripts/ti-margo-short.mjs engel-essai planche controle 1 3 5 7 9
   0-2 s : les trois variantes de face ; 2-4 : de trois quarts, il salue et parle ;
   4-6 : content, il montre ; 6-8 : gros plan des têtes ; 8-10 : à côté de Ti Margo.
   ============================================================ */
FILMS.planche=function({el}){
  poserStudio({xMin:-10,xMax:10,ecart:2.5,z:-4});
  const E=['A','B','C'].map(v=>creerEngel({variante:v}));
  const css=document.createElement('style');
  css.textContent='.etq{position:fixed;z-index:6;bottom:46px;transform:translateX(-50%);background:#fff;border:6px solid #34507e;border-radius:30px;padding:8px 30px;font-size:46px;color:#34507e;font-weight:800;white-space:nowrap;}';
  document.head.append(css);
  const etq=E.map((e,i)=>{ const d=el('etq'+i,`${e.variante} · ${e.nom}`); d.classList.add('etq'); return d; });
  return {
    clips:[], FIN:10, titre:'', ceinture:0, finTitre:0, groupes:[], finClip:'aucun',
    question:{ qc:'aucune', rc:'aucune' },
    cuts:[2,4,6,8],
    jouer(P,T,c){
      const plan=Math.floor(T/2);
      scene.cacherOmbre=true; racine.visible=false;
      c.x=0; c.y=1.55; c.d=8.4; c.e=.08;
      E.forEach((e,i)=>{ const p=e.pose; p.x=(i-1)*2.7; e.racine.visible=true;
        if(plan===1){ p.ry=.55; if(i!==1) p.salut=1; p.parle=true; }
        if(plan===2){ p.ry=-.5; p.content=1; p.montre=1; p.queue=1; }
        if(plan===3){ p.regY=.0; }
        if(plan===4){ e.racine.visible=i===0; p.x=1.5; p.ry=-.25; p.salut=1; }
        e.maj(T); });
      if(plan===3){ c.y=2.2; c.d=5.6; c.e=.04; }
      if(plan===4){ racine.visible=true; scene.cacherOmbre=false; scene.x=-1.4; scene.ry=.25; c.y=1.65; c.d=8; }
      etq.forEach((d,i)=>{ d.style.display=(plan===4&&i>0)?'none':''; d.style.left=(plan===4?62:[18.5,50,81.5][i])+'%';
        if(plan===4) d.textContent=i===0?'Engel et Ti Margo':''; });
      if(plan!==4) etq.forEach((d,i)=>d.textContent=`${E[i].variante} · ${E[i].nom}`);
    }
  };
};

/* 30/11 : Engel neutre, une planche par couleur des oreilles et du nez :
     CONTROLE=<dossier> node scripts/ti-margo-short.mjs engel-essai vert controle 1 3 5
     CONTROLE=<dossier> node scripts/ti-margo-short.mjs engel-essai gris controle 1 3 5
   0-2 s : de face, 2-4 : gros plan de la tête, 4-6 : qui salue, à côté de Ti Margo. */
function plancheNeutre(variante){ return function({el}){
  poserStudio({xMin:-10,xMax:10,ecart:2.5,z:-4});
  const e=creerEngel({variante});
  const css=document.createElement('style');
  css.textContent='.etq{position:fixed;z-index:6;bottom:46px;left:50%;transform:translateX(-50%);background:#fff;border:6px solid #34507e;border-radius:30px;padding:8px 30px;font-size:46px;color:#34507e;font-weight:800;white-space:nowrap;}';
  document.head.append(css);
  const d=el('etq0',`Engel · ${e.nom}`); d.classList.add('etq');
  return { clips:[], FIN:6, titre:'', ceinture:0, finTitre:0, groupes:[], finClip:'aucun', question:{qc:'aucune',rc:'aucune'}, cuts:[2,4],
    jouer(P,T,c){ const plan=Math.floor(T/2), p=e.pose;
      scene.cacherOmbre=true; racine.visible=false; c.x=0; c.y=1.6; c.d=6.2; c.e=.08;
      if(plan===1){ c.y=2.2; c.d=3.2; c.e=.04; }
      if(plan===2){ racine.visible=true; scene.cacherOmbre=false; scene.x=-1.4; scene.ry=.25; p.x=1.5; p.ry=-.25; p.salut=1; p.parle=true; c.y=1.65; c.d=8; }
      e.maj(T); } };
}; }
FILMS.vert=plancheNeutre('V'); FILMS.gris=plancheNeutre('G');
