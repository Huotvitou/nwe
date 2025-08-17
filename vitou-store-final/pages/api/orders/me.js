import { dbConnect } from '../../../lib/db';
import Order from '../../../models/Order';
import { getUserFromReq } from '../../../utils/auth';

export default async function handler(req,res){
  await dbConnect();
  const user = getUserFromReq(req);
  if(!user) return res.json([]);
  const list = await Order.find({ userId: user.id }).sort({createdAt:-1});
  res.json(list);
}
