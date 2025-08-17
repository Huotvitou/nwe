import { dbConnect } from '../../../lib/db';
import User from '../../../models/User';
import bcrypt from 'bcryptjs';

export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).end();
  await dbConnect();
  const { name, email, password } = req.body || {};
  if(!name||!email||!password) return res.status(400).json({message:'Missing fields'});
  const exists = await User.findOne({ email });
  if(exists) return res.status(400).json({message:'Email already exists'});
  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  res.json({ ok: true, id: user._id });
}
