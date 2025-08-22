const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api', limiter);

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Node.js API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Skills API endpoint
app.get('/api/skills', (req, res) => {
  const skills = {
    frontend: [
      { name: 'React/Next.js' },
      { name: 'TypeScript' },
      { name: 'JavaScript (ES6+)' },
      { name: 'HTML5/CSS3' }
    ],
    backend: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'API Development' },
      { name: 'Database Design' }
    ],
    tools: [
      { name: 'Git/GitHub' },
      { name: 'Docker' },
      { name: 'AWS' },
      { name: 'CI/CD' }
    ]
  };

  res.json({
    success: true,
    data: skills,
    message: 'Skills data retrieved successfully'
  });
});

// Projects API endpoint
app.get('/api/projects', (req, res) => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce API',
      description: 'Full-stack e-commerce platform with Node.js backend',
      technologies: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
      status: 'completed',
      featured: true
    },
    {
      id: 2,
      title: 'Real-Time Chat API',
      description: 'WebSocket-based chat application with user authentication',
      technologies: ['Node.js', 'Socket.io', 'Redis', 'PostgreSQL'],
      status: 'completed',
      featured: true
    }
  ];
  
  res.json({
    success: true,
    data: projects,
    count: projects.length,
    message: 'Projects retrieved successfully'
  });
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  
  // Basic validation
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required'
    });
  }
  
  // Here you would typically save to database or send email
  console.log('Contact form submission:', { name, email, message });
  
  res.json({
    success: true,
    message: 'Message received successfully! I will get back to you soon.',
    data: { name, email, timestamp: new Date().toISOString() }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Node.js API server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`💼 Skills API: http://localhost:${PORT}/api/skills`);
  console.log(`🔗 Projects API: http://localhost:${PORT}/api/projects`);
});

module.exports = app;
