import express from 'express';
import cors from 'cors';
import { pool } from './db/pool.js';

import profileRoutes from './routes/profile.routes.js';
import skillsRoutes from './routes/skills.routes.js';
import projectsRoutes from './routes/projects.routes.js';
import contactRoutes from './routes/contact.routes.js';
import { errorHandler } from './middleware/error.middleware.js';

const app = express();

app.use(cors());
app.use(express.json());

// serve the static files from the React app
// app.use(express.static('build'));

// app.get('/', (_, res) => {
//     res.sendFile('index.html', { root: 'build' });
// });

app.use('/api/skills', skillsRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/contact', contactRoutes);
// app.use('/api/chat', await import('./routes/chat.routes.js').then(mod => mod.default));

app.get('/health', (_, res) => {
    res.json({ status: 'ok' });
});

app.use(errorHandler);

export default app;
