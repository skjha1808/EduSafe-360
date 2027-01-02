const analyzeImage = async (imageBase64) => {
    const formData = new FormData();
    formData.append('image_base64', imageBase64);

    const credentials = Buffer.from(
        `${process.env.IMAGGA_API_KEY}:${process.env.IMAGGA_API_SECRET}`
    ).toString('base64');

    const response = await fetch('https://api.imagga.com/v2/tags', {
        method: 'POST',
        headers: {
            Authorization: `Basic ${credentials}`
        },
        body: formData
    });

    const data = await response.json();

    return { response, data };
};

module.exports = { analyzeImage };