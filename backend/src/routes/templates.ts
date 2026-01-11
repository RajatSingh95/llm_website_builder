import { Router } from 'express';
import { templates } from '../services/templateStore.js';

export const templateRoutes = Router();

// GET /api/templates - List all templates
templateRoutes.get('/', (req, res) => {
  const templateList = templates.map(({ code, ...meta }) => meta);
  res.json({
    success: true,
    data: templateList,
  });
});

// GET /api/templates/:id - Get single template with code
templateRoutes.get('/:id', (req, res) => {
  const template = templates.find((t) => t.id === req.params.id);
  
  if (!template) {
    return res.status(404).json({
      success: false,
      message: 'Template not found',
    });
  }
  
  res.json({
    success: true,
    data: template,
  });
});
