import express from 'express';
import fs from 'fs';
import OpenAI from 'openai';


const app = express();
app.use(express.json());


const client = new OpenAI({
apiKey: process.env.OPENAI_API_KEY
});


const systemPrompt = fs.readFileSync('model_prompt.txt', 'utf-8');


app.post('/chat', async (req, res) => {
const { message } = req.body;


try {
const response = await client.chat.completions.create({
model: 'gpt-4o-mini',
messages: [
{ role: 'system', content: systemPrompt },
{ role: 'user', content: message }
]
});


res.json({ reply: response.choices[0].message.content });
} catch (error) {
console.error(error);
res.status(500).json({ error: 'AI response failed' });
}
});


app.listen(3000, () => {
console.log('Web3 AI Support Bot running on http://localhost:3000');
});