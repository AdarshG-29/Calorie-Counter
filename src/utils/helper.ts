import { NUTRITION_SCHEMA, REQUEST_PROMPT } from "@/constants/geminiConstant";
import { FoodEntry } from "@/db/schema";
import { GeminiRequestType, GeminiResponseType, ParsedGeminiResultType } from "@/services/types/geminiApiTypes";

export const extractGeminiResponseText = (res: GeminiResponseType): string | null => {
        const parts = res?.candidates?.[0]?.content?.parts;
        if (!parts?.length) return null;
        const answerParts = parts.filter((part) => part?.text && !part.thought);
        return answerParts.length ? answerParts.map((part) => part.text).join('') : null;
};

export const geminiNutritionBreakdownRequestPayload = (entries: FoodEntry[]): GeminiRequestType => {
        const itemList = entries.map((item, i) => `${i + 1}. ${item.name}`).join('\n');
        return {
                systemInstruction: {
                        parts: [{ text: REQUEST_PROMPT }]
                },
                contents: [{ parts: [{ text: itemList }] }],
                generationConfig: {
                        responseMimeType: 'application/json',
                        responseSchema: NUTRITION_SCHEMA,
                        temperature: 0.2,
                },
        };
}

export const nutritionResultBreakdown = (res: GeminiResponseType | null): ParsedGeminiResultType => {
        const parsedResponse = res ? JSON.parse(extractGeminiResponseText(res) || 'null') : null;

        if (!parsedResponse || !parsedResponse.items) return { items: [] };

        return {
                items: parsedResponse.items.map((item: any) => ({
                        name: item.name ?? '',
                        calories: item.calories ?? null,
                        protein: item.protein ?? null,
                        fibre: item.fibre ?? null,
                }))
        };
}

export const mapResultToDbEntries = (geminiResult: ParsedGeminiResultType, entries: FoodEntry[]): FoodEntry[] => {
        return entries.map((entry) => {
                const matchedItem = geminiResult.items.find(item => item.name.toLowerCase() === entry.name.toLowerCase());
                return {
                        ...entry,
                        calories: matchedItem?.calories ?? entry.calories,
                        protein: matchedItem?.protein ?? entry.protein,
                        fibre: matchedItem?.fibre ?? entry.fibre,
                };
        })
}