// =====================================================================
// i18n/ui.js — Textes de l'interface affichés par JavaScript (FR / EN)
// ---------------------------------------------------------------------
// Script classique, chargé avant les autres scripts de chaque page.
// Expose window.CJ :
//   CJ.lang                 'fr' | 'en' (d'après <html lang>)
//   CJ.t(cle, variables)    texte traduit, ex. CJ.t('lieux.count', { n: 3 })
//                           (une valeur { un, plusieurs } choisit selon n)
//   CJ.url(page, suffixe)   adresse d'une page dans la langue courante,
//                           ex. CJ.url('lieux', '?filtre=bars')
//   CJ.desc(lieu)           description du lieu (anglaise si dispo, sinon française)
//   CJ.descLang(lieu)       langue réelle de cette description ('fr' | 'en')
//   CJ.catNom(categorie)    nom de catégorie dans la langue courante
//
// Les textes des pages HTML sont traduits ailleurs (scripts/build-i18n.py).
// =====================================================================

(function () {
    var lang = (document.documentElement.lang || 'fr').slice(0, 2) === 'en' ? 'en' : 'fr';

    // Adresses des pages (absolues, valables depuis n'importe quel dossier)
    var PAGES = {
        fr: { accueil: '/', lieux: '/lieux.html', quartier: '/quartier.html', mag: '/mag.html', contact: '/contact.html' },
        en: { accueil: '/en/', lieux: '/en/places.html', quartier: '/en/neighbourhood.html', mag: '/en/mag.html', contact: '/en/contact.html' }
    };

    var TEXTES = {
        fr: {
            // Lieux : liste, carte, filtres
            'lieux.tout': 'Tout',
            'lieux.count': { un: '{n} lieu', plusieurs: '{n} lieux' },
            'lieux.chargementErreur': 'Impossible de charger les lieux. Réessaie plus tard.',
            'lieux.fab.carte': 'Carte',
            'lieux.fab.liste': 'Liste',
            'lieux.fab.versListe': 'Revenir à la liste des lieux',
            'lieux.fab.versCarte': 'Voir les lieux sur la carte',
            'lieux.locate.once': 'Me localiser',
            'lieux.locate.live': 'Suivre en direct',
            'lieux.locate.liveAria': 'Suivre ma position en direct',
            'lieux.locate.stop': 'Arrêter le suivi',
            'lieux.locate.refusee': "Localisation refusée. Autorise l'accès à ta position dans les réglages de ton navigateur pour utiliser cette fonction.",
            'lieux.locate.indisponible': 'Position indisponible pour le moment. Réessaie dans quelques instants.',
            'lieux.locate.delai': 'La localisation a mis trop de temps à répondre. Réessaie.',
            'lieux.locate.impossible': 'Impossible de te localiser pour le moment.',

            // Accueil
            'home.coeursVide': 'Pas encore de coups de cœur. <a href="{url}">Parcours tous les lieux</a>.',
            'home.voirLes': 'voir les {n} →',
            'home.voirSurCarte': { un: 'Le voir sur la carte', plusieurs: 'Les {n} sur la carte' },
            'home.voirLieux': { un: 'Voir le lieu', plusieurs: 'Voir les {n} lieux' },

            // Barre d'accès rapide (mobile) et raccourci « carte » du bandeau
            'barre.aria': 'Accès rapide',
            'barre.carte': 'Carte',
            'barre.pres': 'Près de moi',
            'barre.lieux': 'Lieux',
            'barre.ouvrirCarte': 'Ouvrir la carte des lieux',
            'home.indisponible': 'Les lieux sont momentanément indisponibles. <a href="{url}">Réessayer depuis la page Lieux</a>.',
            'home.edition': 'N° {numero} — {saison} {annee}',
            'home.saison.automne': 'Automne',
            'home.saison.hiver': 'Hiver',
            'home.saison.printemps': 'Printemps',
            'home.saison.ete': 'Été',

            // Mag
            'mag.lienCopie': 'Lien copié dans le presse-papiers.',

            // Contact
            'contact.envoi': 'Envoi…',
            'contact.envoyer': 'Envoyer',
            'contact.ok': '✅ Message envoyé, merci ! On te répondra bientôt.',
            'contact.erreur': 'Une erreur est survenue.',
            'contact.reseau': '❌ Problème réseau, réessaie plus tard.',

            // PWA : aide à l'installation sur iPhone
            'pwa.titre': 'Installer Cours Ju',
            'pwa.etape1': 'Touche le bouton <strong>Partager</strong> {icone}<small>en bas de Safari, parfois derrière le menu « ⋯ »</small>',
            'pwa.etape2': "Choisis <strong>Sur l'écran d'accueil</strong>",
            'pwa.etape3': 'Confirme avec <strong>Ajouter</strong>',
            'pwa.fait': "C'est fait",
            'pwa.plusTard': 'Plus tard'
        },
        en: {
            'lieux.tout': 'All',
            'lieux.count': { un: '{n} place', plusieurs: '{n} places' },
            'lieux.chargementErreur': 'Places could not be loaded. Please try again later.',
            'lieux.fab.carte': 'Map',
            'lieux.fab.liste': 'List',
            'lieux.fab.versListe': 'Back to the list of places',
            'lieux.fab.versCarte': 'See the places on the map',
            'lieux.locate.once': 'Find me',
            'lieux.locate.live': 'Live tracking',
            'lieux.locate.liveAria': 'Follow my position live',
            'lieux.locate.stop': 'Stop tracking',
            'lieux.locate.refusee': 'Location access denied. Allow location access in your browser settings to use this feature.',
            'lieux.locate.indisponible': 'Your position is unavailable right now. Please try again in a moment.',
            'lieux.locate.delai': 'Locating you took too long. Please try again.',
            'lieux.locate.impossible': 'We could not find your position right now.',
            'home.coeursVide': 'No picks yet. <a href="{url}">Browse all the places</a>.',
            'home.voirLes': 'see all {n} →',
            'home.voirSurCarte': { un: 'See it on the map', plusieurs: 'All {n} on the map' },
            'home.voirLieux': { un: 'See the place', plusieurs: 'See all {n} places' },

            'barre.aria': 'Quick access',
            'barre.carte': 'Map',
            'barre.pres': 'Near me',
            'barre.lieux': 'Places',
            'barre.ouvrirCarte': 'Open the map of places',
            'home.indisponible': 'Places are temporarily unavailable. <a href="{url}">Try again from the Places page</a>.',
            'home.edition': 'No. {numero} — {saison} {annee}',
            'home.saison.automne': 'Autumn',
            'home.saison.hiver': 'Winter',
            'home.saison.printemps': 'Spring',
            'home.saison.ete': 'Summer',

            'mag.lienCopie': 'Link copied to the clipboard.',

            'contact.envoi': 'Sending…',
            'contact.envoyer': 'Send',
            'contact.ok': '✅ Message sent, thank you! We’ll get back to you soon.',
            'contact.erreur': 'Something went wrong.',
            'contact.reseau': '❌ Network problem, please try again later.',

            'pwa.titre': 'Install Cours Ju',
            'pwa.etape1': 'Tap the <strong>Share</strong> button {icone}<small>at the bottom of Safari, sometimes behind the “⋯” menu</small>',
            'pwa.etape2': 'Choose <strong>Add to Home Screen</strong>',
            'pwa.etape3': 'Confirm with <strong>Add</strong>',
            'pwa.fait': 'Done',
            'pwa.plusTard': 'Later'
        }
    };

    function t(cle, vars) {
        var texte = (TEXTES[lang] && TEXTES[lang][cle]) || TEXTES.fr[cle] || cle;
        vars = vars || {};
        if (typeof texte === 'object') texte = vars.n > 1 ? texte.plusieurs : texte.un;
        return texte.replace(/\{(\w+)\}/g, function (m, k) {
            return vars[k] !== undefined ? vars[k] : m;
        });
    }

    function url(page, suffixe) {
        return (PAGES[lang][page] || PAGES[lang].accueil) + (suffixe || '');
    }

    function desc(lieu) {
        if (!lieu) return '';
        if (lang === 'en' && lieu.description_en) return lieu.description_en;
        return lieu.description || '';
    }

    function descLang(lieu) {
        return lang === 'en' && lieu && lieu.description_en ? 'en' : 'fr';
    }

    function catNom(cat) {
        if (!cat) return '';
        return (lang === 'en' && cat.nom_en) || cat.nom || '';
    }

    window.CJ = { lang: lang, t: t, url: url, desc: desc, descLang: descLang, catNom: catNom };

    // =====================
    // Accès à la carte depuis toutes les pages (styles dans style.css) :
    //   - mobile : barre fixe en bas d'écran « Carte · Près de moi · Lieux »
    //   - bandeau : icône « carte » à côté du menu (mobile)
    // Pas sur la page Lieux elle-même (elle a son bouton Carte / Liste) ni sur l'administration.
    // Sur l'accueil, la barre n'apparaît qu'une fois la couverture (et ses boutons) dépassée.
    // =====================
    var ICONES = {
        carte: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4Z"/><path d="M9 4v14M15 6v14"/>',
        pres: '<circle cx="12" cy="12" r="3.2"/><circle cx="12" cy="12" r="8"/><path d="M12 1.5v3M12 19.5v3M1.5 12h3M19.5 12h3"/>',
        lieux: '<path d="M4 6h16M4 12h16M4 18h10"/>'
    };

    function icone(nom) {
        return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONES[nom] + '</svg>';
    }

    function accesCarte() {
        var chemin = location.pathname;
        if (/^\/(en\/places|lieux)(\.html)?$/.test(chemin) || /admin/.test(chemin)) return;

        var liens = [
            { cle: 'carte', href: url('lieux', '#carte') },
            { cle: 'pres', href: url('lieux', '?pres=1#carte') },
            { cle: 'lieux', href: url('lieux') }
        ];
        var barre = document.createElement('nav');
        barre.className = 'barre-carte';
        barre.setAttribute('aria-label', t('barre.aria'));
        barre.innerHTML = liens.map(function (l) {
            return '<a class="barre-carte-lien barre-carte-lien--' + l.cle + '" href="' + l.href + '">' +
                icone(l.cle) + '<span>' + t('barre.' + l.cle) + '</span></a>';
        }).join('');
        document.body.appendChild(barre);
        document.body.classList.add('avec-barre-carte');

        var burger = document.getElementById('navBurger');
        if (burger && !document.querySelector('.nav-carte')) {
            var raccourci = document.createElement('a');
            raccourci.className = 'nav-carte';
            raccourci.href = url('lieux', '#carte');
            raccourci.setAttribute('aria-label', t('barre.ouvrirCarte'));
            raccourci.innerHTML = icone('carte');
            burger.parentNode.insertBefore(raccourci, burger);
        }

        var couverture = document.querySelector('[data-cover-cta]');
        if (couverture && 'IntersectionObserver' in window) {
            barre.classList.add('is-cachee');
            new IntersectionObserver(function (entrees) {
                var e = entrees[0];
                // Cachée tant que les boutons de la couverture sont à l'écran ou plus bas
                barre.classList.toggle('is-cachee', e.isIntersecting || e.boundingClientRect.top > 0);
            }).observe(couverture);
        }
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', accesCarte);
    else accesCarte();
})();
