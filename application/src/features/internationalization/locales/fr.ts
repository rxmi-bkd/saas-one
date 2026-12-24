import type { en } from "./en";

// Shared by the screens that ask for the User's password: change password and delete account.
const passwordErrors = {
  tooManyRequests: "Trop de tentatives. Réessaie dans un moment.",
  network: "Impossible de joindre le serveur. Vérifie ta connexion.",
  other: "Une erreur s'est produite. Réessaie.",
};

export const fr: typeof en = {
  common: {
    back: "Retour",
  },
  auth: {
    signIn: {
      title: "Bon retour",
      email: {
        label: "E-mail",
        invalid: "Saisis une adresse e-mail valide.",
      },
      password: {
        label: "Mot de passe",
        required: "Saisis ton mot de passe.",
      },
      forgotPassword: "Mot de passe oublié ?",
      submit: "Se connecter",
      errors: {
        invalidCredentials: "E-mail ou mot de passe incorrect.",
        network: "Impossible de joindre le serveur. Vérifie ta connexion.",
        other: "Une erreur s'est produite. Réessaie.",
      },
    },
    forgotPassword: {
      title: "Mot de passe oublié ?",
      email: {
        label: "E-mail",
        invalid: "Saisis une adresse e-mail valide.",
      },
      submit: "Envoyer le lien",
      errors: {
        network: "Impossible de joindre le serveur. Vérifie ta connexion.",
        tooManyRequests: "Trop de tentatives. Réessaie dans un moment.",
        other: "Une erreur s'est produite. Réessaie.",
      },
      sent: {
        title: "Vérifie ta boîte mail",
        backToSignIn: "Retour à la connexion",
      },
    },
  },
  onboarding: {
    continue: "Continuer",
    welcome: {
      welcome: "Bienvenue",
      getStarted: "Commencer",
      alreadyHaveAccount: "Tu as déjà un compte ?",
      signIn: "Se connecter",
    },
    interests: {
      title: "Qu'est-ce qui t'intéresse dans l'histoire de l'Islam ?",
      topics: {
        "prophet-life": "La vie du Prophète",
        companions: "Les Compagnons",
        caliphates: "Les Califats",
        "golden-age": "L'âge d'or des sciences",
        "al-andalus": "Al-Andalus",
        "ottoman-empire": "L'Empire ottoman",
      },
    },
    gender: {
      title: "Es-tu un homme ou une femme ?",
      options: {
        man: "Un homme",
        woman: "Une femme",
      },
    },
    ageRange: {
      title: "Quelle est ta tranche d'âge ?",
      options: {
        "15-24": "15–24",
        "25-34": "25–34",
        "35-44": "35–44",
        "45-plus": "45+",
      },
    },
    knowledgeLevel: {
      title: "Comment évalues-tu tes connaissances sur l'histoire de l'islam ?",
      options: {
        beginner: { name: "Débutant", description: "Je débute" },
        intermediate: { name: "Intermédiaire", description: "Je connais les grands événements" },
        advanced: { name: "Avancé", description: "Je la connais bien" },
      },
    },
    dailyGoal: {
      title: "Quel est ton objectif quotidien ?",
      minutesADay: "{{minutes}} minutes par jour",
      names: { 5: "Tranquille", 10: "Régulier", 15: "Sérieux", 20: "Intense" },
    },
    reminder: {
      title: "À quelle heure veux-tu ton rappel quotidien ?",
      options: {
        morning: { name: "Le matin", time: "08:00" },
        lunchtime: { name: "À midi", time: "12:30" },
        evening: { name: "Le soir", time: "20:00" },
      },
      skip: "Ne pas me rappeler",
    },
    goalMotivation: {
      title: "{{minutes}} minutes par jour, ça s'accumule",
      periods: { week: "En une semaine", month: "En un mois", year: "En un an" },
      minutes: "{{minutes}} min",
      hours: "{{hours}} h",
      hoursAndMinutes: "{{hours}} h {{minutes}} min",
    },
    onboardingSignUp: {
      title: "Crée ton compte",
      submit: "Créer le compte",
      // The tags mark the links: keep them around the name of each document.
      legalNotice:
        "En créant un compte, tu acceptes les <terms>Conditions d'utilisation</terms>. Consulte notre <privacy>Politique de confidentialité</privacy> pour savoir comment nous utilisons tes données.",
      firstName: { label: "Prénom", required: "Saisis ton prénom" },
      email: { label: "E-mail", invalid: "Saisis un e-mail valide" },
      password: {
        label: "Mot de passe",
        tooShort: "Utilise au moins 8 caractères",
      },
    },
    commitment: {
      title: "Engage-toi",
      pledge: "Moi, {{firstName}}, je m'engage à consacrer {{minutes}} minutes par jour à mon apprentissage.",
      submit: "Je m'engage",
      errors: {
        emailAlreadyUsed: "Cet e-mail a déjà un compte.\nReviens en arrière pour le modifier.",
        network: "Impossible de joindre le serveur. Vérifie ta connexion et réessaie.",
        other: "Une erreur est survenue. Réessaie.",
      },
    },
  },
  tabs: {
    home: "Accueil",
    profile: "Profil",
  },
  // Shared by Home and an Episode.
  lives: {
    // Read by screen readers only.
    held: "Vies : {{held}} sur {{max}}",
    // Above the time left.
    next: "Prochaine vie dans",
    // The spaces do not break, so that the time stays on one line.
    timeLeft: {
      minutes: "{{minutes}}\u00a0min",
      hours: "{{hours}}\u00a0h",
      hoursAndMinutes: "{{hours}}\u00a0h\u00a0{{minutes}}\u00a0min",
    },
  },
  // Shared by the pages that need the Prophet Stories: Home and an Episode.
  prophetStories: {
    loading: "Chargement des histoires des prophètes…",
    retry: "Réessayer",
    errors: {
      network: "Impossible de charger les histoires des prophètes. Vérifie ta connexion.",
      other: "Impossible de charger les histoires des prophètes. Réessaie.",
    },
  },
  // Shared by Home and Episode complete.
  streak: {
    label: "Série",
    days: { none: "0 jour", one: "1 jour", many: "{{count}} jours" },
    // Read by screen readers only.
    description: "Série : {{days}}",
  },
  home: {
    empty: "Aucune histoire des prophètes pour le moment. Reviens bientôt.",
    // Read by screen readers only.
    episode: {
      done: "Épisode {{number}} : {{title}}. Terminé.",
      current: "Épisode {{number}} : {{title}}. À suivre.",
      locked: "Épisode {{number}} : {{title}}. Verrouillé.",
    },
    episodeCard: {
      close: "Fermer",
      start: "Commencer",
      review: "Revoir",
      locked: {
        explanation: "Termine les épisodes précédents pour débloquer celui-ci.",
        action: "Verrouillé",
      },
      outOfLives: {
        // The tags mark the time: keep them around it.
        explanation: "Tu n'as plus de vies. Prochaine vie dans <time>{{timeLeft}}</time>.",
        action: "Plus de vies",
      },
    },
  },
  episode: {
    quit: "Quitter l'épisode",
    quitCard: {
      title: "Quitter cet épisode ?",
      explanation: "Ta progression dans cet épisode sera perdue, et tu devras le recommencer depuis le début.",
      continue: "Continuer l'épisode",
      quit: "Quitter",
    },
    // Read by screen readers only.
    progress: {
      label: "Progression",
      value: "Étape {{number}} sur {{total}}",
    },
    // Read by screen readers only.
    option: {
      right: "{{option}} Bonne réponse.",
      wrong: "{{option}} Ta réponse, incorrecte.",
    },
    // Read by screen readers only, after the text of an event.
    event: {
      none: "Pas encore de numéro.",
      picked: "Numéro {{place}}.",
      right: "Numéro {{place}}, bonne place.",
      wrong: "Numéro {{place}}, mauvaise place. Bonne place : {{rightPlace}}.",
      removed: "Numéro retiré.",
    },
    lesson: "Leçon",
    continue: "Continuer",
    finish: "Terminer",
    result: {
      right: "Bien joué !",
      wrong: "Pas tout à fait",
    },
    complete: {
      title: "Épisode terminé !",
      livesLeft: "Vies restantes",
      rightAnswers: "Bonnes réponses",
      // Read by screen readers only.
      rightAnswersCount: "Bonnes réponses : {{right}} sur {{total}}",
    },
    outOfLives: {
      title: "Plus de vies",
      explanation: "C'était ta dernière vie. Ta progression dans cet épisode est perdue.",
      backToHome: "Retour à l'accueil",
    },
  },
  profile: {
    title: "Profil",
    details: {
      loading: "Chargement de tes informations…",
      retry: "Réessayer",
      errors: {
        network: "Impossible de charger tes informations. Vérifie ta connexion.",
        other: "Impossible de charger tes informations. Réessaie.",
      },
    },
    language: {
      title: "Langue",
      appLanguage: "Langue de l'app",
    },
    security: {
      title: "Sécurité",
      changePassword: "Changer le mot de passe",
    },
    legal: {
      title: "Mentions légales",
      terms: "Conditions d'utilisation",
      privacy: "Politique de confidentialité",
    },
    signOut: "Se déconnecter",
    deleteAccount: "Supprimer le compte",
  },
  language: {
    title: "Langue",
  },
  changePassword: {
    title: "Changer le mot de passe",
    currentPassword: {
      label: "Mot de passe actuel",
      required: "Saisis ton mot de passe actuel.",
    },
    newPassword: {
      label: "Nouveau mot de passe",
      placeholder: "Au moins 8 caractères",
      blank: "N'utilise pas que des espaces.",
      tooShort: "Utilise au moins 8 caractères.",
      tooLong: "Utilise au maximum 64 caractères.",
      tooManyBytes: "Trop long : les accents et les emojis prennent plus de place. Mets-en moins ou raccourcis-le.",
    },
    confirmation: {
      label: "Confirme le nouveau mot de passe",
      mismatch: "Les deux mots de passe sont différents.",
    },
    submit: "Mettre à jour",
    errors: {
      wrongPassword: "Ton mot de passe actuel est incorrect.",
      ...passwordErrors,
    },
    updated: {
      title: "Mot de passe mis à jour",
      backToProfile: "Retour au profil",
    },
  },
  deleteAccount: {
    title: "Supprimer le compte ?",
    password: {
      label: "Confirme avec ton mot de passe",
      required: "Saisis ton mot de passe.",
    },
    submit: "Supprimer mon compte",
    cancel: "Annuler",
    errors: {
      wrongPassword: "Mot de passe incorrect. Ton compte n'a pas été supprimé.",
      ...passwordErrors,
    },
  },
};
