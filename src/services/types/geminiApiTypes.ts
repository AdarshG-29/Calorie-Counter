export type partType = {
    parts: {
        text: string;
        thought?: boolean;
        thoughtSignature?: string;
    }[];
    role?: string;
};

export type GeminiRequestType = {
    contents: partType[],
    systemInstruction?: partType;
    generationConfig?: {
        responseMimeType: 'application/json';
        responseSchema: object;
        temperature?: number;
    }
};

export type GeminiResponseType = {
    candidates: ({ content: partType } & {
        finishReason?: string;
        index?: number;
    })[];
}

export type ParsedGeminiResultType = {
    items: {
        name: string;
        calories: number | null;
        protein: number | null;
        fibre: number | null;
    }[];
}