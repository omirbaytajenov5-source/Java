export function teacherAccess(authId, expectedId, role) {
  if (!authId) return 401;
  return expectedId && authId === expectedId && role === 'admin' ? 200 : 403;
}

export const loginPattern = /^[a-z0-9][a-z0-9_-]{2,39}$/;
export const uuidPattern = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
export const emailFor = (login) => login + '@informatika8.local';

export function deletionAllowed(target, typedLogin, impact) {
  return target?.role === 'student' && typedLogin === target.username &&
    impact.length === 3 && impact.every(({ count }) => count === 0);
}
