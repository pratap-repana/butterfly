// api/ai.js
export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ reply: 'I didn’t catch that. Please speak again.' });
  }

  try {
    // Call the real OpenAI API
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',   // cheapest, fastest
        messages: [
          {
            role: 'system',
            content: `You are Butterfly, a warm, female AI mentor like Jarvis. Speak concisely, caringly, and call the user Pratap unless told otherwise. Help with productivity, reminders, and personal growth.`
          },
          { role: 'user', content: message }
        ],
        temperature: 0.7,
        max_tokens: 200
      })
    });

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "I'm processing that.";
    
    return res.status(200).json({ reply });
  } catch (error) {
    console.error('OpenAI error:', error);
    return res.status(500).json({ reply: 'My brain is momentarily offline. Please try again.' });
  }
}
