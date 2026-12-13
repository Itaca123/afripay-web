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
        'AfriPay em teste fechado entre Angola e a RDC. Novos registos em breve. Só quem já tem conta pode iniciar sessão. https://itaca123.github.io/afripay-web/',
      navHow: 'Como funciona',
      navFeatures: 'Funcionalidades',
      navCorridors: 'Corredores',
      navAgents: 'Agentes',
      navSecurity: 'Segurança',
      navFaq: 'FAQ',
      navAppWeb: 'App web',
      banner: 'Fase de teste fechado. Novos registos em breve.',
      navDownload: 'Descarregar versão de teste',
      menu: 'Menu',
      badge: 'Fintech • Angola & República Democrática do Congo',
      heroTitle: 'Pagamentos transfronteiriços ',
      heroTitleAccent: 'sem barreiras.',
      heroLead:
        'A AfriPay liga Angola e a RDC. A verificação de identidade está em implementação. Depósitos com parceiros e pagamentos EMIS ou Multicaixa: em breve. A rede de agentes continua, com a localização em fase de teste.',
      heroApk: 'Descarregar versão de teste',
      heroIos: 'Abrir no Safari (app web)',
      heroWeb: 'App web',
      labelApk: 'Android — link APK (copiar)',
      copyApk: 'Copiar APK',
      labelIos: 'Safari — app web (copiar)',
      copyIos: 'Copiar link',
      versionPrefix: 'Versão ',
      versionFallback: 'versão de teste',
      heroNoteRest:
        'Só quem já tem conta pode iniciar sessão. Ainda não há aplicação nativa para iPhone. No iPhone, abra a app web no Safari.',
      whyTitle: 'Porquê a AfriPay?',
      whyUsd: 'Liquidação estável entre corredores',
      whyKyc: 'Verificação de identidade em implementação. Em breve.',
      whyQr: 'Pagamentos QR. EMIS e Multicaixa: em breve.',
      whyAgents: 'Localização em fase de teste, com painel próprio.',
      rateLabel: 'Taxa pública',
      rateLoading: 'A ler a taxa pública…',
      rateFallback: 'Taxa indisponível neste momento.',
      howLabel: 'Simples',
      howTitle: 'Como funciona',
      howLead:
        'Três passos para enviar ou receber dinheiro com confiança, do telemóvel ou num ponto de agente.',
      how1Title: 'Registos em breve',
      how1Body:
        'Novos registos estão fechados. Só quem já tem conta pode iniciar sessão.',
      how2Title: 'Carregue ou envie',
      how2Body: 'Depósitos com parceiros de pagamento: em breve.',
      how3Title: 'Levante perto de si',
      how3Body:
        'A rede de agentes continua, com a localização em fase de teste. Pagamentos EMIS e Multicaixa: em breve.',
      featLabel: 'Plataforma',
      featTitle: 'Tudo o que precisa num só lugar',
      featLead:
        'Para o uso entre Angola e a RDC. A verificação de identidade está em implementação.',
      feat1Title: 'Corredor Angola ↔ RDC',
      feat1Body:
        'Transferências locais e transfronteiriças com conversão via USD para reduzir risco cambial e acelerar a liquidação.',
      feat2Title: 'Verificação de identidade',
      feat2Body: 'Verificação de identidade em implementação. Em breve.',
      feat3Title: 'Rede de agentes',
      feat3Body:
        'A rede de agentes continua, em fase de teste. O agente tem painel próprio e o GPS fica ligado enquanto o painel está aberto. Só aparece a quem está a procurar enquanto está online. A localização exacta só aparece depois de o cliente escolher o agente.',
      feat4Title: 'Pagamentos QR',
      feat4Body:
        'Pagamentos QR na app. EMIS, Multicaixa e verificação por parceiros: em breve.',
      feat5Title: 'PIN da carteira',
      feat5Body:
        'Operações sensíveis protegidas por PIN definido pelo utilizador, com sessão segura na app.',
      feat6Title: 'Tempo real',
      feat6Body:
        'O saldo e o perfil ficam na conta de quem iniciou sessão, isolados dos outros utilizadores.',
      mktLabel: 'Mercados',
      mktTitle: 'Dois países, uma só plataforma',
      mktLead: 'Integrações com operadoras de mobile money em preparação.',
      aoBody:
        'Conta em Kwanza (AOA) com liquidação e tesouraria alinhadas ao ecossistema local.',
      aoLi1: 'Integrações com operadoras de mobile money em preparação.',
      aoLi2:
        'Depósitos com parceiros: em breve. A rede de agentes continua, com localização em fase de teste.',
      aoLi3: 'Transferências locais e para a RDC',
      cdTitle: 'República Democrática do Congo',
      cdBody:
        'Conta em USD no corredor congolês, adequada ao uso regional de dólar digital.',
      cdLi1: 'Integrações com operadoras de mobile money em preparação.',
      cdLi2: 'Pagamentos EMIS e Multicaixa: em breve.',
      cdLi3: 'Receba e envie a partir de Angola',
      bizLabel: 'Agentes',
      bizTitle: 'Agentes AfriPay',
      bizLead:
        'A rede de agentes continua, em fase de teste. O agente tem o seu próprio painel. O GPS fica ligado enquanto o painel está aberto. O agente só aparece a clientes que estão a procurar enquanto o agente está online. O cliente vê a localização exacta só depois de escolher o agente. Não há promessa de ganhos nem de comissões.',
      bizLi1: 'Painel próprio do agente.',
      bizLi2: 'GPS ligado só enquanto o painel está aberto.',
      bizLi3: 'A localização exacta só aparece depois de o cliente escolher o agente.',
      bizCta: 'Registos em breve',
      opsTitle: 'Operadoras',
      opsBody: 'Integrações com operadoras de mobile money em preparação.',
      secLabel: 'Confiança',
      secTitle: 'Segurança',
      secLead:
        'Cada utilizador só acede aos seus dados. A carteira tem um PIN. A verificação de identidade está em implementação.',
      sec1Title: 'Row Level Security (RLS)',
      sec1Body:
        'Cada utilizador acede apenas aos seus dados. Saldos e movimentos não são visíveis entre contas.',
      sec2Title: 'PIN da carteira',
      sec2Body: 'Operações sensíveis da carteira pedem o PIN definido pelo utilizador.',
      sec3Title: 'Dados isolados por utilizador',
      sec3Body: 'Os dados de uma conta não são mostrados a outra conta.',
      faqLabel: 'Ajuda',
      faqTitle: 'Perguntas frequentes',
      faq1Q: 'A app está disponível na Play Store?',
      faq1A:
        'Nesta fase há uma versão de teste para Android, fora da loja. Só quem já tem conta pode iniciar sessão. Novos registos em breve.',
      faq2Q: 'Preciso de internet para usar?',
      faq2A:
        'Sim. A AfriPay é uma carteira digital online. Para encontrar agentes e sincronizar saldos é necessária ligação à Internet.',
      faq3Q: 'Quanto tempo demora a verificação KYC?',
      faq3A: 'Verificação de identidade em implementação. Em breve.',
      faq4Q: 'Posso usar no iPhone?',
      faq4A:
        'Ainda não há aplicação nativa para iPhone. Abra a app web no Safari. O TestFlight só será mostrado quando estiver activo.',
      faq5Q: 'Como contacto o suporte?',
      faq5A: 'O email de contacto ainda não foi definido. Marcador provisório: {email}.',
      footerEmailLabel: 'Contacto',
      footerEmailHint: 'Email de contacto ainda por definir.',
      ctaTitle: 'Descarregar a versão de teste',
      ctaLead:
        'Só quem já tem conta pode iniciar sessão. Ainda não há aplicação nativa para iPhone: abra a app web no Safari.',
      ctaOverlay:
        'Se já tens a AfriPay instalada, não a desinstales. Instala o novo APK por cima.',
      ctaApk: 'Descarregar versão de teste',
      ctaDirect: 'Link directo:',
      copy: 'Copiar',
      copied: 'Copiado!',
      ctaIos: 'App web (Safari):',
      storePlay: 'Google Play — em breve',
      storeWeb: 'App web (Safari)',
      footerTag:
        'Tecnologia financeira para integração regional. Unimos redes e eliminamos fronteiras.',
      downloadBack: 'Voltar ao site',
      downloadTitle: 'Versão de teste',
      downloadAccount: 'Só quem já tem conta pode iniciar sessão. Novos registos em breve.',
      downloadNoIos:
        'Ainda não há aplicação nativa para iPhone. No iPhone, abra a app web no Safari. O TestFlight só será mostrado quando estiver activo.',
      footerApk: 'Descarregar versão de teste',
      footerIos: 'Abrir no Safari (app web)',
      footerProduct: 'Produto',
      footerLegal: 'Legal & contacto',
      footerPrivacy: 'Política de privacidade',
      footerTerms: 'Termos de utilização',
      privacyDocTitle: 'Política de privacidade — AfriPay',
      termsDocTitle: 'Termos de utilização — AfriPay',
      legalDraft:
        'Versão provisória do teste fechado. Um advogado tem de rever este texto antes do lançamento público.',
      privacyTitle: 'Política de privacidade',
      privacyHCollect: 'O que recolhemos',
      privacyCollectName: 'Nome, para identificar a conta.',
      privacyCollectPhone: 'Número de telefone, para iniciar sessão e associar a conta.',
      privacyCollectDoc:
        'Documento de identidade, para a verificação de identidade. Essa verificação está em implementação.',
      privacyCollectLoc:
        'Localização do agente, apenas enquanto o painel do agente está aberto, para o mostrar a clientes que estão a procurar. Esta função está em fase de teste.',
      privacyHWhy: 'Porquê',
      privacyWhy:
        'Para reconhecer a conta de quem já está no teste fechado, para a verificação de identidade quando estiver activa, e para a localização do agente em fase de teste.',
      privacyHKeep: 'Durante quanto tempo',
      privacyKeep:
        'Prazo de conservação: em breve. Será definido antes do lançamento público. Até lá, os dados do teste fechado permanecem até um pedido de eliminação.',
      privacyHShare: 'Com quem partilhamos',
      privacyShare:
        'Não partilhamos estes dados com prestadores de verificação nem de pagamento enquanto essas integrações não estiverem activas. Quando a verificação e os pagamentos estiverem activos, os dados necessários serão partilhados com esses prestadores.',
      privacyHDelete: 'Como pedir a eliminação',
      privacyDelete:
        'Para pedir a eliminação dos dados, escreva para {email}. Este valor ainda é um marcador: o email real ainda não foi indicado.',
      termsTitle: 'Termos de utilização',
      termsHUse: 'O que este teste é',
      termsLi1:
        'A AfriPay está em fase de teste fechado. Novos registos em breve. Só quem já tem conta pode iniciar sessão.',
      termsLi2:
        'Ainda não há aplicação nativa para iPhone. No iPhone, a utilização é a app web no Safari. O TestFlight só será indicado quando estiver activo.',
      termsLi3: 'A verificação de identidade está em implementação. Em breve.',
      termsLi4:
        'Integrações com operadoras de mobile money estão em preparação. Depósitos com parceiros e pagamentos EMIS ou Multicaixa: em breve.',
      termsLi5:
        'A rede de agentes continua. A localização do agente está em fase de teste. Não prometemos ganhos nem comissões.',
      termsLi6:
        'Quando o site mostra uma taxa, é a taxa pública da plataforma. Se o serviço não responder, não mostramos um número inventado.',
      termsLi7:
        'O prazo de conservação dos dados e a lei aplicável serão definidos antes do lançamento público. Até lá: em breve.',
      termsHContact: 'Contacto',
      termsContact:
        'Para perguntas ou para pedir a eliminação dos dados, use {email}. Este valor ainda é um marcador, porque o email real ainda não foi indicado.',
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
        'AfriPay en test fermé entre l’Angola et la RDC. Nouvelles inscriptions bientôt. Seules les personnes qui ont déjà un compte peuvent se connecter. https://itaca123.github.io/afripay-web/',
      navHow: 'Comment ça marche',
      navFeatures: 'Fonctionnalités',
      navCorridors: 'Corridors',
      navAgents: 'Agents',
      navSecurity: 'Sécurité',
      navFaq: 'FAQ',
      navAppWeb: 'App web',
      banner: 'Phase de test fermé. Nouvelles inscriptions bientôt.',
      navDownload: 'Télécharger la version de test',
      menu: 'Menu',
      badge: 'Fintech • Angola & République démocratique du Congo',
      heroTitle: 'Paiements transfrontaliers ',
      heroTitleAccent: 'sans barrières.',
      heroLead:
        'AfriPay relie l’Angola et la RDC. La vérification d’identité est en cours de mise en place. Dépôts partenaires et paiements EMIS ou Multicaixa : bientôt. Le réseau d’agents continue, avec la localisation en phase de test.',
      heroApk: 'Télécharger la version de test',
      heroIos: 'Ouvrir dans Safari (app web)',
      heroWeb: 'App web',
      labelApk: 'Android — lien APK (copier)',
      copyApk: 'Copier APK',
      labelIos: 'Safari — app web (copier)',
      copyIos: 'Copier le lien',
      versionPrefix: 'Version ',
      versionFallback: 'version de test',
      heroNoteRest:
        'Seules les personnes qui ont déjà un compte peuvent se connecter. Il n’y a pas encore d’application native pour iPhone. Sur iPhone, ouvrez l’app web dans Safari.',
      whyTitle: 'Pourquoi AfriPay ?',
      whyUsd: 'Règlement stable entre corridors',
      whyKyc: 'Vérification d’identité en cours de mise en place. Bientôt.',
      whyQr: 'Paiements QR. EMIS et Multicaixa : bientôt.',
      whyAgents: 'Localisation en phase de test, avec un panneau propre.',
      rateLabel: 'Taux public',
      rateLoading: 'Lecture du taux public…',
      rateFallback: 'Taux indisponible pour le moment.',
      howLabel: 'Simple',
      howTitle: 'Comment ça marche',
      howLead:
        'Trois étapes pour envoyer ou recevoir de l’argent en toute confiance, depuis le téléphone ou chez un agent.',
      how1Title: 'Inscriptions bientôt',
      how1Body:
        'Les nouvelles inscriptions sont fermées. Seules les personnes qui ont déjà un compte peuvent se connecter.',
      how2Title: 'Déposez ou envoyez',
      how2Body: 'Dépôts via des partenaires de paiement : bientôt.',
      how3Title: 'Retirez près de chez vous',
      how3Body:
        'Le réseau d’agents continue, avec la localisation en phase de test. Paiements EMIS et Multicaixa : bientôt.',
      featLabel: 'Plateforme',
      featTitle: 'Tout ce dont vous avez besoin',
      featLead:
        'Pour l’usage entre l’Angola et la RDC. La vérification d’identité est en cours de mise en place.',
      feat1Title: 'Corridor Angola ↔ RDC',
      feat1Body:
        'Transferts locaux et transfrontaliers avec conversion via USD pour réduire le risque de change et accélérer le règlement.',
      feat2Title: 'Vérification d’identité',
      feat2Body: 'Vérification d’identité en cours de mise en place. Bientôt.',
      feat3Title: 'Réseau d’agents',
      feat3Body:
        'Le réseau d’agents continue, en phase de test. L’agent a son propre panneau et le GPS reste actif pendant que le panneau est ouvert. Il n’apparaît qu’à ceux qui cherchent pendant qu’il est en ligne. La position exacte n’apparaît qu’après le choix de l’agent par le client.',
      feat4Title: 'Paiements QR',
      feat4Body:
        'Paiements QR dans l’app. EMIS, Multicaixa et vérification par des partenaires : bientôt.',
      feat5Title: 'PIN du portefeuille',
      feat5Body:
        'Opérations sensibles protégées par un PIN défini par l’utilisateur, avec session sécurisée dans l’app.',
      feat6Title: 'Temps réel',
      feat6Body:
        'Le solde et le profil restent sur le compte de la personne connectée, isolés des autres utilisateurs.',
      mktLabel: 'Marchés',
      mktTitle: 'Deux pays, une seule plateforme',
      mktLead: 'Intégrations avec les opérateurs de mobile money en préparation.',
      aoBody:
        'Compte en Kwanza (AOA) avec règlement et trésorerie alignés sur l’écosystème local.',
      aoLi1: 'Intégrations avec les opérateurs de mobile money en préparation.',
      aoLi2:
        'Dépôts partenaires : bientôt. Le réseau d’agents continue, avec la localisation en phase de test.',
      aoLi3: 'Transferts locaux et vers la RDC',
      cdTitle: 'République démocratique du Congo',
      cdBody:
        'Compte en USD sur le corridor congolais, adapté à l’usage régional du dollar numérique.',
      cdLi1: 'Intégrations avec les opérateurs de mobile money en préparation.',
      cdLi2: 'Paiements EMIS et Multicaixa : bientôt.',
      cdLi3: 'Recevez et envoyez depuis l’Angola',
      bizLabel: 'Agents',
      bizTitle: 'Agents AfriPay',
      bizLead:
        'Le réseau d’agents continue, en phase de test. L’agent a son propre panneau. Le GPS reste actif pendant que le panneau est ouvert. L’agent n’apparaît qu’aux clients qui cherchent pendant qu’il est en ligne. Le client ne voit la position exacte qu’après avoir choisi l’agent. Aucune promesse de gains ni de commissions.',
      bizLi1: 'Panneau propre à l’agent.',
      bizLi2: 'GPS actif seulement pendant que le panneau est ouvert.',
      bizLi3: 'La position exacte n’apparaît qu’après le choix de l’agent par le client.',
      bizCta: 'Inscriptions bientôt',
      opsTitle: 'Opérateurs',
      opsBody: 'Intégrations avec les opérateurs de mobile money en préparation.',
      secLabel: 'Confiance',
      secTitle: 'Sécurité',
      secLead:
        'Chaque utilisateur n’accède qu’à ses données. Le portefeuille a un PIN. La vérification d’identité est en cours de mise en place.',
      sec1Title: 'Row Level Security (RLS)',
      sec1Body:
        'Chaque utilisateur n’accède qu’à ses données. Soldes et mouvements ne sont pas visibles entre comptes.',
      sec2Title: 'PIN du portefeuille',
      sec2Body: 'Les opérations sensibles du portefeuille demandent le PIN choisi par l’utilisateur.',
      sec3Title: 'Données isolées par utilisateur',
      sec3Body: 'Les données d’un compte ne sont pas montrées à un autre compte.',
      faqLabel: 'Aide',
      faqTitle: 'Questions fréquentes',
      faq1Q: 'L’app est-elle disponible sur le Play Store ?',
      faq1A:
        'À ce stade il y a une version de test Android, hors boutique. Seules les personnes qui ont déjà un compte peuvent se connecter. Nouvelles inscriptions bientôt.',
      faq2Q: 'Ai-je besoin d’Internet ?',
      faq2A:
        'Oui. AfriPay est un portefeuille numérique en ligne. Pour trouver des agents et synchroniser les soldes, une connexion Internet est nécessaire.',
      faq3Q: 'Combien dure la vérification KYC ?',
      faq3A: 'Vérification d’identité en cours de mise en place. Bientôt.',
      faq4Q: 'Puis-je l’utiliser sur iPhone ?',
      faq4A:
        'Il n’y a pas encore d’application native pour iPhone. Ouvrez l’app web dans Safari. TestFlight ne sera affiché que lorsqu’il sera actif.',
      faq5Q: 'Comment contacter le support ?',
      faq5A: 'L’adresse de contact n’est pas encore définie. Marqueur provisoire : {email}.',
      footerEmailLabel: 'Contact',
      footerEmailHint: 'Adresse de contact encore à définir.',
      ctaTitle: 'Télécharger la version de test',
      ctaLead:
        'Seules les personnes qui ont déjà un compte peuvent se connecter. Il n’y a pas encore d’application native pour iPhone : ouvrez l’app web dans Safari.',
      ctaOverlay:
        'Si AfriPay est déjà installée, ne la désinstalle pas. Installe le nouvel APK par-dessus.',
      ctaApk: 'Télécharger la version de test',
      ctaDirect: 'Lien direct :',
      copy: 'Copier',
      copied: 'Copié !',
      ctaIos: 'App web (Safari) :',
      storePlay: 'Google Play — bientôt',
      storeWeb: 'App web (Safari)',
      footerTag:
        'Technologie financière pour l’intégration régionale. Nous unissons les réseaux et effaçons les frontières.',
      downloadBack: 'Retour au site',
      downloadTitle: 'Version de test',
      downloadAccount:
        'Seules les personnes qui ont déjà un compte peuvent se connecter. Nouvelles inscriptions bientôt.',
      downloadNoIos:
        'Il n’y a pas encore d’application native pour iPhone. Sur iPhone, ouvrez l’app web dans Safari. TestFlight ne sera affiché que lorsqu’il sera actif.',
      footerApk: 'Télécharger la version de test',
      footerIos: 'Ouvrir dans Safari (app web)',
      footerProduct: 'Produit',
      footerLegal: 'Légal & contact',
      footerPrivacy: 'Politique de confidentialité',
      footerTerms: 'Conditions d’utilisation',
      privacyDocTitle: 'Politique de confidentialité — AfriPay',
      termsDocTitle: 'Conditions d’utilisation — AfriPay',
      legalDraft:
        'Version provisoire du test fermé. Un avocat doit relire ce texte avant le lancement public.',
      privacyTitle: 'Politique de confidentialité',
      privacyHCollect: 'Ce que nous recueillons',
      privacyCollectName: 'Le nom, pour identifier le compte.',
      privacyCollectPhone: 'Le numéro de téléphone, pour se connecter et associer le compte.',
      privacyCollectDoc:
        'Le document d’identité, pour la vérification d’identité. Cette vérification est en cours de mise en place.',
      privacyCollectLoc:
        'La localisation de l’agent, seulement pendant que le panneau de l’agent est ouvert, pour le montrer aux clients qui cherchent. Cette fonction est en phase de test.',
      privacyHWhy: 'Pourquoi',
      privacyWhy:
        'Pour reconnaître le compte des personnes déjà dans le test fermé, pour la vérification d’identité quand elle sera active, et pour la localisation de l’agent en phase de test.',
      privacyHKeep: 'Combien de temps',
      privacyKeep:
        'Durée de conservation : bientôt. Elle sera fixée avant le lancement public. D’ici là, les données du test fermé restent jusqu’à une demande d’effacement.',
      privacyHShare: 'Avec qui nous partageons',
      privacyShare:
        'Nous ne partageons pas ces données avec des prestataires de vérification ou de paiement tant que ces intégrations ne sont pas actives. Quand la vérification et les paiements seront actifs, les données nécessaires seront partagées avec ces prestataires.',
      privacyHDelete: 'Comment demander l’effacement',
      privacyDelete:
        'Pour demander l’effacement des données, écrivez à {email}. Cette valeur est encore un marqueur : l’adresse réelle n’a pas encore été indiquée.',
      termsTitle: 'Conditions d’utilisation',
      termsHUse: 'Ce qu’est ce test',
      termsLi1:
        'AfriPay est en phase de test fermé. Nouvelles inscriptions bientôt. Seules les personnes qui ont déjà un compte peuvent se connecter.',
      termsLi2:
        'Il n’y a pas encore d’application native pour iPhone. Sur iPhone, l’usage est l’app web dans Safari. TestFlight ne sera indiqué que lorsqu’il sera actif.',
      termsLi3: 'La vérification d’identité est en cours de mise en place. Bientôt.',
      termsLi4:
        'Les intégrations avec les opérateurs de mobile money sont en préparation. Dépôts partenaires et paiements EMIS ou Multicaixa : bientôt.',
      termsLi5:
        'Le réseau d’agents continue. La localisation de l’agent est en phase de test. Nous ne promettons ni gains ni commissions.',
      termsLi6:
        'Quand le site affiche un taux, c’est le taux public de la plateforme. Si le service ne répond pas, nous n’affichons pas un nombre inventé.',
      termsLi7:
        'La durée de conservation des données et la loi applicable seront fixées avant le lancement public. D’ici là : bientôt.',
      termsHContact: 'Contact',
      termsContact:
        'Pour une question ou pour demander l’effacement des données, utilisez {email}. Cette valeur est encore un marqueur, parce que l’adresse réelle n’a pas encore été indiquée.',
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

  function siteConfig() {
    const site = window.AFRIPAY_SITE || {};
    return {
      email: site.contactEmail || 'EMAIL_DE_CONTACTO',
      siteUrl: site.siteUrl || 'https://itaca123.github.io/afripay-web/',
    };
  }

  function fillTokens(value) {
    const cfg = siteConfig();
    return String(value).replaceAll('{email}', cfg.email).replaceAll('{siteUrl}', cfg.siteUrl);
  }

  function applyLanguage(lang) {
    const dict = STRINGS[lang] || STRINGS.pt;
    const cfg = siteConfig();
    document.documentElement.lang = lang;
    const titled = document.querySelector('[data-i18n-title]');
    if (titled) {
      const titleKey = titled.getAttribute('data-i18n-title');
      document.title = titleKey && dict[titleKey] ? fillTokens(dict[titleKey]) : dict.docTitle;
    } else {
      document.title = dict.docTitle;
    }
    const isHome = !document.querySelector('[data-i18n-title]');
    if (isHome) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta && dict.metaDesc) meta.setAttribute('content', fillTokens(dict.metaDesc));
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute('href', cfg.siteUrl);
      const ogUrl = document.querySelector('meta[property="og:url"]');
      if (ogUrl) ogUrl.setAttribute('content', cfg.siteUrl);
      const ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc && dict.metaDesc) ogDesc.setAttribute('content', fillTokens(dict.metaDesc));
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || dict[key] == null) return;
      const value = fillTokens(dict[key]);
      if (el.hasAttribute('data-i18n-html')) {
        el.innerHTML = value;
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll('[data-contact-email]').forEach((el) => {
      el.textContent = cfg.email;
      if (el.tagName === 'A') {
        if (cfg.email.includes('@')) el.setAttribute('href', 'mailto:' + cfg.email);
        else el.removeAttribute('href');
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (key && dict[key] != null) el.setAttribute('aria-label', dict[key]);
    });

    window.__afripayI18n = { lang, dict };
    document.dispatchEvent(new CustomEvent('afripay:language'));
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
