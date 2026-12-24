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
        'AfriPay — pagamentos transfronteiriços entre Angola e a RDC. Mobile money, liquidação em USD, rede de agentes e pagamentos QR. Registo de contas novas em breve.',
      navHow: 'Como funciona',
      navFeatures: 'Funcionalidades',
      navCorridors: 'Corredores',
      navAgents: 'Agentes',
      navSecurity: 'Segurança',
      navFaq: 'FAQ',
      navAppWeb: 'App web',
      navDownload: 'Baixar APK',
      menu: 'Menu',
      badge: 'Fintech • Angola & República Democrática do Congo',
      heroTitle: 'Pagamentos transfronteiriços ',
      heroTitleAccent: 'sem barreiras.',
      heroLead:
        'A AfriPay liga carteiras móveis e contas digitais entre Angola e a RDC. Liquidação estável em USD, verificação de identidade integrada e uma rede de agentes para depositar ou levantar dinheiro perto de si.',
      heroApk: 'Baixar APK',
      heroIos: 'iOS · versão Web',
      heroWeb: 'App web',
      labelApk: 'Android — link APK (copiar)',
      copyApk: 'Copiar APK',
      labelIos: 'iOS · versão Web (copiar)',
      copyIos: 'Copiar link Web',
      versionLabel: 'Versão',
      heroNote:
        'A app web abre neste site. O APK é o ficheiro já publicado no Storage. No iPhone, use a app web no Safari. Não usar afripay.com — domínio de terceiros.',
      whyTitle: 'Porquê a AfriPay?',
      whyUsd: 'Liquidação estável entre corredores',
      whyKyc: 'Identidade verificada antes de operar',
      whyQr: 'Pagamentos com screening anti-fraude',
      whyAgents: 'Cash-in e cash-out por geolocalização',
      howLabel: 'Simples',
      howTitle: 'Como funciona',
      howLead:
        'Três passos para enviar ou receber dinheiro com confiança, do telemóvel ou num ponto de agente.',
      how1Title: 'Registo em breve',
      how1Body:
        'Contas novas ainda não se criam na app. Quem já tem conta inicia sessão. A verificação de identidade volta em breve.',
      how2Title: 'Carregue ou envie',
      how2Body:
        'O depósito por mobile money fica pendente e não credita o saldo. O depósito Multicaixa está fechado. Transferências entre contas existentes continuam.',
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
      feat2Title: 'Verificação em pausa',
      feat2Body:
        'A verificação de identidade está temporariamente indisponível. A app não envia o documento para análise automática.',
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
      bizCta: 'Registo em breve',
      opsTitle: 'Operadoras suportadas (em expansão)',
      opsBody:
        'Unitel Money, M-Pesa e Orange Money no que a app já mostra. Depósito Multicaixa em breve.',
      secLabel: 'Confiança',
      secTitle: 'Segurança e conformidade',
      secLead:
        'Construído com práticas de fintech moderna: identidade verificada, dados isolados e webhooks assinados.',
      sec1Title: 'Row Level Security (RLS)',
      sec1Body:
        'Cada utilizador acede apenas aos seus dados no Supabase. Saldos e movimentos não são visíveis entre contas.',
      sec2Title: 'Verificação em pausa',
      sec2Body:
        'O envio de documentos para análise automática não está activo. A app avisa que a verificação volta em breve.',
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
        'A verificação está temporariamente indisponível. Volta em breve. Nesta fase a app não envia o documento para análise automática.',
      faq4Q: 'Posso usar no iPhone?',
      faq4A:
        'Sim. Abra «iOS · versão Web»: é a app neste site, no Safari. Não há app nativa nem TestFlight nesta fase.',
      faq5Q: 'Como contacto o suporte?',
      faq5A:
        'Envie email para suporte@afripay.com. Para parcerias comerciais: parceiros@afripay.com.',
      ctaTitle: 'Descarregar a app de teste',
      ctaLead:
        'Android: baixe o APK já publicado no Storage. iPhone: use a app web neste site, no Safari.',
      ctaApk: 'Baixar APK',
      ctaDirect: 'Link directo:',
      copy: 'Copiar',
      copied: 'Copiado!',
      ctaIos: 'iOS · versão Web:',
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
        'AfriPay — paiements transfrontaliers entre l’Angola et la RDC. Mobile money, règlement en USD, réseau d’agents et paiements QR. Inscription de nouveaux comptes bientôt.',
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
      heroIos: 'iOS · version Web',
      heroWeb: 'App web',
      labelApk: 'Android — lien APK (copier)',
      copyApk: 'Copier APK',
      labelIos: 'iOS · version Web (copier)',
      copyIos: 'Copier le lien Web',
      versionLabel: 'Version',
      heroNote:
        'L’app web s’ouvre sur ce site. L’APK est le fichier déjà publié sur Storage. Sur iPhone, utilisez l’app web dans Safari. Ne pas utiliser afripay.com — domaine tiers.',
      whyTitle: 'Pourquoi AfriPay ?',
      whyUsd: 'Règlement stable entre corridors',
      whyKyc: 'Identité vérifiée avant d’opérer',
      whyQr: 'Paiements avec contrôle anti-fraude',
      whyAgents: 'Cash-in et cash-out par géolocalisation',
      howLabel: 'Simple',
      howTitle: 'Comment ça marche',
      howLead:
        'Trois étapes pour envoyer ou recevoir de l’argent en toute confiance, depuis le téléphone ou chez un agent.',
      how1Title: 'Inscription bientôt',
      how1Body:
        'Les nouveaux comptes ne se créent pas encore dans l’app. Qui a déjà un compte se connecte. La vérification d’identité revient bientôt.',
      how2Title: 'Déposez ou envoyez',
      how2Body:
        'Le dépôt mobile money reste en attente et ne crédite pas le solde. Le dépôt Multicaixa est fermé. Les transferts entre comptes existants continuent.',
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
      feat2Title: 'Vérification en pause',
      feat2Body:
        'La vérification d’identité est temporairement indisponible. L’app n’envoie pas le document pour une analyse automatique.',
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
      bizCta: 'Inscription bientôt',
      opsTitle: 'Opérateurs pris en charge (en expansion)',
      opsBody:
        'Unitel Money, M-Pesa et Orange Money, comme l’app les montre déjà. Dépôt Multicaixa bientôt.',
      secLabel: 'Confiance',
      secTitle: 'Sécurité et conformité',
      secLead:
        'Construit avec des pratiques fintech modernes : identité vérifiée, données isolées et webhooks signés.',
      sec1Title: 'Row Level Security (RLS)',
      sec1Body:
        'Chaque utilisateur n’accède qu’à ses données dans Supabase. Soldes et mouvements ne sont pas visibles entre comptes.',
      sec2Title: 'Vérification en pause',
      sec2Body:
        'L’envoi de documents pour une analyse automatique n’est pas actif. L’app indique que la vérification revient bientôt.',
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
        'La vérification est temporairement indisponible. Elle revient bientôt. À cette étape, l’app n’envoie pas le document pour une analyse automatique.',
      faq4Q: 'Puis-je l’utiliser sur iPhone ?',
      faq4A:
        'Oui. Ouvrez « iOS · version Web » : c’est l’app sur ce site, dans Safari. Il n’y a pas d’app native ni de TestFlight à cette étape.',
      faq5Q: 'Comment contacter le support ?',
      faq5A:
        'Écrivez à suporte@afripay.com. Pour les partenariats : parceiros@afripay.com.',
      ctaTitle: 'Télécharger l’app de test',
      ctaLead:
        'Android : téléchargez l’APK déjà publié sur Storage. iPhone : utilisez l’app web sur ce site, dans Safari.',
      ctaApk: 'Télécharger l’APK',
      ctaDirect: 'Lien direct :',
      copy: 'Copier',
      copied: 'Copié !',
      ctaIos: 'iOS · version Web :',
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
