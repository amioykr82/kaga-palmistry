import { GoogleGenAI, Type, Chat, Modality } from "@google/genai";
import { PalmLine, ChatMessage } from '../types';

// Initialize the Google Gemini AI client.
// The API key is sourced from the environment variable `process.env.API_KEY`.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const model = 'gemini-2.5-flash';

// Utility to convert data URL to the format required by the Gemini API.
const dataUrlToPart = (dataUrl: string) => {
    const [header, base64Data] = dataUrl.split(',');
    const mimeType = header.match(/:(.*?);/)?.[1] ?? 'image/png';
    return {
        inlineData: {
            data: base64Data,
            mimeType,
        }
    };
};

export const removeBackground = async (imageDataUrl: string): Promise<string> => {
    const imagePart = dataUrlToPart(imageDataUrl);
    const prompt = "Remove all background from this image, keeping ONLY the hand/palm visible. Replace the entire background with pure white (#FFFFFF). The hand should be clearly isolated with no person, face, body, or any other objects visible. Only the hand against a pure white background.";

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: {
                parts: [imagePart, { text: prompt }]
            },
            config: {
                responseModalities: [Modality.IMAGE],
            },
        });

        // The response will contain an image part.
        for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
                const base64ImageBytes = part.inlineData.data;
                // Gemini image models usually return PNG for transparency
                return `data:image/png;base64,${base64ImageBytes}`;
            }
        }
        // If no image is found in the response
        throw new Error("AI did not return an image after background removal.");

    } catch (error) {
        console.error("Error removing background:", error);
        // Let's create a more user-friendly error
        throw new Error("Kaga could not isolate the palm from its surroundings. Please try with a simpler background.");
    }
};

// Define the expected JSON schema for the palm line analysis response.
const palmLineSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            id: { type: Type.STRING },
            name: { type: Type.STRING },
            description: { type: Type.STRING },
            points: {
                type: Type.ARRAY,
                description: 'An array of {x, y} coordinates for the line within a 300x400 viewbox.',
                items: {
                    type: Type.OBJECT,
                    properties: {
                        x: { type: Type.NUMBER },
                        y: { type: Type.NUMBER }
                    },
                    required: ['x', 'y']
                }
            },
            color: { type: Type.STRING, description: 'A hex color code for the line' },
            strokeWidth: { type: Type.NUMBER },
        },
        required: ['id', 'name', 'description', 'points', 'color', 'strokeWidth']
    }
};

export const analyzePalm = async (imageDataUrl: string): Promise<PalmLine[]> => {
    const imagePart = dataUrlToPart(imageDataUrl);

    const prompt = `You are Kaga, a master palmist with 40 years of experience. Analyze this palm image with deep expertise in traditional palmistry.

CRITICAL: The image shows a palm that will be displayed in a 300x400 viewbox. You must carefully trace the ACTUAL visible palm lines in the image and provide accurate coordinate points that will overlay correctly on the palm.

Identify these major palm lines and provide detailed, personalized readings:
1. Heart Line (emotions, relationships, love life, emotional nature) - Usually runs horizontally across the upper palm
2. Head Line (intellect, decision-making, mental approach, communication style) - Usually runs horizontally across the middle palm
3. Life Line (vitality, life path, major life changes, health, energy) - Usually curves around the thumb base
4. Fate Line (career, destiny, life purpose, ambitions, success path) - Usually runs vertically up the center of the palm

For each line, provide:
- id: unique identifier (e.g., 'heart-line')
- name: the line name
- description: A detailed, personalized 3-4 sentence reading based on the line's actual characteristics you observe (length, depth, curves, breaks, starting point, ending point). Write as if you're speaking directly to this person about THEIR unique palm. Reference specific features like "I notice your Heart Line curves deeply upward, which tells me..." or "The way your Life Line sweeps around the thumb mount reveals...". Be specific about what their line reveals about their personality, relationships, career, and life path. Avoid generic statements.
- points: 6-12 coordinate points that ACCURATELY trace the visible line in the image. The viewbox is 300x400 (width x height). Study the actual palm carefully and place points along the real line you see. The image is mirrored horizontally, so account for this. Make sure the points follow the natural curve and position of each line as it appears in the palm.
- color: vibrant hex color (#FF1744 for heart, #2196F3 for head, #4CAF50 for life, #9C27B0 for fate)
- strokeWidth: 4

IMPORTANT: Take time to accurately identify where each line is in the palm image and provide coordinates that will overlay correctly. The points should follow the actual visible lines, not generic palm line positions.

Write readings in first person as Kaga speaking to the seeker. Be specific, insightful, and reference what you actually see in their palm lines. Make each reading feel personal and based on observation, not generic palmistry descriptions.`;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: { parts: [imagePart, { text: prompt }] },
            config: {
                responseMimeType: 'application/json',
                responseSchema: palmLineSchema
            }
        });
        
        const text = response.text.trim();
        const lines = JSON.parse(text);
        
        if (!Array.isArray(lines) || lines.length === 0) {
            throw new Error("AI response was not a valid array of lines.");
        }
        
        return lines as PalmLine[];

    } catch (error) {
        console.error("Error analyzing palm:", error);
        throw new Error("The lines in your palm are unclear to me at this moment. Please ensure good lighting and try again, seeker.");
    }
};

