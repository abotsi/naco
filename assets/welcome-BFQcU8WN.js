import{i as q,o as z,p as k,s as N}from"./index-DvK9_Tjb.js";const C=`<!--
  Page d'accueil publique de Naco : SOURCE UNIQUE du texte de présentation (ton : voir
  docs/presentation.md). Chargée à la demande par welcome.ts, jamais pour un utilisateur connecté
  (sauf « À propos de Naco » dans Réglages, data-mode="about").
  - data-only="visitor" : masqué en mode « À propos » ; data-only="about" : l'inverse.
  - data-only="browser" : masqué quand Naco tourne en application installée.
  - Les ids de section sont repris de l'ancienne /presentation/ : des liens ont déjà été donnés.
-->
<a class="w-skip" href="#contenu">Aller au contenu</a>

<div class="w-wrap">
  <header class="w-top">
    <a class="w-brand" href="#accueil" aria-label="Naco, haut de la page">
      <svg viewBox="0 0 512 512" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#2563eb"/><path d="M136 232a120 120 0 0 1 240 0z" fill="#fbbf24"/><g fill="#fff"><rect x="106" y="256" width="300" height="32" rx="16"/><rect x="106" y="312" width="300" height="32" rx="16"/><rect x="106" y="368" width="300" height="32" rx="16"/></g></svg>
      Naco
    </a>
    <nav class="w-sections" aria-label="Sections de la page">
      <a href="#compatibilite">Compatibilité</a>
      <a href="#confiance">Vie privée</a>
      <a href="#professionnels">Professionnels</a>
    </nav>
    <a class="w-btn w-btn-small w-btn-quiet" href="#connexion" data-only="visitor">Se connecter</a>
    <button class="w-btn w-btn-small w-btn-quiet" type="button" data-action="close" data-only="about">Retour à mes volets</button>
  </header>
</div>

<main id="contenu">
  <div class="w-wrap">
    <div class="w-hero">
      <h1>Naco, <span class="w-accent">vos volets connectés.</span></h1>
      <p class="w-sub">Les volets sont toujours là. Naco les pilote, simplement et gratuitement.</p>
      <p class="w-lead">Naco est une application web gratuite pour piloter les volets roulants et les lumières d’un logement Flexom de 1<sup>re</sup>&nbsp;génération, depuis votre téléphone.</p>
      <div class="w-cta" data-only="visitor">
        <a class="w-btn" href="#inscription">Créer un compte</a>
        <a class="w-btn w-btn-quiet" href="#connexion">J’ai déjà un compte</a>
      </div>
      <p class="w-gen">Pour Flexom 1<sup>re</sup>&nbsp;génération. Votre logement se pilote avec une app Somfy&nbsp;? Naco ne convient pas. <a href="#compatibilite">Vérifier la compatibilité</a></p>
      <figure class="w-demo">
        <div class="w-sun" aria-hidden="true"></div>
        <div class="w-zone" role="group" aria-label="Démonstration : la pièce Séjour">
          <div class="w-z-head">
            <svg class="w-z-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 11V9a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v2"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/></svg>
            <div class="w-z-title"><span class="w-z-name">Séjour</span><span class="w-z-kind">Volet</span></div>
          </div>
          <div class="w-z-row">
            <div class="w-z-val"><span class="w-z-value" data-demo="value">65&nbsp;%</span><span class="w-z-status" data-demo="status">vers 100&nbsp;%</span></div>
            <div class="w-z-presets">
              <button class="w-z-preset" type="button" data-pct="0" aria-pressed="false">Fermer</button>
              <button class="w-z-preset" type="button" data-pct="20" aria-pressed="false">20&nbsp;%</button>
              <button class="w-z-preset" type="button" data-pct="100" aria-pressed="true">Ouvrir</button>
            </div>
          </div>
          <div class="w-z-track" data-demo="track" style="--real: 65; --target: 100;" aria-hidden="true"><div class="w-z-bar"><i class="w-z-target"></i><i class="w-z-real"></i></div><i class="w-z-thumb"></i></div>
          <p class="w-sr" data-demo="live" aria-live="polite"></p>
        </div>
        <figcaption><strong>Essayez&nbsp;:</strong> touchez Fermer, 20&nbsp;% ou Ouvrir. En bleu plein, la position réelle du volet&nbsp;; en hachuré, la position demandée, le temps qu’il y arrive. C’est une démonstration&nbsp;: aucun volet ne bouge.</figcaption>
      </figure>
      <ul class="w-reassure" aria-label="En bref">
        <li>Gratuit</li>
        <li>Sans téléchargement</li>
        <li>Avec le compte Flexom du logement</li>
      </ul>
    </div>
  </div>

  <div class="w-wrap">
    <section class="w-uses" aria-labelledby="t-uses">
      <h2 id="t-uses" class="w-sr">Ce que permet Naco</h2>
      <ul>
        <li>
          <h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="4" rx="1"/><path d="M5 7v14M19 7v14M5 11h14M5 15h14M5 19h14"/></svg>Les volets</h3>
          <p>Ouvrir, fermer ou choisir une position précise, pièce par pièce. Des préréglages pour aller plus vite.</p>
        </li>
        <li>
          <h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg>Les lumières</h3>
          <p>Allumer, éteindre et régler les lumières du logement, depuis le même écran.</p>
        </li>
        <li>
          <h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M5.6 9.6l1.4 1.4M18.4 9.6 17 11"/></svg>Le réveil en douceur</h3>
          <p>Un volet qui s’ouvre progressivement en 5 minutes, tant que Naco reste ouvert à l’écran. Les programmations du logement, elles, s’exécutent même téléphone éteint.</p>
        </li>
      </ul>
    </section>

    <section id="commencer" aria-labelledby="t-commencer">
      <div class="w-sec-head">
        <h2 id="t-commencer"><span class="w-slats" aria-hidden="true"><i></i><i></i><i></i></span>Pour commencer.</h2>
        <p class="w-lead">Trois étapes, la première fois seulement. Ensuite, Naco s’ouvre directement sur vos volets.</p>
      </div>
      <ol class="w-start">
        <li><strong>Créez votre compte Flexom</strong><p>Gratuitement, depuis Naco. Un e-mail de confirmation vous est envoyé pour l’activer. Vous avez déjà un compte&nbsp;? Passez à l’étape suivante.</p></li>
        <li><strong>Connectez-vous</strong><p>Avec l’e-mail et le mot de passe du compte. Se connecter ne modifie rien dans votre logement.</p></li>
        <li><strong>Scannez la clé numérique du logement</strong><p>C’est l’affiche du placard électrique de l’entrée, avec un QR code. Naco vous ajoute alors comme résident du logement. Cette étape est encore expérimentale.</p></li>
      </ol>
      <div class="w-cta w-cta-inline" data-only="visitor">
        <a class="w-btn" href="#inscription">Créer un compte</a>
        <a class="w-link" href="#connexion">J’ai déjà un compte</a>
      </div>
    </section>

    <section id="compatibilite" aria-labelledby="t-compat">
      <div class="w-sec-head">
        <h2 id="t-compat"><span class="w-slats" aria-hidden="true"><i></i><i></i><i></i></span>Conçu pour la première génération.</h2>
      </div>
      <div class="w-compat">
        <div class="w-card">
          <div class="w-compat-head"><h3>Flexom 1<sup>re</sup>&nbsp;génération</h3><span class="w-tag w-yes">Compatible</span></div>
          <p>Les logements reliés au service en ligne Flexom d’origine, ceux que pilotait l’ancienne application «&nbsp;Flexom&nbsp;2.0&nbsp;», que vous l’ayez utilisée ou non.</p>
        </div>
        <div class="w-card">
          <div class="w-compat-head"><h3>Flexom 2<sup>e</sup>&nbsp;génération</h3><span class="w-tag w-no">Non compatible</span></div>
          <p>Les installations plus récentes (Flexom&nbsp;V3), qui reposent sur une plateforme Somfy. Naco ne sait pas les piloter.</p>
        </div>
      </div>
      <details class="w-more w-howto">
        <summary>Comment savoir dans quel cas vous êtes&nbsp;?<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
        <ul>
          <li>Votre logement était prévu pour l’application «&nbsp;Flexom&nbsp;2.0&nbsp;», même si vous ne l’avez jamais installée&nbsp;: c’est très probablement la première génération.</li>
          <li>Votre logement se pilote avec une application Somfy&nbsp;: c’est la deuxième génération, et Naco ne convient pas.</li>
          <li>Dans un même immeuble, deux logements peuvent être de générations différentes. L’expérience d’un voisin ne vaut pas forcément pour vous.</li>
          <li>Le plus simple reste d’essayer&nbsp;: se connecter ne modifie rien dans votre logement. Des identifiants refusés peuvent signifier un mot de passe erroné ou un logement de 2<sup>e</sup>&nbsp;génération.</li>
        </ul>
      </details>
    </section>

    <section id="confiance" aria-labelledby="t-confiance">
      <div class="w-sec-head">
        <h2 id="t-confiance"><span class="w-slats" aria-hidden="true"><i></i><i></i><i></i></span>Vos identifiants restent chez vous.</h2>
        <p class="w-lead">Naco n’a pas de serveur. Rien de ce que vous saisissez ne passe par son auteur.</p>
      </div>
      <div class="w-trust">
        <div class="w-card"><h3>Pas de serveur Naco</h3><p>L’application tourne dans votre navigateur et dialogue directement avec le service en ligne Flexom du logement, celui-là même qu’utilisait l’ancienne application.</p></div>
        <div class="w-card"><h3>Identifiants sur votre appareil</h3><p>Votre e-mail et votre mot de passe sont mémorisés sur votre appareil seulement, pour vous reconnecter sans les retaper. Se déconnecter les efface.</p></div>
        <div class="w-card"><h3>Aucune donnée collectée</h3><p>Pas de statistiques, pas de publicité, pas de traceur. L’auteur ne reçoit rien et ne voit rien.</p></div>
        <div class="w-card"><h3>Code ouvert</h3><p>Naco a vocation à être publié en open source, pour que chacun puisse vérifier ce qui est écrit ici. La publication est en préparation.</p></div>
      </div>
      <details class="w-more w-fine">
        <summary>Deux précisions, par souci d’exactitude<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary>
        <p>Les identifiants sont conservés dans le stockage local du navigateur, sans chiffrement, comme dans la plupart des applications web&nbsp;: sur un téléphone partagé ou non verrouillé, pensez à vous déconnecter après usage.</p>
        <p>La page est hébergée par GitHub Pages, qui voit, comme pour tout site, que votre navigateur l’a chargée.</p>
      </details>
    </section>

    <section id="limites" aria-labelledby="t-limites">
      <div class="w-sec-head">
        <h2 id="t-limites"><span class="w-slats" aria-hidden="true"><i></i><i></i><i></i></span>Ce que Naco est, et ce qu’il n’est pas.</h2>
      </div>
      <ul class="w-limits">
        <li><strong>Expérimental</strong><p>Un projet personnel, fourni tel quel, sans garantie. Des bugs restent possibles&nbsp;; vos interrupteurs, eux, fonctionnent toujours.</p></li>
        <li><strong>Dépendant du service en ligne Flexom</strong><p>Naco commande vos volets par ce service. S’il change, s’arrête, ou si son accès devient réservé à l’application officielle, Naco cessera de fonctionner. Il n’existe aucun contrôle local.</p></li>
        <li><strong>Indépendant</strong><p>Conçu et maintenu bénévolement par un résident. Aucune entreprise derrière, rien à vendre.</p></li>
      </ul>
      <p class="w-disclaimer"><strong>Non-affiliation.</strong> Naco n’est ni affilié, ni approuvé, ni soutenu par Flexom, Ubiant ou U2P, Somfy, ni par les constructeurs, syndics ou exploitants des bâtiments. Ces noms et marques appartiennent à leurs titulaires et ne sont cités que pour indiquer la compatibilité.</p>
    </section>

    <section id="installer" aria-labelledby="t-installer" data-only="browser">
      <div class="w-sec-head">
        <h2 id="t-installer"><span class="w-slats" aria-hidden="true"><i></i><i></i><i></i></span>Mettez Naco sur votre écran d’accueil.</h2>
        <p class="w-lead">Naco s’installe comme une application, sans passer par une boutique. Une fois installé, il s’ouvre d’un geste, directement sur vos volets.</p>
        <p><button class="w-btn" type="button" data-action="install" hidden>Installer l’application</button></p>
      </div>
      <div class="w-steps">
        <div class="w-card">
          <h3>iPhone (Safari)</h3>
          <ol>
            <li>Ouvrez cette page dans Safari.</li>
            <li>Touchez le bouton Partager.</li>
            <li>Choisissez «&nbsp;Sur l’écran d’accueil&nbsp;».</li>
            <li>Ouvrez Naco depuis l’écran d’accueil et connectez-vous si Naco vous le demande.</li>
          </ol>
        </div>
        <div class="w-card">
          <h3>Android (Chrome)</h3>
          <ol>
            <li>Ouvrez cette page dans Chrome.</li>
            <li>Touchez le menu, les trois points en haut à droite.</li>
            <li>Choisissez «&nbsp;Installer l’application&nbsp;» ou «&nbsp;Ajouter à l’écran d’accueil&nbsp;».</li>
            <li>Ouvrez Naco depuis l’écran d’accueil et connectez-vous si Naco vous le demande.</li>
          </ol>
        </div>
      </div>
    </section>

    <section id="origine" aria-labelledby="t-origine">
      <div class="w-split">
        <div class="w-sec-head">
          <h2 id="t-origine"><span class="w-slats" aria-hidden="true"><i></i><i></i><i></i></span>Pourquoi Naco existe.</h2>
        </div>
        <div class="w-prose">
          <p>Les logements Flexom de première génération se pilotaient avec une application dédiée, «&nbsp;Flexom&nbsp;2.0&nbsp;». Elle a été retirée des boutiques d’applications. Les volets sont restés en place, et le service en ligne qui les relie est toujours exploité. Depuis 2026, une application officielle a pris le relais&nbsp;: renseignez-vous auprès de votre syndic ou de l’exploitant.</p>
          <p>Beaucoup d’habitants se sont retrouvés avec des volets motorisés qu’ils ne pouvaient plus commander depuis leur téléphone, et les nouveaux arrivants n’ont jamais pu le faire. Naco est né de ce manque. Son auteur est un résident, développeur à ses heures, qui voulait retrouver cet usage chez lui et l’a partagé avec ceux qui sont dans la même situation.</p>
          <p>Naco ne remplace pas l’offre officielle&nbsp;: il ne propose ni entretien, ni dépannage, ni fonctions avancées. Il s’adresse à ceux qui veulent simplement piloter volets et lumières depuis leur téléphone, gratuitement et sans passer par une boutique d’applications&nbsp;:</p>
          <p class="w-quote">continuer à ouvrir ses volets le matin.</p>
          <div class="w-name-card">
            <svg viewBox="0 0 52 52" aria-hidden="true"><rect x="4" y="4" width="44" height="44" rx="6" fill="none" stroke="currentColor" stroke-width="2.5"/><g stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M11 13l30 3M11 21l30 3M11 29l30 3M11 37l30 3"/></g></svg>
            <p><strong>D’où vient le nom&nbsp;?</strong>Un <em>naco</em> est la fenêtre à lamelles, ou jalousie, que l’on trouve partout en Afrique de l’Ouest. Un clin d’œil à nos volets, et un hommage.</p>
          </div>
        </div>
      </div>
    </section>

    <section id="professionnels" aria-labelledby="t-pro">
      <div class="w-official">
        <div class="w-prose">
          <h2 id="t-pro">Vous êtes le constructeur, le syndic ou l’exploitant&nbsp;?</h2>
          <p>Bonjour, et merci de votre visite. Naco est né d’un besoin d’habitants, pas d’un désaccord. Il ne cherche pas à concurrencer une offre&nbsp;: il offre un usage simple, gratuit et sans boutique d’applications à des résidents qui veulent seulement piloter leurs volets et leurs lumières. Il ne reprend ni le service d’entretien ni les fonctions avancées de l’application officielle.</p>
          <p>Il n’agit que sur le compte de chaque utilisateur, avec ses propres identifiants, auprès du service en ligne (le cloud Hemis d’Ubiant). Il ne l’interroge pas en boucle&nbsp;: il reçoit l’état des volets en direct, relit au plus une fois toutes les 10&nbsp;secondes quand on rouvre l’application, et limite ses nouvelles tentatives en cas d’erreur.</p>
          <p>Son auteur est ouvert à la discussion et prêt à&nbsp;:</p>
          <ul>
            <li>échanger pour comprendre vos contraintes et vos attentes&nbsp;;</li>
            <li>ajuster Naco (fréquence des appels, mentions, périmètre) selon vos besoins&nbsp;;</li>
            <li>indiquer aux résidents votre application officielle et ce qu’elle apporte de plus&nbsp;;</li>
            <li>retirer Naco, à votre demande.</li>
          </ul>
        </div>
        <div class="w-contact">
          <h3>Prendre contact</h3>
          <p>Ouvrez un échange sur le dépôt du projet en indiquant qui vous êtes et ce que vous souhaitez. Il faut pour cela un compte GitHub, gratuit. Ces échanges sont publics&nbsp;: si vous préférez un canal privé, dites-le simplement dans ce premier message, et un échange privé pourra être convenu.</p>
          <p>Chaque message est lu et traité avec attention, y compris une demande de retrait.</p>
          <a class="w-btn" href="https://github.com/abotsi/naco/issues" target="_blank" rel="noopener">Écrire à l’auteur</a>
          <code>github.com/abotsi/naco/issues</code>
        </div>
      </div>
    </section>

    <div class="w-closing" data-only="visitor">
      <svg viewBox="0 0 512 512" width="56" height="56" aria-hidden="true"><rect width="512" height="512" rx="112" fill="#2563eb"/><path d="M136 232a120 120 0 0 1 240 0z" fill="#fbbf24"/><g fill="#fff"><rect x="106" y="256" width="300" height="32" rx="16"/><rect x="106" y="312" width="300" height="32" rx="16"/><rect x="106" y="368" width="300" height="32" rx="16"/></g></svg>
      <h2>Prêt à ouvrir vos volets&nbsp;?</h2>
      <div class="w-cta w-cta-center">
        <a class="w-btn" href="#inscription">Créer un compte</a>
        <a class="w-link" href="#connexion">J’ai déjà un compte</a>
      </div>
    </div>
    <div class="w-closing" data-only="about">
      <button class="w-btn" type="button" data-action="close">Retour à mes volets</button>
    </div>
  </div>
</main>

<footer class="w-footer">
  <div class="w-wrap">
    <p><strong>Naco</strong>, vos volets connectés. Un projet indépendant, gratuit et bénévole, fait par un résident pour des résidents.</p>
    <p>Naco n’est pas un produit officiel et n’engage ni Flexom, ni Ubiant ou U2P, ni Somfy, ni aucun constructeur, syndic ou exploitant.</p>
  </div>
</footer>
`;function M(t,e,r){return r?`vers ${e} %`:t>=100?"Ouvert":t<=0?"Fermé":""}function S(t,e){return Math.max(500,Math.abs(e-t)*30)}const m=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function A(t){const e=document.createElement("div");e.className="welcome",e.id="accueil",e.dataset.mode=t.mode,q()&&(e.dataset.standalone=""),e.innerHTML=C,e.querySelectorAll('[data-action="close"]').forEach(n=>{n.addEventListener("click",()=>t.onClose?.())}),t.mode==="about"&&e.addEventListener("click",n=>{const s=n.target.closest('a[href^="#"]');s&&(n.preventDefault(),u(s.getAttribute("href")??"",!0))});const r=j(e),l=e.querySelector('[data-action="install"]'),d=l?z(n=>{l.hidden=!n}):()=>{};l?.addEventListener("click",()=>void k());function u(n,s=!1){const a=N(n),p=n.replace(/^#/,"")==="accueil";if(!a&&!p)return;const o=s&&!m()?"smooth":"instant";requestAnimationFrame(()=>{a?e.querySelector(`#${a}`)?.scrollIntoView({block:"start",behavior:o}):window.scrollTo({top:0,behavior:o})})}return{el:e,reveal:u,destroy:()=>{r(),d()}}}function j(t){const e=t.querySelector('[data-demo="track"]'),r=t.querySelector('[data-demo="value"]'),l=t.querySelector('[data-demo="status"]'),d=t.querySelector('[data-demo="live"]'),u=Array.from(t.querySelectorAll(".w-z-preset"));if(!e||!r||!l||!d)return()=>{};let n=65,s=100,a=0,p=null;const o=i=>{e.style.setProperty("--real",n.toFixed(2)),e.style.setProperty("--target",String(s)),e.dataset.moving=String(i),r.textContent=`${Math.round(n)} %`,l.textContent=M(Math.round(n),s,i);for(const c of u)c.setAttribute("aria-pressed",String(Number(c.dataset.pct)===s))},v=()=>{n=s,o(!1),d.textContent=`Démonstration : volet du Séjour à ${s} %.`},h=i=>{if(cancelAnimationFrame(a),s=i,m()||Math.abs(i-n)<.5){v();return}const c=n,f=S(c,i),w=performance.now();o(!0);const b=x=>{const g=Math.min(1,(x-w)/f),y=1-(1-g)**1.6;n=c+(i-c)*y,g<1?(o(!0),a=requestAnimationFrame(b)):v()};a=requestAnimationFrame(b)};for(const i of u)i.addEventListener("click",()=>h(Number(i.dataset.pct)));return o(!0),m()?v():p=setTimeout(()=>h(100),900),()=>{cancelAnimationFrame(a),p&&clearTimeout(p)}}export{A as mountWelcome};
