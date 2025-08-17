import { dbConnect } from '../../../lib/db';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';
import { signToken, setAuthCookie } from '../../../utils/auth';

export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end();
  await dbConnect();
  const { email, password } = req.body || {};
  if(!email||!password) return res.status(400).json({message:'Missing'});

  // Ensure admin exists
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPass = process.env.ADMIN_PASSWORD || '123456';
  let admin = await User.findOne({ email: adminEmail });
  if(!admin){
    const hashed = await bcrypt.hash(adminPass, 10);
    await User.create({ name: 'Admin', email: adminEmail, password: hashed, isAdmin: true });
  }

  const user = await User.findOne({ email });
  if(!user) return res.status(400).json({message:'Invalid credentials'});
  const ok = await bcrypt.compare(password, user.password);
  if(!ok) return res.status(400).json({message:'Invalid credentials'});

  const token = signToken({ id: user._id, email: user.email, isAdmin: user.isAdmin });
  setAuthCookie(res, token);
  res.json({ ok: true });
}
