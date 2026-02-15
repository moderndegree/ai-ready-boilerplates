// Bootstrap pattern for Module Federation
// This file is the entry point and dynamically imports the actual app
// This allows MF to load shared dependencies before the app code executes

import('./bootstrap').catch((err) => {
  console.error('Failed to load bootstrap:', err);
});
