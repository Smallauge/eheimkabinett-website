/* ---------------------------------------------------------------
   DIE FÄLLE – neuester Fall zuerst. Wird von Startseite und Fälle-Seite genutzt.
   Neuer Fall: einen Block kopieren und oben einfügen.
   yt          = YouTube-Video-ID des Rätsels (das hinter "watch?v=")
   loesung     = YouTube-Video-ID der Lösung, oder "" solange es keine gibt
   loesungText = Lösung als Text (Liste von Absätzen), solange es kein Lösungsvideo gibt
   links       = wo das Rätsel sonst noch läuft
   --------------------------------------------------------------- */
var FAELLE=[
  {id:"fall-2",nr:"02",label:"Fall #2",titel:"Vier Restaurants, vier Köche",
   text:"Ein Mafiaboss flieht mitten in einem Filmdreh aus dem Gefängnis. Fast 20 Jahre später kommt ein anonymer Brief. Wo ist er heute?",
   yt:"l5jaFNgSjco",loesung:"",
   links:{YouTube:"https://www.youtube.com/watch?v=l5jaFNgSjco",TikTok:"https://www.tiktok.com/@geheimkabinett/video/7712751126176632097",Facebook:"https://www.facebook.com/reel/1723737849404405"}},
  {id:"fall-1",nr:"01",label:"Fall #1",titel:"Das Käse-Foto",
   text:"Ein Dealer schickt ein Foto von einem Stück Käse in einen geheimen Chat. Am Ende bekommt er über 13 Jahre Haft. Was hat ihn verraten?",
   yt:"zsn6kCaG0GQ",loesung:"",
   loesungText:["Seine Finger. Auf dem Foto liegt der Käse in der offenen Hand, Fingerkuppen und Handfläche sind scharf zu sehen.","Ermittler hatten den verschlüsselten Chat geknackt, lasen mit und glichen die Fingerabdrücke direkt vom Foto ab. Das Urteil: über 13 Jahre Haft.","Laden, Ort und Uhrzeit waren falsche Fährten."],
   links:{YouTube:"https://www.youtube.com/watch?v=zsn6kCaG0GQ",TikTok:"https://www.tiktok.com/@geheimkabinett/video/7712199842747157793",Instagram:"https://www.instagram.com/reel/DgLDvuKP4oJ/",Facebook:"https://www.facebook.com/reel/2262014978049878"}},
  {id:"akte-hamburg",nr:"00",label:"Akte Hamburg",titel:"Die Flut",
   text:"Speicherstadt, 03:10 Uhr, Niedrigwasser. Drei Verdächtige, drei Alibis. Einer lügt.",
   yt:"",loesung:"",
   links:{Instagram:"https://www.instagram.com/reel/DgKiFY_gTwL/",TikTok:"https://www.tiktok.com/@geheimkabinett/video/7712085351988235553"}}
];

