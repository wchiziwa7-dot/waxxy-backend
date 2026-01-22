// Test endpoint - api/index.js
// Visit /api to test if the API is working

module.exports = (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.status(200).json({ 
    success: true, 
    message: 'Waxxy Backend is working!',
    endpoints: {
      chat: '/api/chat (POST)',
      test: '/api (GET)'
    }
  });
};
