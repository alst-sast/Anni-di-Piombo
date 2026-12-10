'use strict';

const fs = require('fs');
const path = require('path');

const indexPath = path.join(__dirname, '..', 'out', 'html', 'index.html');
if (!fs.existsSync(indexPath)) {
  throw new Error('Generated page not found: out/html/index.html');
}
let html = fs.readFileSync(indexPath, 'utf8');

const campaignAssetVersion = 'uv-blue-dc-lightblue-msi-black-20261210';

/* Keep the three sidebar tabs used by this game. */
html = html.replace(
  /\s*<button\b(?=[^>]*\bid=["']paramilitary_tab["'])[^>]*>[\s\S]*?<\/button>/i,
  ''
);
for (const id of ['main_tab', 'politics_tab', 'poll_tab']) {
  if (!html.includes('id="' + id + '"')) {
    throw new Error('Expected sidebar tab "' + id + '" is missing from generated HTML.');
  }
}
if (/\bid=["']paramilitary_tab["']/.test(html)) {
  throw new Error('The unused Defense tab was not removed.');
}

/* Remove previous patch versions, then add one clean title-menu implementation. */
html = html.replace(/<style id=["']anni-title-screen-style["']>[\s\S]*?<\/style>/gi, '');
html = html.replace(/<script id=["']anni-title-screen-script["']>[\s\S]*?<\/script>/gi, '');

const styles = [
  "<style id='anni-title-screen-style'>",
  "html,body{min-height:100%}",
  "body.anni-title-screen{color:#30251d;background:#30251d url('https://upload.wikimedia.org/wikipedia/commons/7/7c/Quarto_Stato.jpg') center center/cover fixed no-repeat}",
  "body.anni-title-screen{margin:0;color:#35251b;background:#332a21 url('https://upload.wikimedia.org/wikipedia/commons/7/7c/Quarto_Stato.jpg') center center/cover fixed no-repeat!important}",
  "body.anni-title-screen header h1,body.anni-title-screen header h2{display:none!important}",
  "body.anni-title-screen #tools_wrapper{display:none!important}",
  "body.anni-title-screen #mid_panel{width:100%;max-width:780px;margin:0 auto!important;padding:12px 16px 28px;box-sizing:border-box}",
  "body.anni-title-screen #content{width:100%;max-width:740px;margin:0 auto;padding:10px 12px 22px;box-sizing:border-box;background:transparent;border:0;box-shadow:none;text-align:center}",
  "body.anni-title-screen .anni-menu-panel{width:100%;max-width:660px;margin:14px auto 26px;padding:20px 22px 24px;box-sizing:border-box;text-align:center;background:rgba(245,235,213,.94);border:2px solid #76543a;box-shadow:0 8px 24px rgba(0,0,0,.34)}",
  "body.anni-title-screen .anni-menu-title{display:block;margin:0 0 14px;color:#4a2019;font:bold clamp(2rem,5vw,3.25rem)/1.08 Georgia,'Times New Roman',serif;letter-spacing:.045em;text-transform:uppercase;text-shadow:0 1px 0 rgba(255,246,221,.75)}",
  "body.anni-title-screen .anni-banner{display:block;width:100%;max-width:590px;height:auto;max-height:330px;object-fit:cover;margin:0 auto 18px;padding:4px;box-sizing:border-box;background:#f2e6ca;border:2px solid #5b3d2c;box-shadow:0 3px 12px rgba(0,0,0,.32)}",
  "body.anni-title-screen #content ul.choices{display:block;width:100%;max-width:none;margin:0 auto;padding:0;list-style:none;background:rgba(255,250,235,.48);border:1px solid #9b7956;border-radius:0;box-shadow:none;box-sizing:border-box}",
  "body.anni-title-screen #content ul.choices li{margin:0;padding:12px 16px;border-top:1px solid rgba(115,83,60,.42);text-align:center}",
  "body.anni-title-screen #content ul.choices li:first-child{border-top:0}",
  "body.anni-title-screen #content ul.choices li a{color:#922923;font:bold 1.15rem Georgia,'Times New Roman',serif;text-decoration:none}",
  "body.anni-title-screen #content ul.choices li:hover{background:rgba(220,202,165,.58)}",
  "@media(max-width:700px){body.anni-title-screen{background-attachment:scroll}body.anni-title-screen #mid_panel{padding:8px}body.anni-title-screen #content{padding:8px 4px 18px}body.anni-title-screen .anni-menu-panel{padding:16px 12px 18px}body.anni-title-screen .anni-banner{max-height:250px}}",
  "</style>"
].join('\n');

const script = [
  "<script id='anni-title-screen-script'>",
  "(function(){",
  "  function syncTitleMenu(){",
  "    var content=document.getElementById('content');",
  "    if(!content)return;",
  "    var choices=content.querySelector('ul.choices');",
  "    if(!choices){document.body.classList.remove('anni-title-screen');return;}",
  "    var labels=Array.prototype.map.call(choices.querySelectorAll('a'),function(a){return (a.textContent||'').trim().toLowerCase();});",
  "    var isTitle=labels.indexOf('start campaign')!==-1 && labels.indexOf('credits')!==-1 && labels.indexOf('achievements')!==-1;",
  "    document.body.classList.toggle('anni-title-screen',isTitle);",
  "    if(!isTitle)return;",
  "    var panel=content.querySelector('.anni-menu-panel');",
  "    if(!panel){panel=document.createElement('section');panel.className='anni-menu-panel';choices.parentNode.insertBefore(panel,choices);}",
  "    var title=panel.querySelector('.anni-menu-title');",
  "    if(!title){title=document.createElement('h1');title.className='anni-menu-title';title.textContent='ANNI DI PIOMBO';}",
  "    var banner=panel.querySelector('.anni-banner');",
  "    if(!banner){banner=document.createElement('img');banner.className='anni-banner';banner.src='https://commons.wikimedia.org/wiki/Special:FilePath/Anni_di_piombo2.jpg';banner.alt='Giuseppe Memeo during the Via De Amicis clashes in Milan, 1977. Photograph by Paolo Pedrizzetti.';banner.loading='eager';}",
  "    if(title.parentNode!==panel)panel.appendChild(title);",
  "    if(banner.parentNode!==panel)panel.appendChild(banner);",
  "    if(choices.parentNode!==panel)panel.appendChild(choices);",
  "    if(panel.parentNode!==content)content.insertBefore(panel,choices);",
  "  }",
  "  function install(){",
  "    syncTitleMenu();",
  "    var content=document.getElementById('content');",
  "    if(content && typeof MutationObserver!=='undefined'){",
  "      var observer=new MutationObserver(syncTitleMenu);",
  "      observer.observe(content,{childList:true,subtree:true});",
  "    }",
  "  }",
  "  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',install,{once:true});}",
  "  else{install();}",
  "  window.addEventListener('load',syncTitleMenu);",
  "})();",
  "</script>"
].join('\n');

if (!html.includes('</head>')) throw new Error('Generated HTML has no closing </head> tag.');
if (!html.includes('</body>')) throw new Error('Generated HTML has no closing </body> tag.');
html = html.replace('</head>', styles + '\n</head>');
html = html.replace('</body>', script + '\n</body>');


/* Germany-to-Save-inspired campaign layout. Native scenes and card mechanics remain unchanged. */
html = html.replace(/<style id=["']anni-game-layout-style["']>[\s\S]*?<\/style>/gi, '');
html = html.replace(/<script id=["']anni-game-layout-script["']>[\s\S]*?<\/script>/gi, '');

const gameplayStyles = `
<style id="anni-game-layout-style">
/* Keep the approved three-column structure; native DendryNexus CSS supplies the skin. */
body.anni-campaign-active {
  background: #f3f3e3 url('https://commons.wikimedia.org/wiki/Special:FilePath/Map_of_Italy_-_1905.jpg') center center / cover fixed no-repeat;
}
body.anni-campaign-active .background {
  background-color: transparent;
  background-image: none;
}


/* Germany-to-Save-style interactive semicircular parliamentary seating chart. */
body.anni-campaign-active #anni-parliament-panel {
  max-width: 100%;
  margin: 1rem auto 1.4rem;
  padding: .75rem .5rem 1rem;
  background: #f3f3f3;
  border: 1px solid #aaa;
  text-align: center;
}
#anni-parliament-panel .anni-parliament-switch {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: .4rem;
  margin-bottom: .4rem;
}
#anni-parliament-panel .anni-parliament-switch button {
  font: inherit;
  font-size: .85em;
  padding: .25rem .5rem;
  cursor: pointer;
  background: #e4e4e4;
  border: 1px solid #999;
  color: #382d1c;
}
#anni-parliament-panel .anni-parliament-switch button[aria-pressed="true"] {
  background: #fff;
  border-color: #473920;
  font-weight: bold;
}
#anni-parliament-panel .anni-parliament-svg {
  display: block;
  width: 100%;
  max-width: 920px;
  margin: 0 auto;
  overflow: visible;
}
#anni-parliament-panel .anni-seat {
  cursor: pointer;
  transition: opacity .13s ease, stroke-width .13s ease;
}
#anni-parliament-panel .anni-seat.anni-dimmed { opacity: .16; }
#anni-parliament-panel .anni-seat.anni-highlighted {
  stroke: #21170d;
  stroke-width: 1.5;
  opacity: 1;
}
#anni-parliament-panel .anni-parliament-legend {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: .3rem .75rem;
  margin-top: .2rem;
}
#anni-parliament-panel .anni-parliament-party {
  display: inline-flex;
  align-items: center;
  gap: .25rem;
  padding: .1rem .2rem;
  border: 0;
  background: transparent;
  color: #392c1d;
  cursor: pointer;
  font: inherit;
  font-size: .85em;
}
#anni-parliament-panel .anni-parliament-party:focus-visible {
  outline: 2px solid #45371c;
}
#anni-parliament-panel .anni-parliament-party.anni-dimmed { opacity: .35; }
#anni-parliament-panel .anni-parliament-party.anni-highlighted {
  text-decoration: underline;
  font-weight: bold;
}
#anni-parliament-panel .anni-parliament-swatch {
  width: .7rem;
  height: .7rem;
  display: inline-block;
  border: 1px solid rgba(0,0,0,.22);
}
#anni-parliament-panel .anni-parliament-detail {
  min-height: 1.4em;
  font-size: .9em;
  margin: .35rem 0 0;
}
#anni-parliament-panel .anni-parliament-note {
  margin-top: .3rem;
  font-size: .78em;
  color: #655b4e;
}

/* Party-name highlights, matching the colour-coded party labels in Germany to Save. */
body.anni-campaign-active #stats_sidebar .anni-party-colour {
  font-weight: 700;
}
body.anni-campaign-active #stats_sidebar .anni-party-pci { color: #C62828; }
body.anni-campaign-active #stats_sidebar .anni-party-psu { color: #FF4040; }
body.anni-campaign-active #stats_sidebar .anni-party-psiup { color: #914747; }
body.anni-campaign-active #stats_sidebar .anni-party-dc { color: #87CDF8; }
body.anni-campaign-active #stats_sidebar .anni-party-pri { color: #238A48; }
body.anni-campaign-active #stats_sidebar .anni-party-pli { color: #4779C9; }
body.anni-campaign-active #stats_sidebar .anni-party-pdium { color: #7851A9; }
body.anni-campaign-active #stats_sidebar .anni-party-msi { color: #000000; }
body.anni-campaign-active #stats_sidebar .anni-party-uv { color: #327CB5; }

/* Empty ideology hover popup for every Party Leadership entry. */
body.anni-campaign-active #stats_sidebar .anni-ideology-hover-trigger {
  cursor: help;
  text-decoration: underline dotted;
  text-underline-offset: .12em;
}
#anni-ideology-hover-popup {
  position: fixed;
  z-index: 100;
  box-sizing: border-box;
  width: min(13rem, calc(100vw - 1rem));
  height: 16rem;
  background: #f3f3f3;
  border: 2px solid #929292;
  box-shadow: 3px 4px 11px rgba(0,0,0,.27);
  pointer-events: none;
  visibility: hidden;
  opacity: 0;
}
#anni-ideology-hover-popup.anni-popup-open {
  visibility: visible;
  opacity: 1;
}
/* PSU's ideology popup follows the reference: centred serif title and small symbol. */
#anni-ideology-hover-popup .anni-psu-popup-title,
#anni-ideology-hover-popup .anni-msi-popup-title,
#anni-ideology-hover-popup .anni-pri-popup-title {
  font-family: "Minion Pro", Georgia, serif;
  font-size: 1.1rem;
  font-weight: 700;
  line-height: 1.2;
  color: #431;
  text-align: center;
  margin: .85rem .35rem .5rem;
}
#anni-ideology-hover-popup .anni-psu-popup-rose {
  display: block;
  width: 3.75rem;
  max-width: 70%;
  height: auto;
  margin: .45rem auto 0;
  object-fit: contain;
}
#anni-ideology-hover-popup .anni-pri-popup-symbol {
  display: block;
  width: 3.75rem;
  max-width: 70%;
  height: auto;
  margin: .45rem auto 0;
  object-fit: contain;
}
#anni-ideology-hover-popup .anni-msi-popup-symbol {
  display: block;
  width: 1.8rem;
  max-width: 45%;
  height: auto;
  margin: .45rem auto 0;
  object-fit: contain;
}

/* Hide the information bar during difficulty selection only. */
body.anni-difficulty-selection #tools_wrapper,
body.anni-difficulty-selection #stats_sidebar {
  display: none !important;
}

/* Use the available sidebar area efficiently without changing its original skin. */
body.anni-campaign-active #stats_sidebar {
  width: 14rem;
  box-sizing: border-box;
  padding: .6em;
}
body.anni-campaign-active #stats_sidebar .tab_container {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: -.6em -.6em .45rem;
}
body.anni-campaign-active #stats_sidebar .tab_button {
  box-sizing: border-box;
  min-width: 0;
  padding: .38rem .12rem;
  font-size: .8rem;
  line-height: 1.15;
  white-space: nowrap;
  text-align: center;
}
body.anni-campaign-active #stats_sidebar #qualities {
  font-size: .95rem;
  line-height: 1.25;
}
body.anni-campaign-active #stats_sidebar #qualities p {
  margin: .4em 0;
}
body.anni-campaign-active #stats_sidebar #qualities h1,
body.anni-campaign-active #stats_sidebar #qualities h2,
body.anni-campaign-active #stats_sidebar #qualities h3,
body.anni-campaign-active #stats_sidebar #qualities h4 {
  font-size: 1.1em !important;
  font-weight: 400 !important;
  text-align: center;
  text-transform: uppercase;
  letter-spacing: .1em;
  text-shadow: rgba(255, 255, 255, .75) 2px 2px 2px, rgba(0, 0, 0, .1) -1px -1px 2px;
  line-height: 1.25;
  margin: .8em 0 .5em;
}
body.anni-campaign-active #stats_sidebar #qualities .anni-relation-row {
  font-family: inherit;
  font-size: 1em;
  line-height: inherit;
  margin: .45em 0;
}
body.anni-campaign-active #stats_sidebar #qualities .anni-relation-row .anni-party-colour {
  text-decoration-line: underline;
  text-decoration-style: dotted;
  text-underline-offset: .12em;
  text-decoration-thickness: 1px;
}

/* Top navigation: positioning only. */
body.anni-campaign-active header {
  position: fixed;
  z-index: 20;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  max-width: none;
  box-sizing: border-box;
  margin: 0;
  padding: .3rem .8rem;
  background: #f3f3f3;
  border-bottom: 1px solid #999;
  box-shadow: 0 2px 6px rgba(0,0,0,.18);
}
body.anni-campaign-active header h1,
body.anni-campaign-active header h2 { display: none; }
body.anni-campaign-active #header-links {
  display: flex;
  float: none;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: .25rem 1.1rem;
  margin: 0;
  text-align: center;
}

/* Three-column layout. Existing .tools and #content rules keep their native appearance. */
body.anni-campaign-active #mid_panel {
  width: 36rem;
  min-width: 28rem;
  max-width: calc(100vw - 34rem);
  box-sizing: border-box;
  margin: 0 auto;
  padding: 2.85rem 0 2rem;
}
body.anni-campaign-active #tools_wrapper {
  position: absolute;
  z-index: 5;
  top: 2.85rem;
  left: 50%;
  right: auto;
  width: min(76rem, calc(100vw - 2rem));
  max-width: none;
  height: 1px;
  margin: 0;
  padding: 0;
  transform: translateX(-50%);
  pointer-events: none;
}
body.anni-campaign-active #stats_sidebar {
  position: absolute;
  top: 0;
  left: 0;
  float: none;
  max-height: none;
  overflow: visible;
  pointer-events: auto;
}


/* Compact leader card with the traditional serif lettering in the reference image. */
body.anni-campaign-active #anni-party-profile {
  width: 100%;
  max-width: 31rem;
  box-sizing: border-box;
  margin: 0 auto .5rem;
  padding: .65rem .8rem .85rem;
  text-align: center;
  font-family: Georgia, 'Times New Roman', serif;
}
body.anni-campaign-active #anni-party-profile .anni-profile-title {
  margin: 0 0 .7rem;
  padding: 0 .15rem .5rem;
  border-bottom: 2px solid #201912;
  font-size: 1.4rem;
  font-weight: 400;
  line-height: 1.25;
  letter-spacing: .015em;
}
body.anni-campaign-active #anni-party-profile .anni-profile-title .anni-profile-acronym {
  color: #C62828;
}
body.anni-campaign-active #anni-party-profile .anni-profile-title .anni-profile-parenthesis {
  color: #000;
}
body.anni-campaign-active #anni-party-profile .anni-profile-photo {
  display: block;
  width: 9.5rem;
  max-width: 85%;
  height: 11.75rem;
  box-sizing: border-box;
  margin: 0 auto .45rem;
  border: 2px solid #161616;
  object-fit: cover;
  object-position: center top;
}
body.anni-campaign-active #anni-party-profile .anni-profile-name {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.25;
  margin: .2rem 0 .1rem;
}
body.anni-campaign-active #anni-party-profile .anni-profile-role {
  font-family: Georgia, 'Times New Roman', serif;
  color: #777;
  font-size: 1rem;
  line-height: 1.3;
}
body.anni-campaign-active #content {
  width: 100%;
  max-width: none;
  box-sizing: border-box;
  margin: 0 auto;
}
body.anni-campaign-active #content h2.anni-date-heading { text-align: center; }
body.anni-campaign-active #content ul.decks,
body.anni-campaign-active #content ul.hand,
body.anni-campaign-active #content ul.pinned-cards {
  margin: .55rem 0 .9rem;
  padding: 0;
}
@media screen and (max-width: 960px) {
  body.anni-campaign-active #mid_panel {
    width: min(46rem, calc(100vw - 2rem));
    min-width: 0;
    max-width: none;
    padding-top: 2.85rem;
  }
  body.anni-campaign-active #tools_wrapper {
    position: static;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-wrap: wrap;
    gap: .8rem;
    width: min(46rem, calc(100vw - 2rem));
    height: auto;
    margin: .2rem auto .8rem;
    transform: none;
  }
  body.anni-campaign-active #stats_sidebar {
    position: static;
    width: 100%;
    max-height: none;
  }
  body.anni-campaign-active #anni-party-profile { max-width: none; }
}
@media screen and (max-width: 640px) {
  body.anni-campaign-active #mid_panel {
    width: calc(100% - .75rem);
    padding-top: 3.6rem;
  }
  body.anni-campaign-active #tools_wrapper { display: block; width: 100%; }
  body.anni-campaign-active #stats_sidebar {
    max-height: none;
  }
  body.anni-campaign-active #content { padding: .8rem; }
}
</style>
`;

const gameplayScript = `
<script id="anni-game-layout-script">
(function () {
  'use strict';
  var monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  function sceneId() {
    try {
      var id = window.dendryUI.dendryEngine.state.sceneId;
      return typeof id === 'string' ? id : String(id || '');
    } catch (e) { return ''; }
  }
  function isCampaign(scene) {
    var excluded=['root','main','main.title_screen','main.party_select','main.pci_easy_start','main.pci_start','main.pci_hard_start','main.main_menu','main.credits'];
    return !!scene && excluded.indexOf(scene)===-1 && scene.indexOf('status.')!==0;
  }
  function dateInfo() {
    try {
      var q=window.dendryUI.dendryEngine.state.qualities || {};
      var month=Number(q.month)||1;
      var year=Number(q.year)||1968;
      month=Math.max(1,Math.min(12,month));
      return {month:month,monthName:monthNames[month-1],year:year};
    } catch(e) {
      return {month:1,monthName:'January',year:1968};
    }
  }
  function addTabs() {
    var c=document.querySelector('#stats_sidebar .tab_container');
    if(!c)return;
    var poll=document.getElementById('poll_tab');
    if(!document.getElementById('mission_tab')){
      var m=document.createElement('button');m.type='button';m.className='tab_button';m.id='mission_tab';m.textContent='Mission';
      m.onclick=function(){window.changeTab('status.mission','mission_tab');};
      if(poll)c.insertBefore(m,poll);else c.appendChild(m);
    }
    ['government_tab','map_tab'].forEach(function(id){
      var old=document.getElementById(id);
      if(old && old.parentNode)old.parentNode.removeChild(old);
    });
  }
  function addHeaderLinks() {
    var c=document.getElementById('header-links');if(!c)return;
    if(!document.getElementById('anni-library-link')){
      var a=document.createElement('a');a.id='anni-library-link';a.href='#';a.textContent='Library';
      a.onclick=function(e){if(e)e.preventDefault();window.changeTab('status.mission','mission_tab');return false;};c.insertBefore(a,c.firstChild);
    }
    if(!document.getElementById('anni-achievements-link')){
      var a2=document.createElement('a');a2.id='anni-achievements-link';a2.href='#';a2.textContent='Achievements';
      a2.onclick=function(e){if(e)e.preventDefault();window.dendryUI.dendryEngine.goToScene('main.achievements');return false;};c.appendChild(a2);
    }
    if(!document.getElementById('anni-new-game-link')){
      var a3=document.createElement('a');a3.id='anni-new-game-link';a3.href='#';a3.textContent='New Game';
      a3.onclick=function(e){if(e)e.preventDefault();window.dendryUI.dendryEngine.goToScene('main.title_screen');return false;};c.appendChild(a3);
    }
  }
  function addDateHeading(d) {
    var c=document.getElementById('content');if(!c)return;
    var heading=document.getElementById('anni-date-heading');
    if(!heading){heading=document.createElement('h2');heading.id='anni-date-heading';heading.className='anni-date-heading';}
    heading.textContent=d.monthName+' '+d.year;
    if(heading.parentNode!==c || heading!==c.firstElementChild)c.insertBefore(heading,c.firstChild);
  }
  function addProfile(d) {
    var c=document.getElementById('content');if(!c)return;
    var p=document.getElementById('anni-party-profile');
    if(!p){p=document.createElement('section');p.id='anni-party-profile';p.className='tools';c.parentNode.insertBefore(p,c);}
    var leader=d.year<1972?{name:'Luigi Longo',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Luigi_Longo_1968.jpg'}:{name:'Enrico Berlinguer',image:'https://commons.wikimedia.org/wiki/Special:FilePath/Enrico_Berlinguer.jpg'};
    if(p.getAttribute('data-leader')===leader.name)return;
    p.setAttribute('data-leader',leader.name);
    p.innerHTML='<div class="anni-profile-title">Partito Comunista Italiano <span class="anni-profile-parenthesis">(</span><span class="anni-profile-acronym">PCI</span><span class="anni-profile-parenthesis">)</span></div><img class="anni-profile-photo" src="'+leader.image+'" alt="'+leader.name+'" loading="lazy"><div class="anni-profile-name">'+leader.name+'</div><div class="anni-profile-role">Segretario generale del PCI</div>';
  }
  function colourPartyLabels() {
    var sidebar = document.getElementById('stats_sidebar');
    if (!sidebar || !document.body.classList.contains('anni-campaign-active')) return;
    var names = /\\b(PSIUP|PDIUM|PCI|PSU|DC|CD|PLI|MSI|PRI|UV)\\b/g;
    var walker = document.createTreeWalker(sidebar, NodeFilter.SHOW_TEXT, null);
    var nodes = [], node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !names.test(node.nodeValue)) { names.lastIndex = 0; continue; }
      names.lastIndex = 0;
      if (node.parentElement && node.parentElement.closest('.anni-party-colour,script,style')) continue;
      nodes.push(node);
    }
    nodes.forEach(function (textNode) {
      var value = textNode.nodeValue, fragment = document.createDocumentFragment(), last = 0, match;
      names.lastIndex = 0;
      while ((match = names.exec(value))) {
        fragment.appendChild(document.createTextNode(value.slice(last, match.index)));
        var span = document.createElement('span');
        span.className = 'anni-party-colour anni-party-' + (match[0] === 'CD' ? 'dc' : match[0].toLowerCase());
        span.textContent = match[0];
        fragment.appendChild(span);
        last = names.lastIndex;
      }
      fragment.appendChild(document.createTextNode(value.slice(last)));
      if (textNode.parentNode) textNode.parentNode.replaceChild(fragment, textNode);
    });
  }
  function enablePartyIdeologyHover() {
    var sidebar=document.getElementById('stats_sidebar');
    if(!sidebar || !document.body.classList.contains('anni-campaign-active'))return;
    var popup=document.getElementById('anni-ideology-hover-popup');
    if(!popup){
      popup=document.createElement('div');
      popup.id='anni-ideology-hover-popup';
      popup.setAttribute('aria-hidden','true');
      document.body.appendChild(popup);
    }
    // Only the ideology text, not the coloured party acronym, activates the popup.
    var parties=[
      {name:'DC',ideology:'Christian Democracy'},
      {name:'PCI',ideology:'Italian Socialism'},
      {name:'PSU',ideology:'Democratic Socialism'},
      {name:'PSIUP',ideology:'Left Socialism'},
      {name:'PRI',ideology:'Radicalism'},
      {name:'PLI',ideology:'Social Liberalism'},
      {name:'MSI',ideology:'Neo-fascism'},
      {name:'PDIUM',ideology:'Monarchism'}
    ];
    var found=false;
    Array.prototype.forEach.call(sidebar.querySelectorAll('#qualities h1, #qualities h2, #qualities h3, #qualities h4'),function(heading){
      if((heading.textContent||'').trim().toLowerCase().indexOf('party leadership')!==0)return;
      var row=heading.nextElementSibling;
      while(row && !/^H[1-6]$/.test(row.tagName)){
        if(row.tagName==='P'){
          var rowText=(row.textContent||'').trim();
          parties.forEach(function(party){
            if(rowText.indexOf(party.name+': '+party.ideology)!==0)return;
            found=true;
            var ideology=row.querySelector('.anni-ideology-hover-trigger');
            if(ideology)return;
            var walker=document.createTreeWalker(row,NodeFilter.SHOW_TEXT,null);
            var node;
            while((node=walker.nextNode())){
              var value=node.nodeValue||'';
              var at=value.indexOf(party.ideology);
              if(at===-1)continue;
              var fragment=document.createDocumentFragment();
              fragment.appendChild(document.createTextNode(value.slice(0,at)));
              var span=document.createElement('span');
              span.className='anni-ideology-hover-trigger';
              span.textContent=party.ideology;
              span.setAttribute('tabindex','0');
              fragment.appendChild(span);
              fragment.appendChild(document.createTextNode(value.slice(at+party.ideology.length)));
              node.parentNode.replaceChild(fragment,node);
              ideology=span;
              break;
            }
            if(!ideology)return;
            function openPopup(){
              // Shared box: PSU and MSI show their supplied symbols; other parties stay empty.
              while(popup.firstChild)popup.removeChild(popup.firstChild);
              if(party.name==='PSU'){
                var title=document.createElement('div');
                title.className='anni-psu-popup-title';
                title.textContent='Democratic Socialism';
                var rose=document.createElement('img');
                rose.className='anni-psu-popup-rose';
                rose.src='assets/psu-rose.png';
                rose.alt='PSU red rose symbol';
                popup.appendChild(title);
                popup.appendChild(rose);
              }else if(party.name==='PRI'){
                var priTitle=document.createElement('div');
                priTitle.className='anni-pri-popup-title';
                priTitle.textContent='Radicalism';
                var priSymbol=document.createElement('img');
                priSymbol.className='anni-pri-popup-symbol';
                priSymbol.src='assets/pri-symbol.webp';
                priSymbol.alt='PRI supplied red symbol';
                popup.appendChild(priTitle);
                popup.appendChild(priSymbol);
              }else if(party.name==='MSI'){
                var msiTitle=document.createElement('div');
                msiTitle.className='anni-msi-popup-title';
                msiTitle.textContent='Neo-fascism';
                var msiSymbol=document.createElement('img');
                msiSymbol.className='anni-msi-popup-symbol';
                msiSymbol.src='assets/msi-symbol.webp';
                msiSymbol.alt='MSI historical symbol';
                popup.appendChild(msiTitle);
                popup.appendChild(msiSymbol);
              }
              var rect=ideology.getBoundingClientRect();
              var width=popup.offsetWidth,height=popup.offsetHeight;
              var x=Math.max(8,Math.min(rect.left,window.innerWidth-width-8));
              var y=rect.top-height-8;
              if(y<8)y=Math.min(rect.bottom+8,window.innerHeight-height-8);
              popup.style.left=x+'px';
              popup.style.top=Math.max(8,y)+'px';
              popup.classList.add('anni-popup-open');
            }
            function closePopup(){popup.classList.remove('anni-popup-open');}
            ideology.addEventListener('mouseenter',openPopup);
            ideology.addEventListener('mouseleave',closePopup);
            ideology.addEventListener('focus',openPopup);
            ideology.addEventListener('blur',closePopup);
          });
        }
        row=row.nextElementSibling;
      }
    });
    if(!found)popup.classList.remove('anni-popup-open');
  }
  function formatPoliticsRelations() {
    var sidebar=document.getElementById('stats_sidebar');
    if(!sidebar || !document.body.classList.contains('anni-campaign-active'))return;
    Array.prototype.forEach.call(sidebar.querySelectorAll('h1,h2,h3,h4'),function(heading){
      if((heading.textContent||'').trim().toLowerCase()!=='inter-party relations')return;
      var item=heading.nextElementSibling;
      while(item && !/^H[1-6]$/.test(item.tagName)){
        if(item.tagName==='P' && /^(DC|PCI|PSU|PSIUP|PRI|PLI|MSI|PDIUM):/.test((item.textContent||'').trim())){
          item.classList.add('anni-relation-row');
        }
        item=item.nextElementSibling;
      }
    });
  }
  function removeObsoleteElectionHeading() {
    var qualities=document.getElementById('qualities');
    if(!qualities)return;
    Array.prototype.forEach.call(qualities.querySelectorAll('h1,h2,h3,h4,p'),function(el){
      var text=(el.textContent||'').replace(/\\s+/g,' ').trim().toLowerCase();
      if(text==='1963 general election — percentages' || text==='1963 general election - percentages'){
        if(el.parentNode)el.parentNode.removeChild(el);
      }
    });
  }

  function renderParliament() {
    var container=document.getElementById('content');
    if(!container)return;
    var existing=document.getElementById('anni-parliament-panel');
    if(sceneId()!=='main.executive'){
      if(existing)existing.remove();
      return;
    }
    if(existing)return;
    var panel=document.createElement('section');
    panel.id='anni-parliament-panel';
    var switcher=document.createElement('div');switcher.className='anni-parliament-switch';
    var svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('class','anni-parliament-svg');
    svg.setAttribute('viewBox','0 0 640 318');
    svg.setAttribute('role','img');
    svg.setAttribute('aria-label','Semicircular parliamentary seating diagram, hover to highlight a party');
    var legend=document.createElement('div');legend.className='anni-parliament-legend';
    var detail=document.createElement('div');detail.className='anni-parliament-detail';detail.setAttribute('aria-live','polite');
    panel.appendChild(switcher);panel.appendChild(svg);panel.appendChild(legend);panel.appendChild(detail);
    var anchor=container.querySelector('h1,h2,h3');
    if(anchor&&anchor.nextSibling)container.insertBefore(panel,anchor.nextSibling);
    else container.insertBefore(panel,container.firstChild);
    var parties=[
      {id:'PCI',name:'PCI',color:'#C42E34'},
      {id:'PSI',name:'PSI',color:'#F12A57'},
      {id:'PSDI',name:'PSDI',color:'#FE8282'},
      {id:'PRI',name:'PRI',color:'#3BB472'},
      {id:'DC',name:'DC',color:'#87CDF8'},
      {id:'PLI',name:'PLI',color:'#2975C1'},
      {id:'MSI',name:'MSI',color:'#000000'},
      {id:'PDIUM',name:'PDIUM',color:'#536CE5'},
      {id:'SVP',name:'SVP',color:'#000000'},
      {id:'UV',name:'UV',color:'#327CB5'}
    ];
    var houses={
      chamber:{label:'Chamber of Deputies',total:630,seats:[166,87,33,6,260,39,27,8,3,1],votes:[25.26,13.84,6.10,1.37,38.28,6.97,5.11,1.75,0.44,0.10]},
      senate:{label:'Senate of the Republic',total:315,shares:[25.2,14.0,6.4,0,36.5,7.4,5.3,0,0,0]}
    };
    var selectedHouse='chamber',selectedParty=null,seatNodes=[],legendNodes=[];
    function selectParty(id){
      selectedParty=id;
      seatNodes.forEach(function(item){
        item.node.classList.toggle('anni-dimmed',!!id&&item.party!==id);
        item.node.classList.toggle('anni-highlighted',!!id&&item.party===id);
      });
      legendNodes.forEach(function(item){
        item.node.classList.toggle('anni-dimmed',!!id&&item.party!==id);
        item.node.classList.toggle('anni-highlighted',!!id&&item.party===id);
      });
      if(!id){detail.textContent='';return;}
      var index=parties.findIndex(function(p){return p.id===id;});
      var h=houses[selectedHouse];
      detail.textContent=selectedHouse==='chamber' ? parties[index].name+': '+h.seats[index]+' seats ('+(h.seats[index]/h.total*100).toFixed(1)+'% of seats)'+(h.votes[index]===null?'':' · '+h.votes[index].toFixed(2)+'% of votes') : parties[index].name+': '+h.shares[index].toFixed(1)+'% (earlier Senate figures)';
    }
    function paint(house){
      selectedHouse=house;selectedParty=null;seatNodes=[];legendNodes=[];
      while(svg.firstChild)svg.removeChild(svg.firstChild);
      legend.textContent='';
      switcher.querySelectorAll('button').forEach(function(btn){btn.setAttribute('aria-pressed',String(btn.dataset.house===house));});
      var data=houses[house];
      svg.setAttribute('aria-label',data.label+' parliamentary seating diagram');
      var ns='http://www.w3.org/2000/svg';
      var positions=[];
      if(house==='chamber'){
        // Exact circle positions sampled from the supplied 960x494 reference.
        // Each encoded point packs x (10 bits), y (9 bits), and party index (3 bits).
        // Four unallocated seats are omitted in accordance with the request
        // to hide Others; every named party retains its correct 1963 total.
        svg.setAttribute('viewBox','0 0 960 494');
        var bytes=window.atob('__ANNI_CHAMBER_SEATMAP__');
        for(var i=0;i<bytes.length;i+=3){
          var packed=(bytes.charCodeAt(i)<<16)|(bytes.charCodeAt(i+1)<<8)|bytes.charCodeAt(i+2);
          positions.push({
            x:(packed>>>12)&1023,
            y:(packed>>>3)&511,
            partyIndex:packed&7
          });
        }
        // Add the three SVP seats and Valdostan Union's single seat
        // to the green-centre transition, preserving all other party dots.
        // They remain separate parties for legend and hover highlighting.
        positions.push(
          {x:436,y:87.5,partyIndex:8},
          {x:447,y:148,partyIndex:8},
          {x:458,y:250,partyIndex:8},
          {x:445,y:186,partyIndex:9}
        );
      }else{
        // Keep the existing Senate approximation unchanged.
        svg.setAttribute('viewBox','0 0 640 318');
        var rows=8,visualSeats=250,innerRadius=95,outerRadius=260;
        var weights=[],weightSum=0;
        for(var row=0;row<rows;row++){
          var radius=innerRadius+row*((outerRadius-innerRadius)/(rows-1));
          weights.push(radius);weightSum+=radius;
        }
        var allocations=weights.map(function(w){return Math.floor(visualSeats*w/weightSum);});
        var remainder=visualSeats-allocations.reduce(function(a,b){return a+b;},0);
        for(var rr=rows-1;remainder>0;rr=(rr-1+rows)%rows,remainder--)allocations[rr]++;
        for(var r=0;r<rows;r++){
          var count=allocations[r],rad=innerRadius+r*((outerRadius-innerRadius)/(rows-1));
          for(var k=0;k<count;k++){
            var position=(k+.5)/count,angle=Math.PI*(1-position);
            var cumulative=0,index=parties.length-1;
            var namedTotal=data.shares.reduce(function(sum,share){return sum+share;},0);
            for(var p=0;p<parties.length;p++){
              cumulative+=data.shares[p];
              if(position*namedTotal<cumulative){index=p;break;}
            }
            positions.push({x:320+rad*Math.cos(angle),y:299-rad*Math.sin(angle),partyIndex:index});
          }
        }
      }
      positions.forEach(function(seat){
        var index=seat.partyIndex;
        var circle=document.createElementNS(ns,'circle');
        circle.setAttribute('cx',seat.x.toFixed(2));
        circle.setAttribute('cy',seat.y.toFixed(2));
        circle.setAttribute('r',house==='chamber'?'8.2':'6.6');
        circle.setAttribute('fill',parties[index].color);
        circle.setAttribute('class','anni-seat');
        circle.setAttribute('data-party',parties[index].id);
        var title=document.createElementNS(ns,'title');
        title.textContent=house==='chamber'
          ? parties[index].name+' — '+data.seats[index]+' seats'
          : parties[index].name+' — '+data.shares[index].toFixed(1)+'%';
        circle.appendChild(title);
        circle.addEventListener('mouseenter',(function(id){return function(){selectParty(id);};})(parties[index].id));
        circle.addEventListener('mouseleave',function(){selectParty(null);});
        svg.appendChild(circle);
        seatNodes.push({node:circle,party:parties[index].id});
      });
      if(house==='chamber'){
        // Centre total shown in the original 1963 seating graphic.
        var totalLabel=document.createElementNS(ns,'text');
        totalLabel.setAttribute('x','475');
        totalLabel.setAttribute('y','468');
        totalLabel.setAttribute('text-anchor','middle');
        totalLabel.setAttribute('font-family','Arial, Helvetica, sans-serif');
        totalLabel.setAttribute('font-size','94');
        totalLabel.setAttribute('font-weight','700');
        totalLabel.setAttribute('fill','#000');
        totalLabel.setAttribute('pointer-events','none');
        totalLabel.textContent='630';
        svg.appendChild(totalLabel);
      }
      parties.forEach(function(p,i){
        // No Senate seat totals for SVP or UV are established in this chart.
        if(house==='senate' && (p.id==='SVP' || p.id==='UV'))return;
        var btn=document.createElement('button');btn.type='button';btn.className='anni-parliament-party';
        btn.setAttribute('aria-label',house==='chamber' ? p.name+', '+data.seats[i]+' seats' : p.name+', '+data.shares[i].toFixed(1)+' percent');
        var swatch=document.createElement('span');swatch.className='anni-parliament-swatch';swatch.style.backgroundColor=p.color;
        var label=document.createElement('span');label.textContent=house==='chamber' ? p.name+': '+data.seats[i] : p.name+': '+data.shares[i].toFixed(1)+'%';
        btn.appendChild(swatch);btn.appendChild(label);
        btn.addEventListener('mouseenter',function(){selectParty(p.id);});
        btn.addEventListener('mouseleave',function(){selectParty(null);});
        btn.addEventListener('focus',function(){selectParty(p.id);});
        btn.addEventListener('blur',function(){selectParty(null);});
        legend.appendChild(btn);legendNodes.push({node:btn,party:p.id});
      });
      selectParty(null);
    }
    [['chamber','Chamber of Deputies'],['senate','Senate of the Republic']].forEach(function(item){
      var button=document.createElement('button');button.type='button';button.textContent=item[1];button.dataset.house=item[0];
      button.addEventListener('click',function(){paint(item[0]);});
      switcher.appendChild(button);
    });
    paint('chamber');
  }

  function sync() {
    var s=sceneId(),active=isCampaign(s);
    document.body.classList.toggle('anni-difficulty-selection', s==='main.party_select' || s==='party_select');
    document.body.classList.toggle('anni-campaign-active',active);
    var oldPaper=document.getElementById('anni-news-panel');
    if(oldPaper&&oldPaper.parentNode)oldPaper.parentNode.removeChild(oldPaper);
    if(!active){
      var oldProfile=document.getElementById('anni-party-profile');
      if(oldProfile&&oldProfile.parentNode)oldProfile.parentNode.removeChild(oldProfile);
      return;
    }
    addTabs();addHeaderLinks();
    colourPartyLabels();
    enablePartyIdeologyHover();
    formatPoliticsRelations();
    removeObsoleteElectionHeading();
    var d=dateInfo();
    addProfile(d);
    addDateHeading(d);
    renderParliament();
  }
  function hookEngineNavigation(engine) {
    try {
      engine = engine || (window.dendryUI && window.dendryUI.dendryEngine);
      if (engine && typeof engine.goToScene === 'function' && !engine.__anniLayoutHooked) {
        var originalGoToScene = engine.goToScene;
        engine.goToScene = function () {
          var result = originalGoToScene.apply(this, arguments);
          sync();
          return result;
        };
        engine.__anniLayoutHooked = true;
      }
    } catch (e) {
      // The game engine may not exist until DendryNexus initialises it.
    }
  }
  function hookDendryModifyUI() {
    if (typeof window.dendryModifyUI !== 'function' || window.__anniModifyUIHooked) return;
    var originalModifyUI = window.dendryModifyUI;
    window.dendryModifyUI = function (ui) {
      var result = originalModifyUI.apply(this, arguments);
      hookEngineNavigation(ui && ui.dendryEngine);
      sync();
      return result;
    };
    window.__anniModifyUIHooked = true;
  }
  function install() {
    hookDendryModifyUI();
    hookEngineNavigation();
    if (typeof window.changeTab === 'function' && !window.__anniPartyColoursTabHooked) {
      var originalChangeTab = window.changeTab;
      window.changeTab = function () {
        var result = originalChangeTab.apply(this, arguments);
        colourPartyLabels();
        enablePartyIdeologyHover();
        formatPoliticsRelations();
        removeObsoleteElectionHeading();
        return result;
      };
      window.__anniPartyColoursTabHooked = true;
    }
    sync();
    var c=document.getElementById('content');
    if(c&&typeof MutationObserver!=='undefined'){
      var observer=new MutationObserver(function(){
        if(window.anniLayoutPending)return;
        window.anniLayoutPending=true;
        window.requestAnimationFrame(function(){sync();window.anniLayoutPending=false;});
      });
      observer.observe(c,{childList:true,subtree:true});
    }
    if(typeof window.onNewPage==='function'&&!window.__anniNewPageHooked){
      var oldNew=window.onNewPage;
      window.onNewPage=function(){oldNew.apply(this,arguments);sync();};
      window.__anniNewPageHooked=true;
    }
    if(typeof window.onDisplayContent==='function'&&!window.__anniDisplayHooked){
      var oldDisplay=window.onDisplayContent;
      window.onDisplayContent=function(){oldDisplay.apply(this,arguments);sync();};
      window.__anniDisplayHooked=true;
    }
    window.addEventListener('load',function(){hookDendryModifyUI();hookEngineNavigation();sync();});
  }
  // The generated game.js has already defined dendryModifyUI, but its ready
  // callback has not run yet. Wrapping it here lets us attach to the engine
  // before beginGame() renders the first scene.
  hookDendryModifyUI();
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});
  else install();
})();
</script>
`;

if (!html.includes('</head>') || !html.includes('</body>')) throw new Error('Generated page has no head/body closing tags.');
html = html.replace('</head>', gameplayStyles + '\n</head>');
html = html.replace('</body>', gameplayScript + '\n</body>');

// Embed the exact reference seat coordinates at build time, requiring no network request.
const chamberMapPath=path.join(__dirname,'..','assets','chamber-seatmap.txt');
const chamberMap=fs.readFileSync(chamberMapPath,'utf8').trim();
if(!/^[A-Za-z0-9+/=]+$/.test(chamberMap)||chamberMap.length!==2504){
  throw new Error('Missing or invalid reference seat map');
}
if(!html.includes('__ANNI_CHAMBER_SEATMAP__'))throw new Error('Chamber data placeholder missing');
html=html.replace('__ANNI_CHAMBER_SEATMAP__',chamberMap);

/* The historical banner is loaded directly from Wikimedia Commons. */

/* Bust cached framework assets whenever the campaign bundle changes. */

html = html.replace(
  /(src|href)=("|')((?:\.\/)?(?:jquery-1\.11\.1\.min\.js|core\.js|game\.js|game\.css))\2/gi,
  function (match, attribute, quote, asset) {
    return attribute + '=' + quote + asset + '?v=' + campaignAssetVersion + quote;
  }
);

/* Ship the supplied PSU rose with the generated GitHub Pages site. */
const psuRoseSource = path.join(__dirname, '..', 'assets', 'psu-rose.png');
const psuRoseDestination = path.join(__dirname, '..', 'out', 'html', 'assets', 'psu-rose.png');
if (!fs.existsSync(psuRoseSource)) {
  throw new Error('The PSU rose asset is missing: assets/psu-rose.png');
}
fs.mkdirSync(path.dirname(psuRoseDestination), { recursive: true });
fs.copyFileSync(psuRoseSource, psuRoseDestination);

/* Ship the uploaded MSI symbol alongside the rose. */
const msiSymbolSource = path.join(__dirname, '..', 'assets', 'msi-symbol.webp');
const msiSymbolDestination = path.join(__dirname, '..', 'out', 'html', 'assets', 'msi-symbol.webp');
if (!fs.existsSync(msiSymbolSource)) {
  throw new Error('The MSI symbol asset is missing: assets/msi-symbol.webp');
}
fs.copyFileSync(msiSymbolSource, msiSymbolDestination);

/* Include the user's PRI symbol in the built game. */
const priSymbolSource = path.join(__dirname, '..', 'assets', 'pri-symbol.webp');
const priSymbolDestination = path.join(__dirname, '..', 'out', 'html', 'assets', 'pri-symbol.webp');
if (!fs.existsSync(priSymbolSource)) {
  throw new Error('The PRI symbol asset is missing: assets/pri-symbol.webp');
}
fs.copyFileSync(priSymbolSource, priSymbolDestination);

/* Include the user's uploaded Italy map in the deployed game. */
const italyBackgroundSource = path.join(__dirname, '..', 'assets', 'italy-background.webp');
const italyBackgroundDestination = path.join(__dirname, '..', 'out', 'html', 'assets', 'italy-background.webp');
if (!fs.existsSync(italyBackgroundSource)) {
  throw new Error('The Italy map background is missing: assets/italy-background.webp');
}
fs.copyFileSync(italyBackgroundSource, italyBackgroundDestination);

/* Persist the modified HTML. Without this write, all injected changes are lost. */
fs.writeFileSync(indexPath, html, 'utf8');

const written = fs.readFileSync(indexPath, 'utf8');
if (!written.includes('anni-title-screen-style') || !written.includes('anni-title-screen-script')) {
  throw new Error('Title-menu modifications were not written into index.html.');
}
console.log('Title menu saved: title, historical Giuseppe Memeo banner and menu choices are in one panel.');
console.log('Sidebar configured: Main, Politics, Polls.');
