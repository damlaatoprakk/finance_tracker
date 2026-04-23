import { app } from './app.js';
import { env } from './config/env.js';

console.log('SERVER BAŞLADI');
console.log('ENV:', env);

app.listen(env.PORT, () => {
  console.log(`Server running on http://localhost:${env.PORT}`);
});