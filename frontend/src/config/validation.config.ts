export const VALIDATION_CONFIG = {
  feedback: {
    minLength: 10,
    maxLength: 2000,
    
   summary: {
      minLength: 5,
      maxLength: 200,
    },

    suggestedAction: {
      minLength: 5,
      maxLength: 300,
    },
},
} as const;