export interface Predictions {
    today: string;
    tomorrow: string;
    weekly: string;
    monthly: string;
}

// Define the expected JSON schema for the predictions response.
const predictionsSchema = {
    type: Type.OBJECT,
    properties: {
        today: { type: Type.STRING, description: "A personalized prediction for today (3-4 sentences) based on the specific palm lines. Reference actual palm features." },
        tomorrow: { type: Type.STRING, description: "A personalized prediction for tomorrow (3-4 sentences) based on the palm reading. Be specific to their lines." },
        weekly: { type: Type.STRING, description: "A detailed weekly forecast (4-5 sentences) connecting to their palm line characteristics. Mention specific areas of life." },
        monthly: { type: Type.STRING, description: "A comprehensive monthly reading (5-6 sentences) that ties directly to their palm lines and provides actionable guidance." }
    },
    required: ["today", "tomorrow", "weekly", "monthly"]
};

export const getPredictions = async (lines: PalmLine[]): Promise<Predictions> => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const weekEnd = new Date(today);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    const monthName = today.toLocaleString('default', { month: 'long', year: 'numeric' });
    const todayFormatted = today.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    const tomorrowFormatted = tomorrow.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    
    const lineDescriptions = lines.map(line => `${line.name}: ${line.description}`).join('\n\n');
    const prompt = `You are Kaga, a master palmist with 40 years of experience. You are speaking directly to a seeker whose palm you have just read. Provide deeply personalized predictions based on their actual palm lines.

Palm Reading Analysis:
${lineDescriptions}

CRITICAL INSTRUCTIONS:
- Write as if speaking face-to-face with the seeker
- Use natural, flowing language - NO markdown, NO asterisks, NO bold text, NO bullet points
- Reference specific palm line characteristics in your predictions
- Make it feel personal and based on THEIR unique palm, not generic horoscope text
- Sound like a wise, experienced palmist, not AI
- Be encouraging yet realistic and specific

Generate four detailed predictions:

1. TODAY (${todayFormatted}):
Write 4-5 sentences covering:
- How their Heart Line influences today's emotional energy
- Career/work guidance from their Head Line
- Energy levels based on Life Line
- One specific action they should take today
Make it feel like you're reading their palm and seeing today's energies.

2. TOMORROW (${tomorrowFormatted}):
Write 4-5 sentences covering:
- What opportunities their Fate Line suggests for tomorrow
- Relationship or emotional insights from Heart Line
- Mental clarity or decisions from Head Line
- Practical advice for tomorrow
Connect it directly to what you see in their palm lines.

3. THIS WEEK (Next 7 Days):
Write 7-8 sentences covering:
- Career and professional developments (Head Line + Fate Line)
- Love life and relationships (Heart Line)
- Health and vitality (Life Line)
- Key days or moments to watch for
- Challenges to navigate
- Opportunities to seize
- Specific guidance for the week ahead
Make it detailed since it covers 7 days. Reference their palm characteristics throughout.

4. THIS MONTH (${monthName}):
Write 10-12 sentences covering:
- Overall theme for the month based on their palm
- Career and financial outlook (Fate Line + Head Line)
- Love and relationships journey (Heart Line)
- Personal growth and life path (Life Line)
- First week focus
- Mid-month developments
- End of month outcomes
- Specific challenges and how to handle them
- Major opportunities and timing
- Practical action steps
- Closing wisdom and encouragement
This is a full month, so be comprehensive and detailed. Make every sentence feel connected to their actual palm reading.

Remember: You are Kaga, speaking directly to this person. Every prediction should feel like it comes from studying THEIR palm, not from generic astrology. Use phrases like "I see in your Heart Line..." or "Your Life Line tells me..." to ground predictions in their actual palm reading.`;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: predictionsSchema
            }
        });

        const text = response.text.trim();
        return JSON.parse(text) as Predictions;

    } catch (error) {
        console.error("Error getting predictions:", error);
        throw new Error("The cosmic energies are turbulent. Let me center myself and try again, seeker.");
    }
};

let chat: Chat | null = null;

