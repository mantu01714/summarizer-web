import axios from 'axios';

export default async function handler(req, res) {
  if (req.method !== 'POST')
    return res.status(405).json({ error: 'Method not allowed' });

  const { text, min_words = 50, max_words = 100 } = req.body;
  if (!text) return res.status(400).json({ error: 'No text provided.' });

  try {
    // ✅ Convert min_words and max_words to numbers
    const minLength = parseInt(min_words, 10);
    const maxLength = parseInt(max_words, 10);

    const response = await axios.post(
      'https://router.huggingface.co/hf-inference/models/google/pegasus-xsum',
      {
        inputs: text,
        parameters: { min_length: minLength, max_length: maxLength },
      },
      {
        headers: { Authorization: `Bearer ${process.env.HF_API_TOKEN}` },
      }
    );

    // ✅ Handle both array and object responses
    let summary = 'No summary generated.';
    if (Array.isArray(response.data) && response.data[0]?.summary_text) {
      summary = response.data[0].summary_text;
    } else if (response.data?.summary_text) {
      summary = response.data.summary_text;
    }

    res.status(200).json({ summary });
  } catch (error) {
    console.error('Summary API error:', error.response?.data || error.message);
    res
      .status(500)
      .json({ error: 'Error generating summary: ' + error.message });
  }
}
