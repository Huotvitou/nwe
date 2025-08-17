import { dbConnect } from '../../../lib/db';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';
import { signToken, setAuthCookie } from '../../../utils/auth';

export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end();
  await dbConnect();
  const { email, password } = req.body || {};
  const admin = await User.findOne({ email, isAdmin: true });
  if(!admin) return res.status(400).json({message:'Not admin'});
  const ok = await bcrypt.compare(password, admin.password);
  if(!ok) return res.status(400).json({message:'Invalid'});
  const token = signToken({ id: admin._id, email: admin.email, isAdmin: true });
  setAuthCookie(res, token);
  res.json({ ok: true });
}