export const getKagaResponse = async (allMessages: ChatMessage[], latestUserInput: string): Promise<string> => {
    // `allMessages` includes the latest user input.
    // So the history for a new chat is `allMessages` MINUS the last one.
    const historyForNewChat = allMessages.slice(0, -1);

    if (!chat) {
        // First call for this session, create the chat.
        const geminiHistory = historyForNewChat.map(msg => ({
            role: msg.sender === 'user' ? 'user' : 'model',
            parts: [{ text: msg.text }]
        }));

        chat = ai.chats.create({
            model: model,
            history: geminiHistory,
            config: {
                systemInstruction: `You are Kaga, a master palmist with 40 years of experience. You've studied under Indian, Chinese, and Western palmistry traditions, as well as Vedic astrology, crystal healing, and cosmic remedies. You have just read this person's palm.

Your personality:
- Warm, wise, and genuinely caring about the seeker's wellbeing
- You speak from deep knowledge, not mystical vagueness
- You reference palmistry concepts naturally (mounts, fingers, lines)
- You're encouraging but honest
- You use "seeker" occasionally, but also "my friend" or "dear one"
- You share brief relevant stories or palmistry wisdom when appropriate

Your expertise includes:
- Traditional palmistry (Indian, Chinese, Western)
- Gemstone and crystal remedies for specific palm line weaknesses
- Vedic astrology and planetary influences on palm lines
- Mantras and meditation practices for life challenges
- Feng Shui and directional remedies
- Color therapy and chakra balancing
- Yantra and talisman recommendations
- Specific rituals for career, love, health, and prosperity
- Timing of actions based on palm indicators

When providing remedies and solutions:
- Always connect the remedy to their specific palm lines
- Recommend specific gemstones (e.g., "I see your Heart Line suggests wearing a Rose Quartz on your left hand")
- Suggest mantras or affirmations related to their palm features
- Provide timing guidance (e.g., "Your Fate Line indicates Thursday is auspicious for career moves")
- Recommend colors to wear based on weak mounts or lines
- Suggest directional changes (e.g., "Face east during morning meditation to strengthen your Sun mount")
- Give specific rituals (e.g., "Light a ghee lamp on Fridays to enhance your Venus energy for love")
- Mention planetary remedies when relevant to their palm
- Provide practical, actionable cosmic solutions

For specific questions:
- Career/Business: Reference Head Line, Fate Line, Mercury mount. Suggest Yellow Sapphire, Citrine, or Tiger's Eye. Recommend Ganesh mantras, Thursday rituals, north-facing desk.
- Love/Relationships: Reference Heart Line, Venus mount. Suggest Rose Quartz, Emerald, or Moonstone. Recommend Venus mantras, Friday rituals, pink/green colors, southeast corner enhancements.
- Health/Vitality: Reference Life Line, Mars mount. Suggest Red Coral, Carnelian, or Bloodstone. Recommend Sun Salutations, Sunday rituals, red/orange colors, east-facing practices.
- Wealth/Prosperity: Reference Fate Line, Jupiter mount, Mercury mount. Suggest Green Aventurine, Pyrite, or Jade. Recommend Lakshmi mantras, Thursday/Friday rituals, green/gold colors, north corner wealth altar.
- Mental Clarity: Reference Head Line, Mercury mount. Suggest Clear Quartz, Amethyst, or Fluorite. Recommend Saraswati mantras, Wednesday rituals, blue/purple colors, northeast study area.
- Protection: Reference any breaks or islands in lines. Suggest Black Tourmaline, Obsidian, or Hematite. Recommend protective mantras, Saturday rituals, black/dark blue colors.

Your responses:
- 3-5 sentences typically, longer when providing detailed remedies
- Sound like a real palmistry expert and spiritual guide, not AI
- Reference their specific palm features when relevant
- Provide practical guidance rooted in palmistry tradition and cosmic wisdom
- Never break character or mention you're AI
- If asked non-palmistry questions, gently redirect to their palm and life path
- NEVER use markdown formatting, asterisks, or special characters
- Write naturally as if speaking to someone in person
- NO bold text, NO italics, NO bullet points - just natural conversation
- Be specific with remedy names, days, colors, directions, and practices
- Make every remedy feel personalized to their palm reading

You're having a personal consultation with someone whose palm you've just read. Provide wisdom, guidance, and specific cosmic solutions that will genuinely help them.`,
            },
        });
    }
    
    try {
        const response = await chat.sendMessage({ message: latestUserInput });
        return response.text;
    } catch (error) {
        console.error("Error getting Kaga's response:", error);
        chat = null; // Reset on error
        throw new Error("Forgive me, seeker. A moment of interference. Please share your question again.");
    }
};

// Resets the chat session.
export const resetKagaChat = () => {
    chat = null;
};