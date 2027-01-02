const { analyzeImage } = require('../services/imageAnalysisService');

// Analyze uploaded image
const analyzeImageController = async (req, res) => {
    const { image_base64 } = req.body;

    if (!image_base64) {
        return res.status(400).json({
            error: 'image_base64 is required'
        });
    }

    if (!process.env.IMAGGA_API_KEY || !process.env.IMAGGA_API_SECRET) {
        return res.status(503).json({
            error: 'Image analysis service is not configured'
        });
    }

    try {
        const { response, data } = await analyzeImage(image_base64);

        if (!response.ok) {
            return res.status(response.status).json({
                error: data?.status?.text || 'Image analysis API error'
            });
        }

        return res.json(data);

    } catch (error) {
        console.error('Image analysis error:', error);

        return res.status(502).json({
            error: 'Could not reach image analysis service'
        });
    }
};

module.exports = { analyzeImageController };