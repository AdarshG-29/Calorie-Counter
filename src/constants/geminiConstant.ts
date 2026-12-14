export const REQUEST_PROMPT = 'You are a nutrition estimator. Each line is a SEPARATE food item. Estimate typical calories, protein (g) and fibre (g) per item. Never add commentary.';

export const NUTRITION_SCHEMA = {
    type: 'OBJECT',
    properties: {
        items: {
            type: 'ARRAY',
            items: {
                type: 'OBJECT',
                properties: {
                    name: { type: 'STRING' },
                    calories: { type: 'NUMBER', nullable: true },
                    protein: { type: 'NUMBER', nullable: true },  // grams
                    fibre: { type: 'NUMBER', nullable: true },    // grams
                },
                required: ['name', 'calories', 'protein', 'fibre'],
            },
        },
    },
    required: ['items'],
};
