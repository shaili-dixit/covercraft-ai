const API_KEY = import.meta.env.VITE_GROQ_API_KEY;

const API_URL = "https://api.groq.com/openai/v1/chat/completions";

export async function generateCoverLetter(data) {

    const prompt = `
You are an expert HR professional.

Write a professional ATS-friendly cover letter.

Candidate Name: ${data.name}

Job Role: ${data.role}

Target Company: ${data.company}

Skills:
${data.skills}

Job Description:
${data.description}

Instructions:

- Professional tone
- Around 300 words
- Mention the candidate's skills naturally
- Don't use placeholders
- Return ONLY the cover letter
`;

    const response = await fetch(API_URL, {

        method: "POST",

        headers: {

            "Content-Type": "application/json",

            "Authorization": `Bearer ${API_KEY}`

        },

        body: JSON.stringify({

            model: "llama-3.3-70b-versatile",

            messages: [

                {

                    role: "system",

                    content: "You are an expert cover letter writer."

                },

                {

                    role: "user",

                    content: prompt

                }

            ],

            temperature: 0.7,

            max_tokens: 700

        })

    });

    if (!response.ok) {

        const error = await response.text();

        console.log(error);

        throw new Error(error);

    }

    const result = await response.json();

    return result.choices[0].message.content;

}