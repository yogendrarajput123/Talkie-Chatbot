const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = `${
  import.meta.env.VITE_GEMINI_API_URL
}?key=${GEMINI_API_KEY}`;

// pss this function to app.js - handleSendMessage - botMessage
export const generateContent = async (message) => {
  if (!GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not defined : ");
  }

  try {
    const response = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: message,
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.log("API Error response", errorText);
      throw new Error(
        `HTTPS error! status: ${response.status} - ${errorText}}`
      );
    }

    const data = await response.json();
    if (!data || !data.candidates || data.candidates.lenght === 0) {
      throw new Error("No Candidates found in the response");
    }

    return data.candidates[0].content.parts[0].text;
  } catch (error) {
    console.log("Error Generating cintent", error);
    throw error;
  }
};
