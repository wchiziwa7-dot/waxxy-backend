// Waxxy Chat API - Vercel Serverless Function
// File: api/chat.js

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Handle GET request (for testing)
  if (req.method === 'GET') {
    return res.status(200).json({ 
      success: true, 
      message: 'Waxxy API is running! Use POST to chat.' 
    });
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Use POST method' });
  }

  try {
    const { messages } = req.body || {};
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ success: false, error: 'Messages required' });
    }

    const lastMessage = messages[messages.length - 1];
    const question = (lastMessage?.content || '').toLowerCase();
    
    // Generate response
    const response = getResponse(question);
    
    return res.status(200).json({ success: true, message: response });
    
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ success: false, error: 'Server error' });
  }
};

function getResponse(q) {
  // Greetings
  if (q.match(/^(hi|hello|hey|good)/i)) {
    return "Hello! 👋 I'm Waxxy, Wanangwa's AI assistant. I can tell you about her work in data analysis, M&E, MentorMe, or Green Innovation Network. What would you like to know?";
  }

  // About Wanangwa
  if (q.match(/who is|about wanangwa|what does wanangwa do|tell me about/i)) {
    return `**Wanangwa Ernest Chiziwa** is a Data Analyst, M&E Specialist, and Social Entrepreneur based in Malawi. 🇲🇼

She currently serves as:
• **ICT Specialist** at the Office of the President and Cabinet
• **Data Analyst** for the Malawi Education Reform Program (MERP) with the World Bank
• **Co-founder & Director** at Green Innovation Network (GIN)

She's also the creator of **MentorMe**, an EdTech platform connecting professionals with aspiring talent in Malawi.`;
  }

  // MentorMe
  if (q.match(/mentorme|mentor me|mentorship/i)) {
    return `**MentorMe** is Wanangwa's innovative EdTech platform! 🎓

It connects Malawi's aspiring professionals with experienced mentors through:
• AI-powered smart matching
• Goal tracking and progress monitoring
• Pathways to internships and career opportunities
• Corporate CSR integration

Visit wanangwa.com to learn more!`;
  }

  // Skills
  if (q.match(/skill|technical|abilities|tools/i)) {
    return `Wanangwa has diverse technical skills! 💻

**Data & Analytics:** Python, SQL, R, SPSS, STATA, Power BI, Excel
**M&E:** Impact evaluation, Theory of Change, Results-based management
**Development:** Web development, Database management, Dashboard creation
**Certifications:** M&E, Drone Technology, Remote Piloting`;
  }

  // GIN
  if (q.match(/gin|green innovation|climate|sustainable/i)) {
    return `**Green Innovation Network (GIN)** is a social enterprise co-founded by Wanangwa. 🌱

**Focus:** Climate resilience and sustainable development
**Impact:** 18 communities across Malawi
**Areas:** Clean energy, Agricultural technology, Climate adaptation

As Director of Business Technology & Innovation, she leads tech initiatives driving GIN's impact.`;
  }

  // Contact
  if (q.match(/contact|email|phone|reach|linkedin/i)) {
    return `You can reach Wanangwa at: 📬

📧 **Email:** hello@wanangwa.com
📱 **Phone:** +265 888 070 080
💼 **LinkedIn:** linkedin.com/in/wanangwa7

She's available for data analysis, M&E consulting, and EdTech projects!`;
  }

  // Education
  if (q.match(/education|degree|university|qualification/i)) {
    return `**Education:** 🎓
• BSc in Business Information Technology - University of Greenwich

**Certifications:**
• Monitoring & Evaluation (M&E)
• Drone Technology
• Remote Piloting`;
  }

  // Services
  if (q.match(/service|offer|help|hire|consult/i)) {
    return `Wanangwa offers: 🎯

**1. Data Analysis & Visualization**
Statistical analysis, dashboards, predictive modeling

**2. M&E Framework Design**
Theory of Change, results frameworks, impact measurement

**3. EdTech & Innovation Consulting**
Platform development, climate tech solutions

Contact: hello@wanangwa.com`;
  }

  // Experience
  if (q.match(/experience|work history|career|job/i)) {
    return `**Professional Experience:** 💼

• ICT Specialist - Office of the President and Cabinet (2024-Present)
• Data Analyst - MERP/World Bank (2022-Present)
• Co-founder - Green Innovation Network (2022-Present)
• Research Associate - University of Malawi (2018-2022)

**7+ years** of experience, **500+ schools** impacted!`;
  }

  // Thanks
  if (q.match(/thank|thanks|appreciate/i)) {
    return "You're welcome! 😊 Feel free to ask anything else about Wanangwa's work!";
  }

  // Default
  return `I can help you learn about Wanangwa! 😊

Try asking about:
• **Her work** - Data analysis, M&E, current roles
• **MentorMe** - Her EdTech mentorship platform
• **Green Innovation Network** - Climate resilience work
• **Skills** - Technical expertise
• **Contact info** - How to reach her

What would you like to know?`;
}