function renderFaelle(root,limit){
  var ARROW='<i aria-hidden="true">→</i>';
  var SHUT='<svg class="shut" viewBox="0 60 200 80" aria-hidden="true"><path d="M8 96 Q100 150 192 96 Q100 132 8 96 Z" fill="#C9A45C"/><g stroke="#C9A45C" stroke-width="3" stroke-linecap="round"><path d="M60 126l-7 13M100 133v14M140 126l7 13"/></g></svg>';
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function embed(id,title){return '<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&playsinline=1&modestbranding=1" title="'+esc(title)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';}
  var NOTE='<p class="note">Mit dem Klick wird das Video von YouTube geladen.</p>';

  FAELLE.slice(0,limit||FAELLE.length).forEach(function(f){
    var first=Object.keys(f.links)[0],solved=!!(f.loesung||f.loesungText);
    var num='<div class="num" aria-hidden="true">'+esc(f.nr)+'</div>';
    var raetsel=num+'<span class="corner mono">Rätsel</span><p>'+esc(f.text)+'</p>'+(f.yt
      ? '<button class="btn" type="button" data-play="'+esc(f.yt)+'">Rätsel ansehen'+ARROW+'</button>'+NOTE
      : '<a class="btn" href="'+esc(f.links[first])+'" rel="noopener">Ansehen auf '+esc(first)+ARROW+'</a>');
    var gate='<h4>Schon selbst gerätselt?</h4><p>Dahinter steht die Auflösung. Danach gibt es kein Zurück.</p>';
    var txt=f.loesungText?num+'<span class="corner mono gold">Lösung</span><h4>Die Lösung</h4>'+f.loesungText.map(function(t){return '<p>'+esc(t)+'</p>';}).join('')+'<p class="note">Das Lösungsvideo folgt.</p>':'';
    var loesung=num+'<span class="corner mono gold">Lösung</span>'+(f.loesung
      ? gate+'<button class="btn" type="button" data-play="'+esc(f.loesung)+'">Lösung zeigen'+ARROW+'</button>'+NOTE
      : f.loesungText
      ? gate+'<button class="btn" type="button" data-reveal>Lösung zeigen'+ARROW+'</button>'
      : SHUT+'<h4>Die Lösung folgt</h4><p>Dieser Fall ist noch offen. Schreib deine Lösung in die Kommentare und folge uns, damit du die Auflösung nicht verpasst.</p><a class="btn line" href="index.html#folgen">Folgen'+ARROW+'</a>');
    var where='<li>Auch auf</li>'+Object.keys(f.links).map(function(k){return '<li><a href="'+esc(f.links[k])+'" rel="noopener">'+esc(k)+'</a></li>';}).join('');

    var el=document.createElement('article');
    el.className='case';el.id=f.id;el.dataset.view='raetsel';
    el.innerHTML=
      '<div class="case-top mono"><span class="gold">'+esc(f.label)+'</span><span class="state mute'+(solved?' done':'')+'">'+(solved?'Gelöst':'Offen')+'</span></div>'+
      '<h3>'+esc(f.titel)+'</h3>'+
      '<div class="switch mono" role="tablist" aria-label="'+esc(f.label)+': Rätsel oder Lösung">'+
        '<button type="button" role="tab" data-view="raetsel" aria-selected="true">Rätsel</button>'+
        '<button type="button" role="tab" data-view="loesung" aria-selected="false">Lösung</button>'+
      '</div>'+
      '<div class="frame"><div class="pane raetsel">'+raetsel+'</div><div class="pane loesung">'+loesung+'</div></div>'+
      '<ul class="where mono">'+where+'</ul>';
    root.appendChild(el);
    el._txt=txt;
    el._orig={raetsel:el.querySelector('.pane.raetsel').innerHTML,loesung:el.querySelector('.pane.loesung').innerHTML};
  });

  function setView(el,view){
    if(el.dataset.view===view)return;
    var old=el.querySelector('.pane.'+el.dataset.view);
    if(old.querySelector('iframe'))old.innerHTML=el._orig[el.dataset.view]; // laufendes Video stoppen
    el.dataset.view=view;
    el.querySelectorAll('.switch button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.view===view?'true':'false');});
  }
  root.addEventListener('click',function(e){
    var tab=e.target.closest('.switch button');
    if(tab){setView(tab.closest('.case'),tab.dataset.view);return;}
    var r=e.target.closest('[data-reveal]');
    if(r){r.closest('.pane').innerHTML=r.closest('.case')._txt;return;}
    var p=e.target.closest('[data-play]');
    if(p){p.closest('.pane').innerHTML=embed(p.dataset.play,p.closest('.case').querySelector('h3').textContent);}
  });

  // Direktlinks: #fall-2 oder #fall-2-loesung
  function fromHash(){
    var h=location.hash.replace('#','');if(!h)return;
    var sol=/-loesung$/.test(h),el=document.getElementById(h.replace(/-loesung$/,''));
    if(!el||!el.classList.contains('case'))return;
    if(sol)setView(el,'loesung');
    el.scrollIntoView();
  }
  window.addEventListener('hashchange',fromHash);fromHash();
}
