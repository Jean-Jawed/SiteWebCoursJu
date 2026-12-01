// =====================
// pwa.js — Partagé par toutes les pages publiques
// Gère : enregistrement du service worker + CTA « Installer l'app »
//
// Les CTA sont des éléments [data-pwa-install] masqués par défaut (attribut hidden),
// avec un bouton [data-pwa-install-btn]. Ils ne s'affichent que si l'installation
// est possible, et disparaissent une fois l'app installée.
// =====================

(() => {
    const IOS_DONE_KEY = 'pwa-ios-installed';
    const FIRST_LAUNCH_KEY = 'pwa-premier-lancement';
    const SESSION_LAUNCH_KEY = 'pwa-lancement';

    // =====================
    // Service worker
    // =====================
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('/sw.js').catch(err => {
                console.warn('[PWA] Service worker non enregistré :', err);
            });
        });
    }

    // =====================
    // Détection de l'environnement
    // =====================
    const standaloneQuery = window.matchMedia('(display-mode: standalone)');
    const isStandalone = () => standaloneQuery.matches || navigator.standalone === true;

    // iPadOS se présente comme un Mac : on le repère au tactile
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent)
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

    function storageGet(key) {
        try { return localStorage.getItem(key); } catch (_) { return null; }
    }

    function storageSet(key, value) {
        try { localStorage.setItem(key, value); } catch (_) {}
    }

    function sessionGet(key) {
        try { return sessionStorage.getItem(key); } catch (_) { return null; }
    }

    function sessionSet(key, value) {
        try { sessionStorage.setItem(key, value); } catch (_) {}
    }

    function platform() {
        if (isIOS) return 'ios';
        return /Android/i.test(navigator.userAgent) ? 'android' : 'desktop';
    }

    // =====================
    // Mesure (websites-monitoring)
    // =====================
    // window.monitoringTrack(action, cible) est exposé par le script de suivi,
    // chargé en fin de <body>. Résultat de la promesse :
    //   true / false : envoi réussi / échoué (version actuelle du script)
    //   undefined    : envoyé, sans retour (ancienne version du script en cache)
    //   null         : script absent (hors ligne, bloqueur) : rien n'est parti
    function monitor(action, target) {
        const send = () => (typeof window.monitoringTrack === 'function'
            ? window.monitoringTrack(action, target || null)
            : null);
        if (typeof window.monitoringTrack === 'function' || document.readyState === 'complete') {
            return Promise.resolve(send());
        }
        return new Promise(resolve => {
            window.addEventListener('load', () => resolve(send()), { once: true });
        });
    }

    function track(name, params = {}) {
        if (typeof window.gtag === 'function') window.gtag('event', name, params);
        monitor(name, params.platform || params.outcome);
    }

    // Ouvertures depuis l'icône (app installée) : une par session, et la toute
    // première une seule fois par appareil. Sur iPhone, c'est le seul moyen de
    // compter les installations (Safari ne signale pas l'ajout à l'écran d'accueil),
    // et l'app installée a son propre stockage, distinct de celui de Safari.
    function trackLaunch() {
        if (!isStandalone() || sessionGet(SESSION_LAUNCH_KEY)) return;
        sessionSet(SESSION_LAUNCH_KEY, '1');
        monitor('pwa_lancement', platform());

        if (storageGet(FIRST_LAUNCH_KEY) === '1') return;
        monitor('pwa_premier_lancement', platform()).then(sent => {
            // Échec ou script absent : on réessaiera à la prochaine ouverture
            if (sent !== false && sent !== null) storageSet(FIRST_LAUNCH_KEY, '1');
        });
    }

    // =====================
    // Affichage des CTA
    // =====================
    let deferredPrompt = null;

    function setCtaVisible(visible) {
        document.querySelectorAll('[data-pwa-install]').forEach(el => {
            el.hidden = !visible;
        });
    }

    function refresh() {
        if (isStandalone()) return setCtaVisible(false);
        if (deferredPrompt) return setCtaVisible(true);
        if (isIOS) return setCtaVisible(storageGet(IOS_DONE_KEY) !== '1');
        setCtaVisible(false);
    }

    // Chrome, Edge, Samsung Internet : l'événement n'est émis que si l'app
    // est installable et pas encore installée
    window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        deferredPrompt = event;
        refresh();
    });

    window.addEventListener('appinstalled', () => {
        deferredPrompt = null;
        setCtaVisible(false);
        track('pwa_installed', { platform: platform() });
    });

    standaloneQuery.addEventListener?.('change', refresh);

    async function onInstallClick() {
        track('pwa_cta_click', { platform: deferredPrompt ? 'prompt' : (isIOS ? 'ios' : 'other') });

        if (deferredPrompt) {
            const prompt = deferredPrompt;
            deferredPrompt = null;
            prompt.prompt();
            const { outcome } = await prompt.userChoice;
            track('pwa_prompt_result', { outcome });
            refresh();
            return;
        }

        if (isIOS) openIosDialog();
    }

    // =====================
    // Aide à l'installation sur iPhone / iPad
    // =====================
    const SHARE_ICON = `<svg class="pwa-share-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3v12M8 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M7 10H5v11h14V10h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    let iosDialog = null;

    // Textes de l'aide (i18n/ui.js), avec repli si le module n'est pas chargé
    function tr(cle, vars) {
        return window.CJ ? window.CJ.t(cle, vars) : cle;
    }

    function openIosDialog() {
        if (!iosDialog) {
            iosDialog = document.createElement('dialog');
            iosDialog.className = 'pwa-dialog';
            iosDialog.setAttribute('aria-labelledby', 'pwaDialogTitle');
            iosDialog.innerHTML = `<div class="pwa-dialog-body">
                <img src="/icons/icon-192.png" alt="" class="pwa-dialog-icon" width="56" height="56">
                <h2 class="pwa-dialog-title" id="pwaDialogTitle">${tr('pwa.titre')}</h2>
                <ol class="pwa-dialog-steps">
                    <li>${tr('pwa.etape1', { icone: SHARE_ICON })}</li>
                    <li>${tr('pwa.etape2')}</li>
                    <li>${tr('pwa.etape3')}</li>
                </ol>
                <div class="pwa-dialog-actions">
                    <button type="button" class="install-btn" data-pwa-done>${tr('pwa.fait')}</button>
                    <button type="button" class="pwa-dialog-close" data-pwa-close>${tr('pwa.plusTard')}</button>
                </div>
            </div>`;
            document.body.appendChild(iosDialog);

            iosDialog.querySelector('[data-pwa-close]').addEventListener('click', () => iosDialog.close());
            iosDialog.querySelector('[data-pwa-done]').addEventListener('click', () => {
                storageSet(IOS_DONE_KEY, '1');
                // Simple déclaration : le vrai compte iPhone est pwa_premier_lancement
                track('pwa_ios_declare', { platform: 'ios' });
                iosDialog.close();
                refresh();
            });
            // Clic sur le fond (hors .pwa-dialog-body) : fermer
            iosDialog.addEventListener('click', event => {
                if (event.target === iosDialog) iosDialog.close();
            });
        }
        iosDialog.showModal();
    }

    // =====================
    // Initialisation
    // =====================
    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('[data-pwa-install-btn]').forEach(btn => {
            btn.addEventListener('click', onInstallClick);
        });
        refresh();
        trackLaunch();
    });
})();
