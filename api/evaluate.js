import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metodo non consentito" });
  }

  const { domanda, risposta } = req.body;

  try {
    const valutazione = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "Sei un professore di storia. Devi valutare la risposta dello studente: se è corretta, parzialmente corretta o errata, e dare un breve feedback."
        },
        {
          role: "user",
          content: `Domanda: ${domanda}\nRisposta dello studente: ${risposta}`
        }
      ]
    });

    res.status(200).json({
      feedback: valutazione.choices[0].message.content
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Errore durante la valutazione" });
  }
}
