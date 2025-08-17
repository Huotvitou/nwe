import { dbConnect } from '../../lib/db';
import Order from '../../models/Order';
import { getUserFromReq } from '../../utils/auth';

export default async function handler(req,res){
  await dbConnect();
  if(req.method==='POST'){
    const { name, phone, items, total, slipUrl } = req.body || {};
    if(!name||!phone||!Array.isArray(items)||!slipUrl) return res.status(400).json({message:'Missing fields'});
    const mapped = items.map(i=>({ productId:i._id, title:i.title, price:i.price, qty:i.qty, image:i.image }));
    const user = getUserFromReq(req);
    const order = await Order.create({ userId:user?.id, name, phone, items:mapped, total, slipUrl, status:'Pending' });
    return res.json({ ok: true, id: order._id });
  }
  if(req.method==='GET'){
    const list = await Order.find().sort({createdAt:-1}).limit(50);
    return res.json(list);
  }
  return res.status(405).end();
}
