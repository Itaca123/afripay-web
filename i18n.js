/**
 * AfriPay site i18n
 * Angola (AO) → português | RD Congo (CD) → français
 */
(function () {
  const STORAGE_KEY = 'afripay_site_country';

  const STRINGS = {
    pt: {
      docTitle: 'AfriPay — Pagamentos Transfronteiriços | Angola & RDC',
      metaDesc:
        'AfriPay — pagamentos transfronteiriços entre Angola e a RDC. Mobile money, liquidação em USD, KYC Didit, rede de agentes e pagamentos QR.',
      navHow: 'Como funciona',
      navFeatures: 'Funcionalidades',
      navCorridors: 'Corredores',
      navAgents: 'Agentes',
      navSecurity: 'Segurança',
      navFaq: 'FAQ',
      navAppWeb: 'App web',
      navDownload: 'Descarregar APK',
      menu: 'Menu',
      badge: 'Fintech • Angola & República Democrática do Congo',
      heroTitle: 'Pagamentos transfronteiriços ',
      heroTitleAccent: 'sem barreiras.',
      heroLead:
        'A AfriPay liga carteiras móveis e contas digitais entre Angola e a RDC. Liquidação estável em USD, verificação de identidade integrada e uma rede de agentes para depositar ou levantar dinheiro perto de si.',
      heroApk: 'Descarregar APK',
      heroIos: 'iOS — link permanente',
      heroWeb: 'App web',
      labelApk: 'Android — link APK (copiar)',
      copyApk: 'Copiar APK',
      labelIos: 'iOS — app web (copiar)',
      copyIos: 'Copiar iOS',
      heroNote:
        'Versão de teste 1.0.5+6 • Android: APK no Storage. iOS: link permanente (redirecciona quando TestFlight estiver activo). Não usar afripay.com — domínio de terceiros.',
      whyTitle: 'Porquê a AfriPay?',
      whyUsd: 'Liquidação estável entre corredores',
      whyKyc: 'Identidade verificada antes de operar',
      whyQr: 'Pagamentos com screening anti-fraude',
      whyAgents: 'Cash-in e cash-out por geolocalização',
      howLabel: 'Simples',
      howTitle: 'Como funciona',
      howLead:
        'Três passos para enviar ou receber dinheiro com confiança, do telemóvel ou num ponto de agente.',
      how1Title: 'Crie a sua conta',
      how1Body:
        'Registe-se, escolha o seu mercado (Angola ou RDC) e complete a verificação de identidade com documento oficial.',
      how2Title: 'Carregue ou envie',
      how2Body:
        'Deposite na carteira via parceiros de pagamento ou transfira para outro utilizador AfriPay no outro país.',
      how3Title: 'Levante perto de si',
      how3Body:
        'Encontre agentes no mapa, pague com QR AfriPay ou EMIS, e acompanhe tudo em tempo real na app.',
      featLabel: 'Plataforma',
      featTitle: 'Tudo o que precisa num só lugar',
      featLead:
        'Desenhada para utilizadores finais, agentes bancários e conformidade regulatória regional.',
      feat1Title: 'Corredor Angola ↔ RDC',
      feat1Body:
        'Transferências locais e transfronteiriças com conversão via USD para reduzir risco cambial e acelerar a liquidação.',
      feat2Title: 'KYC com Didit',
      feat2Body:
        'Verificação automática de documentos. O estado da conta actualiza-se na app assim que a análise é concluída.',
      feat3Title: 'Rede de agentes',
      feat3Body:
        'Mapa e lista de agentes próximos com stock físico, para cash-in e cash-out onde não há banco à porta.',
      feat4Title: 'Pagamentos QR',
      feat4Body:
        'Pague com QR AfriPay ou EMIS. Cada pagamento passa por screening de parceiro e monitorização anti-fraude.',
      feat5Title: 'PIN da carteira',
      feat5Body:
        'Operações sensíveis protegidas por PIN definido pelo utilizador, com sessão segura na app.',
      feat6Title: 'Tempo real',
      feat6Body:
        'Saldos, perfil e estado KYC sincronizados via Supabase Realtime — sem precisar de actualizar manualmente.',
      mktLabel: 'Mercados',
      mktTitle: 'Dois países, uma só plataforma',
      mktLead:
        'Integração com operadoras e parceiros de pagamento líderes em cada mercado.',
      aoBody:
        'Conta em Kwanza (AOA) com liquidação e tesouraria alinhadas ao ecossistema local.',
      aoLi1: 'Unitel Money e parceiros EMIS',
      aoLi2: 'Depósitos e levantamentos via agentes',
      aoLi3: 'Transferências locais e para a RDC',
      cdTitle: 'República Democrática do Congo',
      cdBody:
        'Conta em USD no corredor congolês, adequada ao uso regional de dólar digital.',
      cdLi1: 'M-Pesa e carteiras parceiras',
      cdLi2: 'QR e pagamentos interoperáveis',
      cdLi3: 'Receba e envie a partir de Angola',
      bizLabel: 'Para negócios',
      bizTitle: 'Seja um agente AfriPay',
      bizLead:
        'Monetize o fluxo de cash-in e cash-out na sua zona. A app mostra a sua localização a clientes próximos e gere o stock físico disponível.',
      bizLi1: 'Painel dedicado para agentes bancários',
      bizLi2: 'Transacções e saldo de tesouraria visíveis',
      bizLi3: 'Mais clientes através da geolocalização',
      bizCta: 'Instalar app e registar como agente',
      opsTitle: 'Operadoras suportadas (em expansão)',
      opsBody:
        'Unitel Money, M-Pesa, Multicaixa Express, Orange Money e parceiros EMIS — com arquitectura pronta para novos rails de pagamento.',
      secLabel: 'Confiança',
      secTitle: 'Segurança e conformidade',
      secLead:
        'Construído com práticas de fintech moderna: identidade verificada, dados isolados e webhooks assinados.',
      sec1Title: 'Row Level Security (RLS)',
      sec1Body:
        'Cada utilizador acede apenas aos seus dados no Supabase. Saldos e movimentos não são visíveis entre contas.',
      sec2Title: 'Verificação Didit',
      sec2Body:
        'Documentos analisados por parceiro certificado; decisão final via webhook seguro para o perfil.',
      sec3Title: 'Screening de pagamentos QR',
      sec3Body:
        'Validação de parceiro EMIS e monitorização Didit antes de debitar a carteira em pagamentos QR.',
      sec4Title: 'Infraestrutura em nuvem',
      sec4Body:
        'Edge Functions, base de dados gerida e segredos de API guardados fora da app móvel.',
      faqLabel: 'Ajuda',
      faqTitle: 'Perguntas frequentes',
      faq1Q: 'A app está disponível na Play Store?',
      faq1A:
        'Nesta fase disponibilizamos o APK Android para descarregar (não precisa de loja). Use «Descarregar APK» ou copie o link directo. A Play Store será anunciada mais tarde.',
      faq2Q: 'Preciso de internet para usar?',
      faq2A:
        'Sim. A AfriPay é uma carteira digital online. Para encontrar agentes e sincronizar saldos é necessária ligação à Internet.',
      faq3Q: 'Quanto tempo demora a verificação KYC?',
      faq3A:
        'Após enviar o documento, a análise pode ser automática (Didit) ou manual no portal admin. Recebe a confirmação na app.',
      faq4Q: 'Posso usar no iPhone?',
      faq4A:
        'Sim. Use o link permanente iOS (o mesmo endereço redirecciona para TestFlight quando estiver activo). Enquanto isso, também pode usar a app web no Safari.',
      faq5Q: 'Como contacto o suporte?',
      faq5A:
        'Envie email para suporte@afripay.com. Para parcerias comerciais: parceiros@afripay.com.',
      ctaTitle: 'Descarregar a app de teste',
      ctaLead:
        'Android: descarrega o APK ou copia o link. iOS: usa o link permanente (redirecciona para TestFlight quando disponível).',
      ctaApk: 'Descarregar APK Android',
      ctaDirect: 'Link directo:',
      copy: 'Copiar',
      copied: 'Copiado!',
      ctaIos: 'iOS permanente:',
      storePlay: 'Google Play — em breve',
      storeWeb: 'App web (Safari)',
      footerTag:
        'Tecnologia financeira para integração regional. Unimos redes e eliminamos fronteiras.',
      footerProduct: 'Produto',
      footerLegal: 'Legal & contacto',
      footerCopy: '© 2026 AfriPay. Todos os direitos reservados.',
      footerMarkets: 'Angola · República Democrática do Congo',
      countryHint: 'Escolha o país',
      countryAo: 'Angola',
      countryCd: 'RD Congo',
      countryLangAo: 'Português',
      countryLangCd: 'Français',
    },
    fr: {
      docTitle: 'AfriPay — Paiements transfrontaliers | Angola & RDC',
      metaDesc:
        'AfriPay — paiements transfrontaliers entre l’Angola et la RDC. Mobile money, règlement en USD, KYC Didit, réseau d’agents et paiements QR.',
      navHow: 'Comment ça marche',
      navFeatures: 'Fonctionnalités',
      navCorridors: 'Corridors',
      navAgents: 'Agents',
      navSecurity: 'Sécurité',
      navFaq: 'FAQ',
      navAppWeb: 'App web',
      navDownload: 'Télécharger l’APK',
      menu: 'Menu',
      badge: 'Fintech • Angola & République démocratique du Congo',
      heroTitle: 'Paiements transfrontaliers ',
      heroTitleAccent: 'sans barrières.',
      heroLead:
        'AfriPay relie les portefeuilles mobiles et comptes numériques entre l’Angola et la RDC. Règlement stable en USD, vérification d’identité intégrée et un réseau d’agents pour déposer ou retirer près de chez vous.',
      heroApk: 'Télécharger l’APK',
      heroIos: 'iOS — lien permanent',
      heroWeb: 'App web',
      labelApk: 'Android — lien APK (copier)',
      copyApk: 'Copier APK',
      labelIos: 'iOS — app web (copier)',
      copyIos: 'Copier iOS',
      heroNote:
        'Version de test 1.0.5+6 • Android : APK sur Storage. iOS : lien permanent (redirige quand TestFlight est actif). Ne pas utiliser afripay.com — domaine tiers.',
      whyTitle: 'Pourquoi AfriPay ?',
      whyUsd: 'Règlement stable entre corridors',
      whyKyc: 'Identité vérifiée avant d’opérer',
      whyQr: 'Paiements avec contrôle anti-fraude',
      whyAgents: 'Cash-in et cash-out par géolocalisation',
      howLabel: 'Simple',
      howTitle: 'Comment ça marche',
      howLead:
        'Trois étapes pour envoyer ou recevoir de l’argent en toute confiance, depuis le téléphone ou chez un agent.',
      how1Title: 'Créez votre compte',
      how1Body:
        'Inscrivez-vous, choisissez votre marché (Angola ou RDC) et complétez la vérification d’identité avec un document officiel.',
      how2Title: 'Déposez ou envoyez',
      how2Body:
        'Alimentez le portefeuille via des partenaires de paiement ou transférez vers un autre utilisateur AfriPay dans l’autre pays.',
      how3Title: 'Retirez près de chez vous',
      how3Body:
        'Trouvez des agents sur la carte, payez avec QR AfriPay ou EMIS, et suivez tout en temps réel dans l’app.',
      featLabel: 'Plateforme',
      featTitle: 'Tout ce dont vous avez besoin',
      featLead:
        'Conçue pour les utilisateurs finaux, les agents bancaires et la conformité réglementaire régionale.',
      feat1Title: 'Corridor Angola ↔ RDC',
      feat1Body:
        'Transferts locaux et transfrontaliers avec conversion via USD pour réduire le risque de change et accélérer le règlement.',
      feat2Title: 'KYC avec Didit',
      feat2Body:
        'Vérification automatique des documents. Le statut du compte se met à jour dans l’app dès que l’analyse est terminée.',
      feat3Title: 'Réseau d’agents',
      feat3Body:
        'Carte et liste d’agents proches avec stock physique, pour cash-in et cash-out là où il n’y a pas de banque à proximité.',
      feat4Title: 'Paiements QR',
      feat4Body:
        'Payez avec QR AfriPay ou EMIS. Chaque paiement passe par un contrôle partenaire et une surveillance anti-fraude.',
      feat5Title: 'PIN du portefeuille',
      feat5Body:
        'Opérations sensibles protégées par un PIN défini par l’utilisateur, avec session sécurisée dans l’app.',
      feat6Title: 'Temps réel',
      feat6Body:
        'Soldes, profil et statut KYC synchronisés via Supabase Realtime — sans actualisation manuelle.',
      mktLabel: 'Marchés',
      mktTitle: 'Deux pays, une seule plateforme',
      mktLead:
        'Intégration avec les opérateurs et partenaires de paiement leaders de chaque marché.',
      aoBody:
        'Compte en Kwanza (AOA) avec règlement et trésorerie alignés sur l’écosystème local.',
      aoLi1: 'Unitel Money et partenaires EMIS',
      aoLi2: 'Dépôts et retraits via agents',
      aoLi3: 'Transferts locaux et vers la RDC',
      cdTitle: 'République démocratique du Congo',
      cdBody:
        'Compte en USD sur le corridor congolais, adapté à l’usage régional du dollar numérique.',
      cdLi1: 'M-Pesa et portefeuilles partenaires',
      cdLi2: 'QR et paiements interoperables',
      cdLi3: 'Recevez et envoyez depuis l’Angola',
      bizLabel: 'Pour les entreprises',
      bizTitle: 'Devenez agent AfriPay',
      bizLead:
        'Monétisez le flux de cash-in et cash-out dans votre zone. L’app montre votre position aux clients proches et gère le stock physique disponible.',
      bizLi1: 'Tableau de bord dédié aux agents bancaires',
      bizLi2: 'Transactions et solde de trésorerie visibles',
      bizLi3: 'Plus de clients grâce à la géolocalisation',
      bizCta: 'Installer l’app et s’inscrire comme agent',
      opsTitle: 'Opérateurs pris en charge (en expansion)',
      opsBody:
        'Unitel Money, M-Pesa, Multicaixa Express, Orange Money et partenaires EMIS — architecture prête pour de nouveaux rails de paiement.',
      secLabel: 'Confiance',
      secTitle: 'Sécurité et conformité',
      secLead:
        'Construit avec des pratiques fintech modernes : identité vérifiée, données isolées et webhooks signés.',
      sec1Title: 'Row Level Security (RLS)',
      sec1Body:
        'Chaque utilisateur n’accède qu’à ses données dans Supabase. Soldes et mouvements ne sont pas visibles entre comptes.',
      sec2Title: 'Vérification Didit',
      sec2Body:
        'Documents analysés par un partenaire certifié ; décision finale via webhook sécurisé vers le profil.',
      sec3Title: 'Contrôle des paiements QR',
      sec3Body:
        'Validation partenaire EMIS et surveillance Didit avant de débiter le portefeuille sur les paiements QR.',
      sec4Title: 'Infrastructure cloud',
      sec4Body:
        'Edge Functions, base de données gérée et secrets d’API stockés hors de l’app mobile.',
      faqLabel: 'Aide',
      faqTitle: 'Questions fréquentes',
      faq1Q: 'L’app est-elle disponible sur le Play Store ?',
      faq1A:
        'À ce stade nous proposons l’APK Android à télécharger (sans boutique). Utilisez « Télécharger l’APK » ou copiez le lien. Le Play Store sera annoncé plus tard.',
      faq2Q: 'Ai-je besoin d’Internet ?',
      faq2A:
        'Oui. AfriPay est un portefeuille numérique en ligne. Pour trouver des agents et synchroniser les soldes, une connexion Internet est nécessaire.',
      faq3Q: 'Combien dure la vérification KYC ?',
      faq3A:
        'Après l’envoi du document, l’analyse peut être automatique (Didit) ou manuelle dans le portail admin. Vous recevez la confirmation dans l’app.',
      faq4Q: 'Puis-je l’utiliser sur iPhone ?',
      faq4A:
        'Oui. Utilisez le lien permanent iOS (la même adresse redirige vers TestFlight quand il est actif). Vous pouvez aussi utiliser l’app web dans Safari.',
      faq5Q: 'Comment contacter le support ?',
      faq5A:
        'Écrivez à suporte@afripay.com. Pour les partenariats : parceiros@afripay.com.',
      ctaTitle: 'Télécharger l’app de test',
      ctaLead:
        'Android : téléchargez l’APK ou copiez le lien. iOS : utilisez le lien permanent (redirige vers TestFlight quand disponible).',
      ctaApk: 'Télécharger l’APK Android',
      ctaDirect: 'Lien direct :',
      copy: 'Copier',
      copied: 'Copié !',
      ctaIos: 'iOS permanent :',
      storePlay: 'Google Play — bientôt',
      storeWeb: 'App web (Safari)',
      footerTag:
        'Technologie financière pour l’intégration régionale. Nous unissons les réseaux et effaçons les frontières.',
      footerProduct: 'Produit',
      footerLegal: 'Légal & contact',
      footerCopy: '© 2026 AfriPay. Tous droits réservés.',
      footerMarkets: 'Angola · République démocratique du Congo',
      countryHint: 'Choisissez le pays',
      countryAo: 'Angola',
      countryCd: 'RD Congo',
      countryLangAo: 'Português',
      countryLangCd: 'Français',
    },
  };

  function countryToLang(country) {
    return country === 'CD' ? 'fr' : 'pt';
  }

  function applyLanguage(lang) {
    const dict = STRINGS[lang] || STRINGS.pt;
    document.documentElement.lang = lang;
    document.title = dict.docTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', dict.metaDesc);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || dict[key] == null) return;
      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && dict[key] != null) el.setAttribute('aria-label', dict[key]);
    });

    window.__afripayI18n = { lang, dict };
  }

  function setCountry(country, { persist = true } = {}) {
    const code = country === 'CD' ? 'CD' : 'AO';
    const lang = countryToLang(code);
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, code);
      } catch (_) {}
    }
    document.body.dataset.country = code;
    document.querySelectorAll('.country-dock [data-country]').forEach((btn) => {
      const active = btn.getAttribute('data-country') === code;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    applyLanguage(lang);
  }

  function init() {
    let saved = 'AO';
    try {
      saved = localStorage.getItem(STORAGE_KEY) || 'AO';
    } catch (_) {}
    setCountry(saved, { persist: false });

    document.querySelectorAll('.country-dock [data-country]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setCountry(btn.getAttribute('data-country'));
      });
    });
  }

  window.AfripayI18n = { setCountry, applyLanguage, STRINGS };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
