import jwt from 'jsonwebtoken';
import cookie from 'cookie';
const JWT_SECRET = process.env.JWT_SECRET || 'vitoustore_secret_key';
export function signToken(payload){ return jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' }); }
export function setAuthCookie(res, token){
  res.setHeader('Set-Cookie', cookie.serialize('token', token, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax', path: '/', maxAge: 7*24*60*60
  }));
}
export function getUserFromReq(req){
  try {
    const cookies = cookie.parse(req.headers.cookie || '');
    if (!cookies.token) return null;
    return jwt.verify(cookies.token, JWT_SECRET);
  } catch(e){ return null; }
}
