// Global Language Tokens for Rizq AI
// Comprehensive translations for UZ (Uzbek), RU (Russian), EN (English)

export type Language = "uz" | "ru" | "en";

export interface Translations {
  // Header & Navigation
  header: {
    brandName: string;
    home: string;
    about: string;
    howItWorks: string;
    recipes: string;
    blog: string;
    contact: string;
    yourPlan: string;
    addPlan: string;
    resources: string;
    profile: string;
    aiNutrition: string;
    designSystem: string;
    getRecommendations: string;
    theme: string;
  };

  // Language Switcher
  language: {
    english: string;
    russian: string;
    uzbek: string;
  };

  // Hero Section
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustBadge: string;
  };

  // How It Works Section
  howItWorks: {
    sectionTitle: string;
    sectionSubtitle: string;
    step1Title: string;
    step1Description: string;
    step2Title: string;
    step2Description: string;
    step3Title: string;
    step3Description: string;
    step4Title: string;
    step4Description: string;
  };

  // Features Section
  features: {
    sectionTitle: string;
    sectionSubtitle: string;
    feature1Title: string;
    feature1Description: string;
    feature2Title: string;
    feature2Description: string;
    feature3Title: string;
    feature3Description: string;
    feature4Title: string;
    feature4Description: string;
    feature5Title: string;
    feature5Description: string;
    feature6Title: string;
    feature6Description: string;
  };

  // Goals Section
  goals: {
    sectionTitle: string;
    sectionSubtitle: string;
    weightLoss: string;
    muscleGain: string;
    heartHealth: string;
    diabetesManagement: string;
    energyBoost: string;
    skinHealth: string;
  };

  // Form
  form: {
    title: string;
    subtitle: string;
    personalInfoTitle: string;
    healthGoalsTitle: string;
    dietaryPreferencesTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    genderLabel: string;
    male: string;
    female: string;
    other: string;
    weightLabel: string;
    weightPlaceholder: string;
    heightLabel: string;
    heightPlaceholder: string;
    goalsLabel: string;
    conditionsLabel: string;
    allergiesLabel: string;
    allergiesPlaceholder: string;
    dietaryLabel: string;
    cuisineLabel: string;
    next: string;
    previous: string;
    submit: string;
    required: string;
  };

  // Results Section
  results: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filters: string;
    calories: string;
    prepTime: string;
    minutes: string;
    addToPlan: string;
    viewRecipe: string;
    clearFilters: string;
  };

  // Meal Card
  mealCard: {
    calories: string;
    prepTime: string;
    minutes: string;
    vitamins: string;
    addToPlan: string;
    viewDetails: string;
  };

  // Filter Sidebar
  filters: {
    title: string;
    goals: string;
    conditions: string;
    vitamins: string;
    prepTime: string;
    cuisine: string;
    dietary: string;
    clearAll: string;
    apply: string;
  };

  // About Page
  about: {
    title: string;
    subtitle: string;
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    value1Title: string;
    value1Text: string;
    value2Title: string;
    value2Text: string;
    value3Title: string;
    value3Text: string;
    teamTitle: string;
    getStarted: string;
  };

  // Recipe Page
  recipes: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterByCategory: string;
    allRecipes: string;
    breakfast: string;
    lunch: string;
    dinner: string;
    snacks: string;
    desserts: string;
    drinks: string;
    serves: string;
    difficulty: string;
    easy: string;
    medium: string;
    hard: string;
    ingredients: string;
    instructions: string;
    nutrition: string;
    protein: string;
    carbs: string;
    fats: string;
    fiber: string;
    saveRecipe: string;
    shareRecipe: string;
  };

  // Blog Page
  blog: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    categories: string;
    allCategories: string;
    nutrition: string;
    recipes: string;
    wellness: string;
    lifestyle: string;
    tips: string;
    readMore: string;
    readTime: string;
    minutes: string;
    recentPosts: string;
    popularTags: string;
    relatedArticles: string;
    shareArticle: string;
  };

  // Contact Page
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    subjectLabel: string;
    messageLabel: string;
    send: string;
    addressTitle: string;
    phoneTitle: string;
    emailTitle: string;
    hoursTitle: string;
    hoursText: string;
    followUs: string;
  };

  // User Profile
  profile: {
    title: string;
    personalInfo: string;
    healthMetrics: string;
    preferences: string;
    name: string;
    email: string;
    age: string;
    gender: string;
    weight: string;
    height: string;
    goals: string;
    dietary: string;
    allergies: string;
    edit: string;
    save: string;
    cancel: string;
  };

  // AI Nutrition
  aiNutrition: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    send: string;
    suggestions: string;
    suggestion1: string;
    suggestion2: string;
    suggestion3: string;
    suggestion4: string;
    typing: string;
  };

  // Your Plan
  yourPlan: {
    title: string;
    subtitle: string;
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
    breakfast: string;
    lunch: string;
    dinner: string;
    snack: string;
    addMeal: string;
    remove: string;
    nutritionSummary: string;
    totalCalories: string;
    protein: string;
    carbs: string;
    fats: string;
    exportPlan: string;
    printPlan: string;
  };

  // Add Plan Page
  addPlan: {
    title: string;
    subtitle: string;
    filterTitle: string;
    selectedFilters: string;
    noFilters: string;
    results: string;
    noResults: string;
    getRecommendations: string;
    aiSuggestion: string;
  };

  // Footer
  footer: {
    tagline: string;
    quickLinks: string;
    resources: string;
    helpCenter: string;
    privacyPolicy: string;
    terms: string;
    faq: string;
    community: string;
    followUs: string;
    newsletter: string;
    newsletterText: string;
    emailPlaceholder: string;
    subscribe: string;
    copyright: string;
    allRightsReserved: string;
  };

  // Resources Page
  resources: {
    title: string;
    subtitle: string;
    helpCenter: string;
    helpDescription: string;
    faq: string;
    faqDescription: string;
    community: string;
    communityDescription: string;
    privacy: string;
    privacyDescription: string;
    terms: string;
    termsDescription: string;
  };

  // FAQ
  faq: {
    title: string;
    question1: string;
    answer1: string;
    question2: string;
    answer2: string;
    question3: string;
    answer3: string;
    question4: string;
    answer4: string;
    question5: string;
    answer5: string;
  };

  // Auth Pages
  auth: {
    loginTitle: string;
    loginSubtitle: string;
    signupTitle: string;
    signupSubtitle: string;
    forgotPasswordTitle: string;
    forgotPasswordSubtitle: string;
    email: string;
    password: string;
    confirmPassword: string;
    firstName: string;
    lastName: string;
    login: string;
    signup: string;
    forgotPassword: string;
    resetPassword: string;
    backToLogin: string;
    noAccount: string;
    haveAccount: string;
    rememberMe: string;
    orContinueWith: string;
    google: string;
    facebook: string;
    apple: string;
  };

  // Common
  common: {
    loading: string;
    error: string;
    success: string;
    cancel: string;
    save: string;
    edit: string;
    delete: string;
    confirm: string;
    close: string;
    search: string;
    filter: string;
    sort: string;
    viewAll: string;
    learnMore: string;
    getStarted: string;
    back: string;
    next: string;
    previous: string;
    submit: string;
  };

  // Notifications
  notifications: {
    mealAdded: string;
    mealRemoved: string;
    planSaved: string;
    profileUpdated: string;
    messageSent: string;
    subscribed: string;
    error: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    header: {
      brandName: "Rizq AI",
      home: "Home",
      about: "About",
      howItWorks: "How It Works",
      recipes: "Recipes",
      blog: "Blog",
      contact: "Contact",
      yourPlan: "Your Plan",
      addPlan: "Add Plan",
      resources: "Resources",
      profile: "Profile",
      aiNutrition: "AI Nutrition",
      designSystem: "Design System",
      getRecommendations: "Get Recommendations",
      theme: "Theme",
    },
    language: {
      english: "English",
      russian: "Русский",
      uzbek: "O'zbek",
    },
    hero: {
      title: "Personalized Meal Recommendations",
      subtitle: "AI-powered nutrition plans tailored to your health goals, dietary needs, and preferences",
      ctaPrimary: "Get Started",
      ctaSecondary: "Learn More",
      trustBadge: "Trusted by 10,000+ users",
    },
    howItWorks: {
      sectionTitle: "How It Works",
      sectionSubtitle: "Get personalized meal recommendations in 4 simple steps",
      step1Title: "Tell Us About You",
      step1Description: "Share your health goals, dietary preferences, and any conditions",
      step2Title: "AI Analysis",
      step2Description: "Our AI analyzes your profile and nutritional needs",
      step3Title: "Get Recommendations",
      step3Description: "Receive personalized meal plans tailored to you",
      step4Title: "Track Progress",
      step4Description: "Monitor your journey and adjust as needed",
    },
    features: {
      sectionTitle: "Why Choose Rizq AI",
      sectionSubtitle: "Everything you need for a healthier lifestyle",
      feature1Title: "AI-Powered Recommendations",
      feature1Description: "Smart meal suggestions based on your unique profile",
      feature2Title: "Disease-Specific Plans",
      feature2Description: "Specialized meals for diabetes, heart health, and more",
      feature3Title: "Vitamin-Rich Foods",
      feature3Description: "Meals packed with essential vitamins and minerals",
      feature4Title: "Cultural Preferences",
      feature4Description: "Meals that respect your cultural and religious dietary needs",
      feature5Title: "Easy to Follow",
      feature5Description: "Simple recipes with step-by-step instructions",
      feature6Title: "Progress Tracking",
      feature6Description: "Monitor your health journey with detailed analytics",
    },
    goals: {
      sectionTitle: "What Are Your Goals?",
      sectionSubtitle: "Choose your health objectives and get personalized recommendations",
      weightLoss: "Weight Loss",
      muscleGain: "Muscle Gain",
      heartHealth: "Heart Health",
      diabetesManagement: "Diabetes Management",
      energyBoost: "Energy Boost",
      skinHealth: "Skin Health",
    },
    form: {
      title: "Let's Personalize Your Meal Plan",
      subtitle: "Answer a few quick questions to get meal recommendations tailored to your unique needs and preferences",
      personalInfoTitle: "Personal Information",
      healthGoalsTitle: "Health Goals",
      dietaryPreferencesTitle: "Dietary Preferences",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your name",
      ageLabel: "Age",
      agePlaceholder: "Enter your age",
      genderLabel: "Gender",
      male: "Male",
      female: "Female",
      other: "Other",
      weightLabel: "Weight (kg)",
      weightPlaceholder: "Enter your weight",
      heightLabel: "Height (cm)",
      heightPlaceholder: "Enter your height",
      goalsLabel: "Health Goals",
      conditionsLabel: "Health Conditions",
      allergiesLabel: "Allergies",
      allergiesPlaceholder: "List any allergies",
      dietaryLabel: "Dietary Preferences",
      cuisineLabel: "Preferred Cuisines",
      next: "Next",
      previous: "Previous",
      submit: "Get My Plan",
      required: "Required",
    },
    results: {
      title: "Your Personalized Meal Recommendations",
      subtitle: "Based on your preferences, here are meals that match your health goals and dietary needs",
      searchPlaceholder: "Search meals...",
      filters: "Filters",
      calories: "Calories",
      prepTime: "Prep Time",
      minutes: "min",
      addToPlan: "Add to Plan",
      viewRecipe: "View Recipe",
      clearFilters: "Clear All Filters",
    },
    mealCard: {
      calories: "calories",
      prepTime: "Prep",
      minutes: "min",
      vitamins: "Vitamins",
      addToPlan: "Add to Plan",
      viewDetails: "View Details",
    },
    filters: {
      title: "Filters",
      goals: "Health Goals",
      conditions: "Health Conditions",
      vitamins: "Vitamins & Nutrients",
      prepTime: "Preparation Time",
      cuisine: "Cuisine Type",
      dietary: "Dietary Preferences",
      clearAll: "Clear All",
      apply: "Apply Filters",
    },
    about: {
      title: "About Rizq AI",
      subtitle: "Transforming nutrition through artificial intelligence",
      missionTitle: "Our Mission",
      missionText: "To make personalized nutrition accessible to everyone through AI-powered meal recommendations that respect cultural preferences and health needs.",
      visionTitle: "Our Vision",
      visionText: "A world where everyone has access to personalized, healthy meals that support their wellbeing and lifestyle.",
      valuesTitle: "Our Values",
      value1Title: "Personalization",
      value1Text: "Every individual is unique, and so should their meal plan",
      value2Title: "Science-Based",
      value2Text: "Our recommendations are backed by nutritional science",
      value3Title: "Inclusivity",
      value3Text: "We respect all dietary preferences and cultural needs",
      teamTitle: "Our Team",
      getStarted: "Get Started Today",
    },
    recipes: {
      title: "Healthy Recipes",
      subtitle: "Discover delicious and nutritious meals",
      searchPlaceholder: "Search recipes...",
      filterByCategory: "Filter by Category",
      allRecipes: "All Recipes",
      breakfast: "Breakfast",
      lunch: "Lunch",
      dinner: "Dinner",
      snacks: "Snacks",
      desserts: "Desserts",
      drinks: "Drinks",
      serves: "Serves",
      difficulty: "Difficulty",
      easy: "Easy",
      medium: "Medium",
      hard: "Hard",
      ingredients: "Ingredients",
      instructions: "Instructions",
      nutrition: "Nutrition Facts",
      protein: "Protein",
      carbs: "Carbs",
      fats: "Fats",
      fiber: "Fiber",
      saveRecipe: "Save Recipe",
      shareRecipe: "Share Recipe",
    },
    blog: {
      title: "Nutrition Blog",
      subtitle: "Latest insights on nutrition, wellness, and healthy living",
      searchPlaceholder: "Search articles...",
      categories: "Categories",
      allCategories: "All Categories",
      nutrition: "Nutrition",
      recipes: "Recipes",
      wellness: "Wellness",
      lifestyle: "Lifestyle",
      tips: "Tips",
      readMore: "Read More",
      readTime: "Read time",
      minutes: "min",
      recentPosts: "Recent Posts",
      popularTags: "Popular Tags",
      relatedArticles: "Related Articles",
      shareArticle: "Share Article",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "We'd love to hear from you. Send us a message!",
      nameLabel: "Name",
      emailLabel: "Email",
      subjectLabel: "Subject",
      messageLabel: "Message",
      send: "Send Message",
      addressTitle: "Address",
      phoneTitle: "Phone",
      emailTitle: "Email",
      hoursTitle: "Business Hours",
      hoursText: "Monday - Friday: 9:00 AM - 6:00 PM",
      followUs: "Follow Us",
    },
    profile: {
      title: "User Profile",
      personalInfo: "Personal Information",
      healthMetrics: "Health Metrics",
      preferences: "Preferences",
      name: "Name",
      email: "Email",
      age: "Age",
      gender: "Gender",
      weight: "Weight",
      height: "Height",
      goals: "Health Goals",
      dietary: "Dietary Preferences",
      allergies: "Allergies",
      edit: "Edit Profile",
      save: "Save Changes",
      cancel: "Cancel",
    },
    aiNutrition: {
      title: "AI Nutrition Assistant",
      subtitle: "Ask me anything about nutrition, meal planning, or health",
      inputPlaceholder: "Ask about nutrition, recipes, or meal planning...",
      send: "Send",
      suggestions: "Try asking:",
      suggestion1: "What foods are high in vitamin D?",
      suggestion2: "Create a meal plan for weight loss",
      suggestion3: "What are good protein sources for vegetarians?",
      suggestion4: "Help me plan meals for diabetes management",
      typing: "AI is typing...",
    },
    yourPlan: {
      title: "Your Meal Plan",
      subtitle: "Organize your weekly meals with drag and drop",
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday",
      breakfast: "Breakfast",
      lunch: "Lunch",
      dinner: "Dinner",
      snack: "Snack",
      addMeal: "Add Meal",
      remove: "Remove",
      nutritionSummary: "Nutrition Summary",
      totalCalories: "Total Calories",
      protein: "Protein",
      carbs: "Carbs",
      fats: "Fats",
      exportPlan: "Export Plan",
      printPlan: "Print Plan",
    },
    addPlan: {
      title: "Add to Your Plan",
      subtitle: "Find and add meals to your weekly plan",
      filterTitle: "Filter Options",
      selectedFilters: "Selected Filters",
      noFilters: "No filters selected",
      results: "results",
      noResults: "No meals found. Try adjusting your filters.",
      getRecommendations: "Get AI Recommendations",
      aiSuggestion: "Based on your preferences, we recommend:",
    },
    footer: {
      tagline: "Personalized nutrition for a healthier you",
      quickLinks: "Quick Links",
      resources: "Resources",
      helpCenter: "Help Center",
      privacyPolicy: "Privacy Policy",
      terms: "Terms of Service",
      faq: "FAQ",
      community: "Community",
      followUs: "Follow Us",
      newsletter: "Newsletter",
      newsletterText: "Subscribe to get weekly meal tips and recipes",
      emailPlaceholder: "Enter your email",
      subscribe: "Subscribe",
      copyright: "© 2025 Rizq AI",
      allRightsReserved: "All rights reserved",
    },
    resources: {
      title: "Resources",
      subtitle: "Everything you need to know about Rizq AI",
      helpCenter: "Help Center",
      helpDescription: "Find answers to common questions",
      faq: "FAQ",
      faqDescription: "Frequently asked questions",
      community: "Community",
      communityDescription: "Join our community of health enthusiasts",
      privacy: "Privacy Policy",
      privacyDescription: "How we protect your data",
      terms: "Terms of Service",
      termsDescription: "Our terms and conditions",
    },
    faq: {
      title: "Frequently Asked Questions",
      question1: "How does Rizq AI create personalized meal plans?",
      answer1: "Rizq AI uses advanced algorithms to analyze your health goals, dietary preferences, and conditions to create customized meal recommendations.",
      question2: "Is the app suitable for specific health conditions?",
      answer2: "Yes! We offer specialized meal plans for diabetes, heart disease, high blood pressure, and other conditions.",
      question3: "Can I customize the recipes?",
      answer3: "Absolutely! You can modify ingredients, portions, and save your favorite variations.",
      question4: "Is the service free?",
      answer4: "We offer a free basic plan with limited features. Premium plans unlock advanced AI recommendations and unlimited meal plans.",
      question5: "How do I track my progress?",
      answer5: "Your profile page includes detailed analytics showing your nutrition intake, goal progress, and health metrics over time.",
    },
    auth: {
      loginTitle: "Welcome Back",
      loginSubtitle: "Sign in to your account",
      signupTitle: "Create Account",
      signupSubtitle: "Join Rizq AI today",
      forgotPasswordTitle: "Reset Password",
      forgotPasswordSubtitle: "Enter your email to reset your password",
      email: "Email",
      password: "Password",
      confirmPassword: "Confirm Password",
      firstName: "First Name",
      lastName: "Last Name",
      login: "Sign In",
      signup: "Sign Up",
      forgotPassword: "Forgot Password?",
      resetPassword: "Reset Password",
      backToLogin: "Back to Login",
      noAccount: "Don't have an account?",
      haveAccount: "Already have an account?",
      rememberMe: "Remember me",
      orContinueWith: "Or continue with",
      google: "Google",
      facebook: "Facebook",
      apple: "Apple",
    },
    common: {
      loading: "Loading...",
      error: "Error",
      success: "Success",
      cancel: "Cancel",
      save: "Save",
      edit: "Edit",
      delete: "Delete",
      confirm: "Confirm",
      close: "Close",
      search: "Search",
      filter: "Filter",
      sort: "Sort",
      viewAll: "View All",
      learnMore: "Learn More",
      getStarted: "Get Started",
      back: "Back",
      next: "Next",
      previous: "Previous",
      submit: "Submit",
    },
    notifications: {
      mealAdded: "Meal added to your plan",
      mealRemoved: "Meal removed from your plan",
      planSaved: "Meal plan saved successfully",
      profileUpdated: "Profile updated successfully",
      messageSent: "Message sent successfully",
      subscribed: "Successfully subscribed to newsletter",
      error: "Something went wrong. Please try again.",
    },
  },
  ru: {
    header: {
      brandName: "Rizq AI",
      home: "Главная",
      about: "О нас",
      howItWorks: "Как это работает",
      recipes: "Рецепты",
      blog: "Блог",
      contact: "Контакты",
      yourPlan: "Ваш план",
      addPlan: "Добавить план",
      resources: "Ресурсы",
      profile: "Профиль",
      aiNutrition: "AI Питание",
      designSystem: "Дизайн система",
      getRecommendations: "Получить рекомендации",
      theme: "Тема",
    },
    language: {
      english: "English",
      russian: "Русский",
      uzbek: "O'zbek",
    },
    hero: {
      title: "Персонализированные рекомендации по питанию",
      subtitle: "Планы питания на основе ИИ, адаптированные к вашим целям здоровья, диетическим потребностям и предпочтениям",
      ctaPrimary: "Начать",
      ctaSecondary: "Узнать больше",
      trustBadge: "Нам доверяют более 10 000 пользователей",
    },
    howItWorks: {
      sectionTitle: "Как это работает",
      sectionSubtitle: "Получите персонализированные рекомендации по питанию за 4 простых шага",
      step1Title: "Расскажите о себе",
      step1Description: "Поделитесь своими целями здоровья, диетическими предпочтениями и состояниями",
      step2Title: "Анализ ИИ",
      step2Description: "Наш ИИ анализирует ваш профиль и потребности в питании",
      step3Title: "Получите рекомендации",
      step3Description: "Получите персонализированные планы питания, адаптированные для вас",
      step4Title: "Отслеживайте прогресс",
      step4Description: "Следите за своим путешествием и корректируйте по мере необходимости",
    },
    features: {
      sectionTitle: "Почему стоит выбрать Rizq AI",
      sectionSubtitle: "Все необходимое для здорового образа жизни",
      feature1Title: "Рекомендации на основе ИИ",
      feature1Description: "Умные предложения блюд на основе вашего уникального профиля",
      feature2Title: "Планы для конкретных заболеваний",
      feature2Description: "Специализированное питание при диабете, здоровье сердца и многом другом",
      feature3Title: "Продукты, богатые витаминами",
      feature3Description: "Блюда, насыщенные необходимыми витаминами и минералами",
      feature4Title: "Культурные предпочтения",
      feature4Description: "Блюда, соответствующие вашим культурным и религиозным диетическим потребностям",
      feature5Title: "Легко следовать",
      feature5Description: "Простые рецепты с пошаговыми инструкциями",
      feature6Title: "Отслеживание прогресса",
      feature6Description: "Следите за своим здоровьем с помощью подробной аналитики",
    },
    goals: {
      sectionTitle: "Каковы ваши цели?",
      sectionSubtitle: "Выберите свои цели здоровья и получите персонализированные рекомендации",
      weightLoss: "Потеря веса",
      muscleGain: "Набор мышечной массы",
      heartHealth: "Здоровье сердца",
      diabetesManagement: "Управление диабетом",
      energyBoost: "Повышение энергии",
      skinHealth: "Здоровье кожи",
    },
    form: {
      title: "Давайте персонализируем ваш план питания",
      subtitle: "Ответьте на несколько быстрых вопросов, чтобы получить рекомендации по питанию, адаптированные к вашим уникальным потребностям и предпочтениям",
      personalInfoTitle: "Личная информация",
      healthGoalsTitle: "Цели здоровья",
      dietaryPreferencesTitle: "Диетические предпочтения",
      nameLabel: "Полное имя",
      namePlaceholder: "Введите ваше имя",
      ageLabel: "Возраст",
      agePlaceholder: "Введите ваш возраст",
      genderLabel: "Пол",
      male: "Мужской",
      female: "Женский",
      other: "Другой",
      weightLabel: "Вес (кг)",
      weightPlaceholder: "Введите ваш вес",
      heightLabel: "Рост (см)",
      heightPlaceholder: "Введите ваш рост",
      goalsLabel: "Цели здоровья",
      conditionsLabel: "Состояния здоровья",
      allergiesLabel: "Аллергии",
      allergiesPlaceholder: "Перечислите любые аллергии",
      dietaryLabel: "Диетические предпочтения",
      cuisineLabel: "Предпочитаемые кухни",
      next: "Далее",
      previous: "Назад",
      submit: "Получить мой план",
      required: "Обязательно",
    },
    results: {
      title: "Ваши персонализированные рекомендации по питанию",
      subtitle: "На основе ваших предпочтений, вот блюда, которые соответствуют вашим целям здоровья и диетическим потребностям",
      searchPlaceholder: "Поиск блюд...",
      filters: "Фильтры",
      calories: "Калории",
      prepTime: "Время приготовления",
      minutes: "мин",
      addToPlan: "Добавить в план",
      viewRecipe: "Посмотреть рецепт",
      clearFilters: "Очистить все фильтры",
    },
    mealCard: {
      calories: "калорий",
      prepTime: "Приготовление",
      minutes: "мин",
      vitamins: "Витамины",
      addToPlan: "Добавить в план",
      viewDetails: "Подробнее",
    },
    filters: {
      title: "Фильтры",
      goals: "Цели здоровья",
      conditions: "Состояния здоровья",
      vitamins: "Витамины и питательные вещества",
      prepTime: "Время приготовления",
      cuisine: "Тип кухни",
      dietary: "Диетические предпочтения",
      clearAll: "Очистить все",
      apply: "Применить фильтры",
    },
    about: {
      title: "О Rizq AI",
      subtitle: "Трансформация питания с помощью искусственного интеллекта",
      missionTitle: "Наша миссия",
      missionText: "Сделать персонализированное питание доступным для всех с помощью рекомендаций по питанию на основе ИИ, которые уважают культурные предпочтения и потребности здоровья.",
      visionTitle: "Наше видение",
      visionText: "Мир, где каждый имеет доступ к персонализированным, здоровым блюдам, которые поддерживают их благополучие и образ жизни.",
      valuesTitle: "Наши ценности",
      value1Title: "Персонализация",
      value1Text: "Каждый человек уникален, и его план питания должен быть таким же",
      value2Title: "Научный подход",
      value2Text: "Наши рекомендации основаны на науке о питании",
      value3Title: "Инклюзивность",
      value3Text: "Мы уважаем все диетические предпочтения и культурные потребности",
      teamTitle: "Наша команда",
      getStarted: "Начните сегодня",
    },
    recipes: {
      title: "Здоровые рецепты",
      subtitle: "Откройте для себя вкусные и питательные блюда",
      searchPlaceholder: "Поиск рецептов...",
      filterByCategory: "Фильтр по категории",
      allRecipes: "Все рецепты",
      breakfast: "Завтрак",
      lunch: "Обед",
      dinner: "Ужин",
      snacks: "Закуски",
      desserts: "Десерты",
      drinks: "Напитки",
      serves: "Порций",
      difficulty: "Сложность",
      easy: "Легко",
      medium: "Средне",
      hard: "Сложно",
      ingredients: "Ингредиенты",
      instructions: "Инструкции",
      nutrition: "Пищевая ценность",
      protein: "Белок",
      carbs: "Углеводы",
      fats: "Жиры",
      fiber: "Клетчатка",
      saveRecipe: "Сохранить рецепт",
      shareRecipe: "Поделиться рецептом",
    },
    blog: {
      title: "Блог о питании",
      subtitle: "Последние идеи о питании, здоровье и здоровом образе жизни",
      searchPlaceholder: "Поиск статей...",
      categories: "Категории",
      allCategories: "Все категории",
      nutrition: "Питание",
      recipes: "Рецепты",
      wellness: "Здоровье",
      lifestyle: "Образ жизни",
      tips: "Советы",
      readMore: "Читать далее",
      readTime: "Время чтения",
      minutes: "мин",
      recentPosts: "Последние посты",
      popularTags: "Популярные теги",
      relatedArticles: "Похожие статьи",
      shareArticle: "Поделиться статьей",
    },
    contact: {
      title: "Свяжитесь с нами",
      subtitle: "Мы будем рады услышать от вас. Отправьте нам сообщение!",
      nameLabel: "Имя",
      emailLabel: "Электронная почта",
      subjectLabel: "Тема",
      messageLabel: "Сообщение",
      send: "Отправить сообщение",
      addressTitle: "Адрес",
      phoneTitle: "Телефон",
      emailTitle: "Электронная почта",
      hoursTitle: "Часы работы",
      hoursText: "Понедельник - Пятница: 9:00 - 18:00",
      followUs: "Следуйте за нами",
    },
    profile: {
      title: "Профиль пользователя",
      personalInfo: "Личная информация",
      healthMetrics: "Показатели здоровья",
      preferences: "Предпочтения",
      name: "Имя",
      email: "Электронная почта",
      age: "Возраст",
      gender: "Пол",
      weight: "Вес",
      height: "Рост",
      goals: "Цели здоровья",
      dietary: "Диетические предпочтения",
      allergies: "Аллергии",
      edit: "Редактировать профиль",
      save: "Сохранить изменения",
      cancel: "Отмена",
    },
    aiNutrition: {
      title: "AI помощник по питанию",
      subtitle: "Спросите меня что-нибудь о питании, планировании питания или здоровье",
      inputPlaceholder: "Спросите о питании, рецептах или планировании питания...",
      send: "Отправить",
      suggestions: "Попробуйте спросить:",
      suggestion1: "Какие продукты богаты витамином D?",
      suggestion2: "Составьте план питания для похудения",
      suggestion3: "Какие хорошие источники белка для вегетарианцев?",
      suggestion4: "Помогите мне спланировать питание при диабете",
      typing: "AI печатает...",
    },
    yourPlan: {
      title: "Ваш план питания",
      subtitle: "Организуйте свои еженедельные блюда с помощью перетаскивания",
      monday: "Понедельник",
      tuesday: "Вторник",
      wednesday: "Среда",
      thursday: "Четверг",
      friday: "Пятница",
      saturday: "Суббота",
      sunday: "Воскресенье",
      breakfast: "Завтрак",
      lunch: "Обед",
      dinner: "Ужин",
      snack: "Закуска",
      addMeal: "Добавить блюдо",
      remove: "Удалить",
      nutritionSummary: "Сводка питания",
      totalCalories: "Всего калорий",
      protein: "Белок",
      carbs: "Углеводы",
      fats: "Жиры",
      exportPlan: "Экспортировать план",
      printPlan: "Распечатать план",
    },
    addPlan: {
      title: "Добавить в ваш план",
      subtitle: "Найдите и добавьте блюда в свой еженедельный план",
      filterTitle: "Опции фильтров",
      selectedFilters: "Выбранные фильтры",
      noFilters: "Фильтры не выбраны",
      results: "результатов",
      noResults: "Блюда не найдены. Попробуйте изменить фильтры.",
      getRecommendations: "Получить рекомендации ИИ",
      aiSuggestion: "На основе ваших предпочтений мы рекомендуем:",
    },
    footer: {
      tagline: "Персонализированное питание для более здорового вас",
      quickLinks: "Быстрые ссылки",
      resources: "Ресурсы",
      helpCenter: "Центр помощи",
      privacyPolicy: "Политика конфиденциальности",
      terms: "Условия обслуживания",
      faq: "FAQ",
      community: "Сообщество",
      followUs: "Следуйте за нами",
      newsletter: "Рассылка",
      newsletterText: "Подпишитесь, чтобы получать еженедельные советы по питанию и рецепты",
      emailPlaceholder: "Введите ваш email",
      subscribe: "Подписаться",
      copyright: "© 2025 Rizq AI",
      allRightsReserved: "Все права защищены",
    },
    resources: {
      title: "Ресурсы",
      subtitle: "Все, что вам нужно знать о Rizq AI",
      helpCenter: "Центр помощи",
      helpDescription: "Найдите ответы на часто задаваемые вопросы",
      faq: "FAQ",
      faqDescription: "Часто задаваемые вопросы",
      community: "Сообщество",
      communityDescription: "Присоединяйтесь к нашему сообществу энтузиастов здоровья",
      privacy: "Политика конфиденциальности",
      privacyDescription: "Как мы защищаем ваши данные",
      terms: "Условия обслуживания",
      termsDescription: "Наши условия и положения",
    },
    faq: {
      title: "Часто задаваемые вопросы",
      question1: "Как Rizq AI создает персонализированные планы питания?",
      answer1: "Rizq AI использует передовые алгоритмы для анализа ваших целей здоровья, диетических предпочтений и состояний для создания индивидуальных рекомендаций по питанию.",
      question2: "Подходит ли приложение для конкретных состояний здоровья?",
      answer2: "Да! Мы предлагаем специализированные планы питания для диабета, сердечных заболеваний, высокого кровяного давления и других состояний.",
      question3: "Могу ли я настраивать рецепты?",
      answer3: "Абсолютно! Вы можете изменять ингредиенты, порции и сохранять свои любимые варианты.",
      question4: "Бесплатна ли эта услуга?",
      answer4: "Мы предлагаем бесплатный базовый план с ограниченными функциями. Премиум-планы разблокируют расширенные рекомендации ИИ и неограниченные планы питания.",
      question5: "Как отслеживать мой прогресс?",
      answer5: "Ваша страница профиля включает подробную аналитику, показывающую ваше потребление питательных веществ, прогресс в достижении целей и показатели здоровья с течением времени.",
    },
    auth: {
      loginTitle: "Добро пожаловать",
      loginSubtitle: "Войдите в свой аккаунт",
      signupTitle: "Создать аккаунт",
      signupSubtitle: "Присоединяйтесь к Rizq AI сегодня",
      forgotPasswordTitle: "Сброс пароля",
      forgotPasswordSubtitle: "Введите свой email для сброса пароля",
      email: "Электронная почта",
      password: "Пароль",
      confirmPassword: "Подтвердите пароль",
      firstName: "Имя",
      lastName: "Фамилия",
      login: "Войти",
      signup: "Зарегистрироваться",
      forgotPassword: "Забыли пароль?",
      resetPassword: "Сбросить пароль",
      backToLogin: "Назад к входу",
      noAccount: "Нет аккаунта?",
      haveAccount: "Уже есть аккаунт?",
      rememberMe: "Запомнить меня",
      orContinueWith: "Или продолжить с",
      google: "Google",
      facebook: "Facebook",
      apple: "Apple",
    },
    common: {
      loading: "Загрузка...",
      error: "Ошибка",
      success: "Успех",
      cancel: "Отмена",
      save: "Сохранить",
      edit: "Редактировать",
      delete: "Удалить",
      confirm: "Подтвердить",
      close: "Закрыть",
      search: "Поиск",
      filter: "Фильтр",
      sort: "Сортировка",
      viewAll: "Посмотреть все",
      learnMore: "Узнать больше",
      getStarted: "Начать",
      back: "Назад",
      next: "Далее",
      previous: "Назад",
      submit: "Отправить",
    },
    notifications: {
      mealAdded: "Блюдо добавлено в ваш план",
      mealRemoved: "Блюдо удалено из вашего плана",
      planSaved: "План питания успешно сохранен",
      profileUpdated: "Профиль успешно обновлен",
      messageSent: "Сообщение успешно отправлено",
      subscribed: "Успешно подписаны на рассылку",
      error: "Что-то пошло не так. Пожалуйста, попробуйте еще раз.",
    },
  },
  uz: {
    header: {
      brandName: "Rizq AI",
      home: "Bosh sahifa",
      about: "Biz haqimizda",
      howItWorks: "Qanday ishlaydi",
      recipes: "Retseptlar",
      blog: "Blog",
      contact: "Aloqa",
      yourPlan: "Sizning rejangiz",
      addPlan: "Reja qo'shish",
      resources: "Resurslar",
      profile: "Profil",
      aiNutrition: "AI Ovqatlanish",
      designSystem: "Dizayn tizimi",
      getRecommendations: "Tavsiyalar olish",
      theme: "Mavzu",
    },
    language: {
      english: "English",
      russian: "Русский",
      uzbek: "O'zbek",
    },
    hero: {
      title: "Shaxsiy ovqatlanish tavsifalari",
      subtitle: "Sizning sog'lik maqsadlaringiz, ovqatlanish ehtiyojlaringiz va afzalliklaringizga moslashtirilgan AI asosidagi ovqatlanish rejalari",
      ctaPrimary: "Boshlash",
      ctaSecondary: "Ko'proq o'rganish",
      trustBadge: "10,000+ foydalanuvchi ishonadi",
    },
    howItWorks: {
      sectionTitle: "Qanday ishlaydi",
      sectionSubtitle: "4 oddiy qadamda shaxsiy ovqatlanish tavsiyalarini oling",
      step1Title: "Biz haqingizda gapiring",
      step1Description: "Sog'lik maqsadlaringiz, ovqatlanish afzalliklari va holatlaringiz haqida ma'lumot bering",
      step2Title: "AI tahlili",
      step2Description: "Bizning AI profilingiz va ovqatlanish ehtiyojlaringizni tahlil qiladi",
      step3Title: "Tavsiyalar oling",
      step3Description: "Sizga moslashtirilgan shaxsiy ovqatlanish rejalarini qabul qiling",
      step4Title: "Taraqqiyotni kuzatish",
      step4Description: "Yo'lingizni kuzating va kerak bo'lganda o'zgartiring",
    },
    features: {
      sectionTitle: "Nega Rizq AI ni tanlash kerak",
      sectionSubtitle: "Sog'lom turmush tarzi uchun kerak bo'lgan hamma narsa",
      feature1Title: "AI asosidagi tavsiyalar",
      feature1Description: "Sizning noyob profilingizga asoslangan aqlli ovqat takliflari",
      feature2Title: "Kasalliklarga xos rejalar",
      feature2Description: "Diabet, yurak salomatligi va boshqalar uchun maxsus ovqatlanish",
      feature3Title: "Vitaminlarga boy mahsulotlar",
      feature3Description: "Zarur vitaminlar va minerallar bilan to'ldirilgan taomlar",
      feature4Title: "Madaniy afzalliklar",
      feature4Description: "Madaniy va diniy ovqatlanish ehtiyojlaringizga mos keladigan taomlar",
      feature5Title: "Oson kuzatish",
      feature5Description: "Qadam-baqadam ko'rsatmalar bilan oddiy retseptlar",
      feature6Title: "Taraqqiyotni kuzatish",
      feature6Description: "Batafsil tahlil yordamida sog'ligingizni kuzating",
    },
    goals: {
      sectionTitle: "Sizning maqsadlaringiz nimalar?",
      sectionSubtitle: "Sog'liq maqsadlaringizni tanlang va shaxsiy tavsiyalar oling",
      weightLoss: "Vazn yo'qotish",
      muscleGain: "Mushak massasini oshirish",
      heartHealth: "Yurak salomatligi",
      diabetesManagement: "Diabetni boshqarish",
      energyBoost: "Energiyani oshirish",
      skinHealth: "Teri salomatligi",
    },
    form: {
      title: "Keling, ovqatlanish rejangizni shaxsiylashtirayliq",
      subtitle: "Sizning noyob ehtiyojlaringiz va afzalliklaringizga moslashtirilgan ovqatlanish tavsiyalarini olish uchun bir nechta tez savollarga javob bering",
      personalInfoTitle: "Shaxsiy ma'lumot",
      healthGoalsTitle: "Sog'liq maqsadlari",
      dietaryPreferencesTitle: "Ovqatlanish afzalliklari",
      nameLabel: "To'liq ism",
      namePlaceholder: "Ismingizni kiriting",
      ageLabel: "Yosh",
      agePlaceholder: "Yoshingizni kiriting",
      genderLabel: "Jins",
      male: "Erkak",
      female: "Ayol",
      other: "Boshqa",
      weightLabel: "Vazn (kg)",
      weightPlaceholder: "Vazningizni kiriting",
      heightLabel: "Bo'y (sm)",
      heightPlaceholder: "Bo'yingizni kiriting",
      goalsLabel: "Sog'liq maqsadlari",
      conditionsLabel: "Sog'liq holatlari",
      allergiesLabel: "Allergiyalar",
      allergiesPlaceholder: "Har qanday allergiyalarni sanab o'ting",
      dietaryLabel: "Ovqatlanish afzalliklari",
      cuisineLabel: "Afzal qilinadigan oshxonalar",
      next: "Keyingi",
      previous: "Oldingi",
      submit: "Rejamni olish",
      required: "Majburiy",
    },
    results: {
      title: "Sizning shaxsiy ovqatlanish tavsiyalaringiz",
      subtitle: "Afzalliklaringizga asoslanib, mana sog'liq maqsadlaringiz va ovqatlanish ehtiyojlaringizga mos keladigan taomlar",
      searchPlaceholder: "Taomlarni qidirish...",
      filters: "Filtrlar",
      calories: "Kaloriyalar",
      prepTime: "Tayyorlash vaqti",
      minutes: "daq",
      addToPlan: "Rejaga qo'shish",
      viewRecipe: "Retseptni ko'rish",
      clearFilters: "Barcha filtrlarni tozalash",
    },
    mealCard: {
      calories: "kaloriya",
      prepTime: "Tayyorlash",
      minutes: "daq",
      vitamins: "Vitaminlar",
      addToPlan: "Rejaga qo'shish",
      viewDetails: "Batafsil",
    },
    filters: {
      title: "Filtrlar",
      goals: "Sog'liq maqsadlari",
      conditions: "Sog'liq holatlari",
      vitamins: "Vitaminlar va ozuqa moddalari",
      prepTime: "Tayyorlash vaqti",
      cuisine: "Oshxona turi",
      dietary: "Ovqatlanish afzalliklari",
      clearAll: "Hammasini tozalash",
      apply: "Filtrlarni qo'llash",
    },
    about: {
      title: "Rizq AI haqida",
      subtitle: "Sun'iy intellekt orqali ovqatlanishni o'zgartirish",
      missionTitle: "Bizning vazifamiz",
      missionText: "Madaniy afzalliklar va sog'liq ehtiyojlarini hurmat qiladigan AI asosidagi ovqatlanish tavsifalari orqali shaxsiy ovqatlanishni hamma uchun ochiq qilish.",
      visionTitle: "Bizning ko'z o'ngimiz",
      visionText: "Har bir kishi o'z salomatligi va turmush tarzini qo'llab-quvvatlaydigan shaxsiy, sog'lom taomlarga ega bo'lgan dunyo.",
      valuesTitle: "Bizning qadriyatlarimiz",
      value1Title: "Shaxsiylashtirish",
      value1Text: "Har bir inson noyobdir va uning ovqatlanish rejasi ham shunday bo'lishi kerak",
      value2Title: "Ilmiy asoslar",
      value2Text: "Bizning tavsiyalarimiz ovqatlanish fani tomonidan qo'llab-quvvatlanadi",
      value3Title: "Inklyuzivlik",
      value3Text: "Biz barcha ovqatlanish afzalliklari va madaniy ehtiyojlarni hurmat qilamiz",
      teamTitle: "Bizning jamoamiz",
      getStarted: "Bugun boshlang",
    },
    recipes: {
      title: "Sog'lom retseptlar",
      subtitle: "Mazali va foydali taomlarni kashf eting",
      searchPlaceholder: "Retseptlarni qidirish...",
      filterByCategory: "Kategoriya bo'yicha filtr",
      allRecipes: "Barcha retseptlar",
      breakfast: "Nonushta",
      lunch: "Tushlik",
      dinner: "Kechki ovqat",
      snacks: "Gazaklar",
      desserts: "Desertlar",
      drinks: "Ichimliklar",
      serves: "Porsiyalar",
      difficulty: "Qiyinlik",
      easy: "Oson",
      medium: "O'rtacha",
      hard: "Qiyin",
      ingredients: "Ingredientlar",
      instructions: "Ko'rsatmalar",
      nutrition: "Ozuqa qiymatlari",
      protein: "Oqsil",
      carbs: "Uglevodlar",
      fats: "Yog'lar",
      fiber: "Tolalar",
      saveRecipe: "Retseptni saqlash",
      shareRecipe: "Retseptni baham ko'rish",
    },
    blog: {
      title: "Ovqatlanish blogi",
      subtitle: "Ovqatlanish, salomatlik va sog'lom turmush tarzi haqidagi so'nggi tushunchalar",
      searchPlaceholder: "Maqolalarni qidirish...",
      categories: "Kategoriyalar",
      allCategories: "Barcha kategoriyalar",
      nutrition: "Ovqatlanish",
      recipes: "Retseptlar",
      wellness: "Salomatlik",
      lifestyle: "Turmush tarzi",
      tips: "Maslahatlar",
      readMore: "Ko'proq o'qish",
      readTime: "O'qish vaqti",
      minutes: "daq",
      recentPosts: "So'nggi postlar",
      popularTags: "Mashhur teglar",
      relatedArticles: "Tegishli maqolalar",
      shareArticle: "Maqolani baham ko'rish",
    },
    contact: {
      title: "Biz bilan bog'laning",
      subtitle: "Sizdan eshitishni juda xohlaymiz. Bizga xabar yuboring!",
      nameLabel: "Ism",
      emailLabel: "Elektron pochta",
      subjectLabel: "Mavzu",
      messageLabel: "Xabar",
      send: "Xabar yuborish",
      addressTitle: "Manzil",
      phoneTitle: "Telefon",
      emailTitle: "Elektron pochta",
      hoursTitle: "Ish vaqti",
      hoursText: "Dushanba - Juma: 9:00 - 18:00",
      followUs: "Bizni kuzatib boring",
    },
    profile: {
      title: "Foydalanuvchi profili",
      personalInfo: "Shaxsiy ma'lumot",
      healthMetrics: "Sog'liq ko'rsatkichlari",
      preferences: "Afzalliklar",
      name: "Ism",
      email: "Elektron pochta",
      age: "Yosh",
      gender: "Jins",
      weight: "Vazn",
      height: "Bo'y",
      goals: "Sog'liq maqsadlari",
      dietary: "Ovqatlanish afzalliklari",
      allergies: "Allergiyalar",
      edit: "Profilni tahrirlash",
      save: "O'zgarishlarni saqlash",
      cancel: "Bekor qilish",
    },
    aiNutrition: {
      title: "AI ovqatlanish yordamchisi",
      subtitle: "Ovqatlanish, ovqatlanish rejalashtirish yoki salomatlik haqida biror narsa so'rang",
      inputPlaceholder: "Ovqatlanish, retseptlar yoki ovqatlanish rejalashtirish haqida so'rang...",
      send: "Yuborish",
      suggestions: "So'rashga harakat qiling:",
      suggestion1: "Qaysi mahsulotlarda D vitamini ko'p?",
      suggestion2: "Vazn yo'qotish uchun ovqatlanish rejasini tuzing",
      suggestion3: "Vegetarianlar uchun yaxshi oqsil manbalari nimalar?",
      suggestion4: "Diabet bilan ovqatlanishni rejalashtirish uchun yordam bering",
      typing: "AI yozmoqda...",
    },
    yourPlan: {
      title: "Sizning ovqatlanish rejangiz",
      subtitle: "Haftalik ovqatlaringizni tortib tashlash orqali tartibga soling",
      monday: "Dushanba",
      tuesday: "Seshanba",
      wednesday: "Chorshanba",
      thursday: "Payshanba",
      friday: "Juma",
      saturday: "Shanba",
      sunday: "Yakshanba",
      breakfast: "Nonushta",
      lunch: "Tushlik",
      dinner: "Kechki ovqat",
      snack: "Gazak",
      addMeal: "Ovqat qo'shish",
      remove: "O'chirish",
      nutritionSummary: "Ovqatlanish xulosasi",
      totalCalories: "Jami kaloriyalar",
      protein: "Oqsil",
      carbs: "Uglevodlar",
      fats: "Yog'lar",
      exportPlan: "Rejani eksport qilish",
      printPlan: "Rejani chop etish",
    },
    addPlan: {
      title: "Rejangizga qo'shing",
      subtitle: "Haftalik rejangizga ovqatlarni toping va qo'shing",
      filterTitle: "Filtr variantlari",
      selectedFilters: "Tanlangan filtrlar",
      noFilters: "Filtrlar tanlanmagan",
      results: "natijalar",
      noResults: "Ovqatlar topilmadi. Filtrlarni o'zgartirib ko'ring.",
      getRecommendations: "AI tavsiyalarini olish",
      aiSuggestion: "Afzalliklaringizga asoslanib, biz tavsiya qilamiz:",
    },
    footer: {
      tagline: "Sog'lom siz uchun shaxsiy ovqatlanish",
      quickLinks: "Tez havolalar",
      resources: "Resurslar",
      helpCenter: "Yordam markazi",
      privacyPolicy: "Maxfiylik siyosati",
      terms: "Xizmat ko'rsatish shartlari",
      faq: "FAQ",
      community: "Jamoa",
      followUs: "Bizni kuzatib boring",
      newsletter: "Axborot byulleteni",
      newsletterText: "Haftalik ovqatlanish maslahatlari va retseptlarni olish uchun obuna bo'ling",
      emailPlaceholder: "Emailingizni kiriting",
      subscribe: "Obuna bo'lish",
      copyright: "© 2025 Rizq AI",
      allRightsReserved: "Barcha huquqlar himoyalangan",
    },
    resources: {
      title: "Resurslar",
      subtitle: "Rizq AI haqida bilishingiz kerak bo'lgan hamma narsa",
      helpCenter: "Yordam markazi",
      helpDescription: "Umumiy savollarga javoblarni toping",
      faq: "FAQ",
      faqDescription: "Tez-tez so'raladigan savollar",
      community: "Jamoa",
      communityDescription: "Salomatlik ixlosmandlari jamoasiga qo'shiling",
      privacy: "Maxfiylik siyosati",
      privacyDescription: "Ma'lumotlaringizni qanday himoya qilamiz",
      terms: "Xizmat ko'rsatish shartlari",
      termsDescription: "Bizning shartlar va qoidalarimiz",
    },
    faq: {
      title: "Tez-tez so'raladigan savollar",
      question1: "Rizq AI qanday qilib shaxsiy ovqatlanish rejalarini yaratadi?",
      answer1: "Rizq AI maxsus tavsiyalar yaratish uchun sog'liq maqsadlaringiz, ovqatlanish afzalliklari va holatlaringizni tahlil qilish uchun ilg'or algoritmlardan foydalanadi.",
      question2: "Ilova ma'lum sog'liq holatlari uchun mos keladimi?",
      answer2: "Ha! Biz diabet, yurak kasalliklari, yuqori qon bosimi va boshqa holatlar uchun maxsus ovqatlanish rejalarini taklif qilamiz.",
      question3: "Retseptlarni sozlash mumkinmi?",
      answer3: "Albatta! Siz ingredientlarni, porsiyalarni o'zgartirishingiz va sevimli variantlaringizni saqlashingiz mumkin.",
      question4: "Xizmat bepulmi?",
      answer4: "Biz cheklangan xususiyatlar bilan bepul asosiy rejani taklif qilamiz. Premium rejalar ilg'or AI tavsiyalari va cheksiz ovqatlanish rejalarini ochadi.",
      question5: "Taraqqiyotimni qanday kuzatishim mumkin?",
      answer5: "Profil sahifangiz vaqt o'tishi bilan ozuqa iste'molingiz, maqsad taraqqiyoti va sog'liq ko'rsatkichlarini ko'rsatuvchi batafsil tahlillarni o'z ichiga oladi.",
    },
    auth: {
      loginTitle: "Xush kelibsiz",
      loginSubtitle: "Hisobingizga kiring",
      signupTitle: "Hisob yaratish",
      signupSubtitle: "Bugun Rizq AI ga qo'shiling",
      forgotPasswordTitle: "Parolni tiklash",
      forgotPasswordSubtitle: "Parolingizni tiklash uchun emailingizni kiriting",
      email: "Elektron pochta",
      password: "Parol",
      confirmPassword: "Parolni tasdiqlang",
      firstName: "Ism",
      lastName: "Familiya",
      login: "Kirish",
      signup: "Ro'yxatdan o'tish",
      forgotPassword: "Parolni unutdingizmi?",
      resetPassword: "Parolni tiklash",
      backToLogin: "Kirish sahifasiga qaytish",
      noAccount: "Hisobingiz yo'qmi?",
      haveAccount: "Allaqachon hisobingiz bormi?",
      rememberMe: "Meni eslab qol",
      orContinueWith: "Yoki davom eting",
      google: "Google",
      facebook: "Facebook",
      apple: "Apple",
    },
    common: {
      loading: "Yuklanmoqda...",
      error: "Xato",
      success: "Muvaffaqiyat",
      cancel: "Bekor qilish",
      save: "Saqlash",
      edit: "Tahrirlash",
      delete: "O'chirish",
      confirm: "Tasdiqlash",
      close: "Yopish",
      search: "Qidirish",
      filter: "Filtr",
      sort: "Saralash",
      viewAll: "Hammasini ko'rish",
      learnMore: "Ko'proq o'rganish",
      getStarted: "Boshlash",
      back: "Orqaga",
      next: "Keyingi",
      previous: "Oldingi",
      submit: "Yuborish",
    },
    notifications: {
      mealAdded: "Ovqat rejangizga qo'shildi",
      mealRemoved: "Ovqat rejangizdan o'chirildi",
      planSaved: "Ovqatlanish rejasi muvaffaqiyatli saqlandi",
      profileUpdated: "Profil muvaffaqiyatli yangilandi",
      messageSent: "Xabar muvaffaqiyatli yuborildi",
      subscribed: "Axborot byulleteniga muvaffaqiyatli obuna bo'ldingiz",
      error: "Nimadir noto'g'ri ketdi. Iltimos, qayta urinib ko'ring.",
    },
  },
};

export function getTranslations(language: Language): Translations {
  return translations[language];
}
