import { loadEnv } from '../infrastructure/config/env.js';
import { createApp } from './app.js';

const env = loadEnv();

createApp().listen(env.PORT, (error) => {
  if (error) throw error;
  console.log(`API disponível em http://localhost:${env.PORT}/api`);
});
