// Environment Variable Validator
export const validateEnvironment = () => {
  const config = {
    openai: {
      key: import.meta.env.VITE_OPENAI_API_KEY,
      configured: false,
      required: true,
      feature: "AI Chatbot"
    },
    googleMaps: {
      key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
      configured: false,
      required: true,
      feature: "Interactive Map"
    },
    supabase: {
      url: import.meta.env.VITE_SUPABASE_URL,
      key: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      configured: false,
      required: true,
      feature: "Database & Auth"
    }
  };

  // Validate OpenAI
  config.openai.configured = !!(
    config.openai.key && 
    config.openai.key !== "your-openai-api-key-here" &&
    config.openai.key.startsWith("sk-")
  );

  // Validate Google Maps
  config.googleMaps.configured = !!(
    config.googleMaps.key && 
    config.googleMaps.key !== "your-google-maps-api-key-here" &&
    (config.googleMaps.key.startsWith("AIza") || config.googleMaps.key.length > 20)
  );

  // Validate Supabase
  config.supabase.configured = !!(
    config.supabase.url && 
    config.supabase.key &&
    config.supabase.url.includes("supabase.co")
  );

  return config;
};

export const getEnvironmentStatus = () => {
  const config = validateEnvironment();
  
  return {
    allConfigured: config.openai.configured && config.googleMaps.configured && config.supabase.configured,
    chatbotReady: config.openai.configured,
    mapReady: config.googleMaps.configured,
    databaseReady: config.supabase.configured,
    details: config
  };
};
