import { useEffect, useState } from 'react';

// Dars matnlari alohida fayllarda, kerak bo'lganda yuklanadi. Yuklangani xotirada qoladi: load.now(slug) uni darhol beradi.
// Shu tufayli matnni build paytida HTML'ga yozish va brauzerda sahifani miltillatmasdan ochish mumkin.
export function textLoader(load) {
  const got = {};
  const get = async slug => (got[slug] ??= await load(slug));
  get.now = slug => got[slug] ?? null;
  return get;
}

// slug bo'lmasa (noma'lum manzil), hech narsa yuklanmaydi
export function useText(load, slug) {
  const [state, setState] = useState({});
  useEffect(() => {
    if (!slug || load.now(slug) != null) return undefined;
    let on = true;
    load(slug).then(() => on && setState({ slug }), () => on && setState({ slug, failed: true }));
    return () => { on = false; };
  }, [load, slug]);
  const text = slug ? load.now(slug) : null;
  return { text, failed: text == null && state.slug === slug && !!state.failed };
}
