// Shared by the screens that ask for the User's password: change password and delete account.
const passwordErrors = {
  tooManyRequests: "Too many attempts. Try again in a little while.",
  network: "Can't reach the server. Check your connection.",
  other: "Something went wrong. Try again.",
};

export const en = {
  common: {
    back: "Back",
  },
  auth: {
    signIn: {
      title: "Welcome back",
      email: {
        label: "Email",
        invalid: "Enter a valid email address.",
      },
      password: {
        label: "Password",
        required: "Enter your password.",
      },
      forgotPassword: "Forgot password?",
      submit: "Sign in",
      errors: {
        invalidCredentials: "Incorrect email or password.",
        network: "Can't reach the server. Check your connection.",
        other: "Something went wrong. Try again.",
      },
    },
    forgotPassword: {
      title: "Forgot password?",
      email: {
        label: "Email",
        invalid: "Enter a valid email address.",
      },
      submit: "Send reset link",
      errors: {
        network: "Can't reach the server. Check your connection.",
        tooManyRequests: "Too many attempts. Try again in a little while.",
        other: "Something went wrong. Try again.",
      },
      sent: {
        title: "Check your email",
        backToSignIn: "Back to sign in",
      },
    },
  },
  onboarding: {
    continue: "Continue",
    welcome: {
      welcome: "Welcome",
      getStarted: "Get started",
      alreadyHaveAccount: "Already have an account ?",
      signIn: "Sign in",
    },
    interests: {
      title: "What interests you in the history of Islam?",
      topics: {
        "prophet-life": "The life of the Prophet",
        companions: "The Companions",
        caliphates: "The Caliphates",
        "golden-age": "The Golden Age of science",
        "al-andalus": "Al-Andalus",
        "ottoman-empire": "The Ottoman Empire",
      },
    },
    gender: {
      title: "Are you a man or a woman?",
      options: {
        man: "A man",
        woman: "A woman",
      },
    },
    ageRange: {
      title: "What's your age range?",
      options: {
        "15-24": "15–24",
        "25-34": "25–34",
        "35-44": "35–44",
        "45-plus": "45+",
      },
    },
    knowledgeLevel: {
      title: "How would you rate your knowledge of the history of Islam?",
      options: {
        beginner: { name: "Beginner", description: "I'm just getting started" },
        intermediate: { name: "Intermediate", description: "I know the main events" },
        advanced: { name: "Advanced", description: "I know it well" },
      },
    },
    dailyGoal: {
      title: "What is your daily goal?",
      minutesADay: "{{minutes}} minutes a day",
      names: { 5: "Casual", 10: "Regular", 15: "Serious", 20: "Intense" },
    },
    reminder: {
      title: "What time would you like your daily reminder?",
      options: {
        morning: { name: "In the morning", time: "8:00 AM" },
        lunchtime: { name: "At lunchtime", time: "12:30 PM" },
        evening: { name: "In the evening", time: "8:00 PM" },
      },
      skip: "Don't remind me",
    },
    goalMotivation: {
      title: "{{minutes}} minutes a day adds up",
      periods: { week: "In a week", month: "In a month", year: "In a year" },
      minutes: "{{minutes}} min",
      hours: "{{hours}} h",
      hoursAndMinutes: "{{hours}} h {{minutes}} min",
    },
    onboardingSignUp: {
      title: "Create your account",
      submit: "Create account",
      // The tags mark the links: keep them around the name of each document.
      legalNotice:
        "By creating an account, you agree to the <terms>Terms of Service</terms>. Read our <privacy>Privacy Policy</privacy> to see how we use your data.",
      firstName: { label: "First name", required: "Enter your first name" },
      email: { label: "Email", invalid: "Enter a valid email" },
      password: { label: "Password", tooShort: "Use at least 8 characters" },
    },
    commitment: {
      title: "Make a commitment",
      pledge: "I, {{firstName}}, commit to spending {{minutes}} minutes a day learning.",
      submit: "I commit",
      errors: {
        emailAlreadyUsed: "This email already has an account.\nGo back to change it.",
        network: "Can't reach the server. Check your connection and try again.",
        other: "Something went wrong. Try again.",
      },
    },
  },
  tabs: {
    home: "Home",
    profile: "Profile",
  },
  // Shared by Home and an Episode.
  lives: {
    // Read by screen readers only.
    held: "Lives: {{held}} of {{max}}",
    // Above the time left.
    next: "Next life in",
    // The spaces do not break, so that the time stays on one line.
    timeLeft: {
      minutes: "{{minutes}}\u00a0min",
      hours: "{{hours}}\u00a0h",
      hoursAndMinutes: "{{hours}}\u00a0h\u00a0{{minutes}}\u00a0min",
    },
  },
  // Shared by the pages that need the Prophet Stories: Home and an Episode.
  prophetStories: {
    loading: "Loading the Prophet Stories…",
    retry: "Try again",
    errors: {
      network: "Can't load the Prophet Stories. Check your connection.",
      other: "Can't load the Prophet Stories. Try again.",
    },
  },
  // Shared by Home and Episode complete.
  streak: {
    label: "Streak",
    days: { none: "0 days", one: "1 day", many: "{{count}} days" },
    // Read by screen readers only.
    description: "Streak: {{days}}",
  },
  home: {
    empty: "No Prophet Stories yet. Come back soon.",
    // Read by screen readers only.
    episode: {
      done: "Episode {{number}}: {{title}}. Done.",
      current: "Episode {{number}}: {{title}}. Up next.",
      locked: "Episode {{number}}: {{title}}. Locked.",
    },
    episodeCard: {
      close: "Close",
      start: "Start",
      review: "Review",
      locked: {
        explanation: "Finish the previous episodes to unlock this one.",
        action: "Locked",
      },
      outOfLives: {
        // The tags mark the time: keep them around it.
        explanation: "You're out of lives. Next life in <time>{{timeLeft}}</time>.",
        action: "Out of lives",
      },
    },
  },
  episode: {
    quit: "Quit the episode",
    quitCard: {
      title: "Quit this episode?",
      explanation:
        "Your progress in this episode will be lost, and you will have to start it again from the beginning.",
      continue: "Continue the episode",
      quit: "Quit",
    },
    // Read by screen readers only.
    progress: {
      label: "Progress",
      value: "Step {{number}} of {{total}}",
    },
    // Read by screen readers only.
    option: {
      right: "{{option}} Right answer.",
      wrong: "{{option}} Your answer, incorrect.",
    },
    // Read by screen readers only, after the text of an event.
    event: {
      none: "No number yet.",
      picked: "Number {{place}}.",
      right: "Number {{place}}, right place.",
      wrong: "Number {{place}}, wrong place. Right place: {{rightPlace}}.",
      removed: "Number removed.",
    },
    lesson: "Lesson",
    continue: "Continue",
    finish: "Finish",
    result: {
      right: "Well done!",
      wrong: "Not quite",
    },
    complete: {
      title: "Episode complete!",
      livesLeft: "Lives left",
      rightAnswers: "Right answers",
      // Read by screen readers only.
      rightAnswersCount: "Right answers: {{right}} of {{total}}",
    },
    outOfLives: {
      title: "Out of lives",
      explanation: "That was your last life. Your progress in this episode is lost.",
      backToHome: "Back to home",
    },
  },
  profile: {
    title: "Profile",
    details: {
      loading: "Loading your details…",
      retry: "Try again",
      errors: {
        network: "We couldn't load your details. Check your connection.",
        other: "We couldn't load your details. Try again.",
      },
    },
    language: {
      title: "Language",
      appLanguage: "App language",
    },
    security: {
      title: "Security",
      changePassword: "Change password",
    },
    legal: {
      title: "Legal",
      terms: "Terms of Service",
      privacy: "Privacy Policy",
    },
    signOut: "Sign out",
    deleteAccount: "Delete account",
  },
  language: {
    title: "Language",
  },
  changePassword: {
    title: "Change password",
    currentPassword: {
      label: "Current password",
      required: "Enter your current password.",
    },
    newPassword: {
      label: "New password",
      placeholder: "At least 8 characters",
      blank: "Use more than just spaces.",
      tooShort: "Use at least 8 characters.",
      tooLong: "Use at most 64 characters.",
      tooManyBytes: "Too long: accents and emoji take more space. Use fewer of them or a shorter password.",
    },
    confirmation: {
      label: "Confirm new password",
      mismatch: "The two passwords don't match.",
    },
    submit: "Update password",
    errors: {
      wrongPassword: "Your current password is incorrect.",
      ...passwordErrors,
    },
    updated: {
      title: "Password updated",
      backToProfile: "Back to profile",
    },
  },
  deleteAccount: {
    title: "Delete account?",
    password: {
      label: "Confirm with your password",
      required: "Enter your password.",
    },
    submit: "Delete my account",
    cancel: "Cancel",
    errors: {
      wrongPassword: "Incorrect password. Your account was not deleted.",
      ...passwordErrors,
    },
  },
};
