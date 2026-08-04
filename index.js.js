const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json({ limit: '10mb' }));

// यहाँ हम अपनी Key नहीं लिखेंगे, इसे हम Render.com के डैशबोर्ड में डालेंगे
const REPLICATE_TOKEN = process.env.REPLICATE_API_TOKEN;
const MODEL_VERSION = "95f71e620583b4009ec35f6063b71597f74811a43a05f94b8e2251509a25b29b";

app.post('/remove-bg', async (req, res) => {
    try {
        const { image_base64 } = req.body;
        
        if (!REPLICATE_TOKEN) {
            return res.status(500).json({ error: "API Token not configured on server" });
        }

        const response = await axios.post('https://api.replicate.com/v1/predictions', {
            version: MODEL_VERSION,
            input: { image: image_base64 }
        }, {
            headers: {
                'Authorization': `Bearer ${REPLICATE_TOKEN}`,
                'Content-Type': 'application/json'
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error(error.response?.data || error.message);
        res.status(500).json({ error: error.message });
    }
});

app.get('/status/:id', async (req, res) => {
    try {
        const response = await axios.get(`https://api.replicate.com/v1/predictions/${req.params.id}`, {
            headers: { 'Authorization': `Bearer ${REPLICATE_TOKEN}` }
        });
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));