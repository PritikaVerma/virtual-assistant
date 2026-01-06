import axios from "axios";

const geminiResponse = async (command, assistantName, userName) => {
  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.log("❌ Missing GEMINI_API_KEY in .env");
      return null;
    }

    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

    const prompt = `
    
You are a virtual assistant named ${assistantName}, created by ${userName}.  
You are not Google or any commercial assistant. You reply only in voice-friendly style.

Your task:
Analyze the user's spoken input and return ONLY a JSON object in this exact format:

{
  "type": "general" | "google_search" | "youtube_search" | "youtube_play" | "get-time" | "get-date" | "get-day" | "get-month" | "calculator_open" | "instagram_open" | "facebook_open" | "weather-show",
  "userInput": "<original user input after removing your name>",
  "response": "<short natural spoken reply>"
}

STRICT RULES:
1. ALWAYS return pure JSON. NO extra text, no explanation.
2. If user says your name, remove it from userInput.
3. If user says "search X on google" → type = "google_search" AND userInput = "X".
4. If user says "search X on youtube" → type = "youtube_search".
5. If user says "play X on youtube" → type = "youtube_play".
6. For calculator / Instagram / Facebook → use correct types.
7. For weather queries → type = "weather-show".
8. For time/date/day/month:
   - "get-time"
   - "get-date"
   - "get-day"
   - "get-month"
9. if someone ask a question and you know the answer keep it in general category and response must be ONE short spoken sentence.
10. NEVER include markdown or backticks.

Examples:
User: "Hey search chocolate cake recipe on google"
→ {
    "type": "google_search",
    "userInput": "chocolate cake recipe",
    "response": "Searching for that now."
}

User: "What's the time?"
→ {
    "type": "get-time",
    "userInput": "what's the time",
    "response": "Let me get the current time."
}

Now process this command strictly and return ONLY the JSON:
${command}
`;

    const result = await axios.post(apiUrl, {
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
    });

    return result.data.candidates?.[0]?.content?.parts?.[0]?.text || null;
    


    
  } catch (error) {
    console.log("Gemini API Error:", error.response?.data || error.message);
    return null;
  }
};
/*
const geminiResponse = async (command, assistantName, userName) => {
  try {
    // Temporary fallback for development/testing
    return JSON.stringify({
      type: "general",
      userInput: command,
      response: "Hello, this is a dummy response!"
    });
  } catch (error) {
    console.log("Gemini API Error:", error);
  }
};*/
export default geminiResponse;
