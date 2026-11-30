const lessonLoaders = {
  1: () => import('./lesson1.js'),
  2: () => import('./lesson2.js'),
  3: () => import('./lesson3.js'),
  4: () => import('./lesson4.js'),
  5: () => import('./lesson5.js'),
  6: () => import('./lesson6.js'),
  7: () => import('./lesson7.js'),
  8: () => import('./lesson8.js'),
  9: () => import('./lesson9.js'),
  10: () => import('./lesson10.js'),
  11: () => import('./lesson11.js'),
  12: () => import('./lesson12.js'),
  13: () => import('./lesson13.js'),
  14: () => import('./lesson14.js'),
  15: () => import('./lesson15.js'),
  16: () => import('./lesson16.js'),
  17: () => import('./lesson17.js'),
  18: () => import('./lesson18.js'),
  19: () => import('./lesson19.js'),
  20: () => import('./lesson20.js'),
  21: () => import('./lesson21.js'),
};

const cache = new Map();

export async function loadLesson(id) {
  const numId = Number(id);
  if (cache.has(numId)) return cache.get(numId);
  const loader = lessonLoaders[numId];
  if (!loader) throw new Error(`Mavzu #${id} topilmadi`);
  const mod = await loader();
  cache.set(numId, mod.default);
  return mod.default;
}
