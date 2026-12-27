import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App, { preload } from './App.jsx';

// Build paytida sahifani HTML matnga aylantiradi (seo.js chaqiradi)
export async function render(url) {
  await preload(url);
  return renderToString(<StaticRouter location={url}><App /></StaticRouter>);
}
