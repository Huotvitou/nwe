import { dbConnect } from '../../lib/db';
import Product from '../../models/Product';

const samples = Array.from({length: 12}).map((_,i)=>({
  title: `Sample Product ${i+1}`,
  description: 'Demo item for Vitou Store',
  price: 9.99 + i,
  image: `https://picsum.photos/seed/vitou${i+1}/600/400`
}));

export default async function handler(req, res){
  await dbConnect();
  if(req.method==='GET'){
    const count = await Product.countDocuments();
    if(count===0){ await Product.insertMany(samples); }
    const list = await Product.find().sort({createdAt:-1}).limit(50);
    return res.json(list);
  }
  return res.status(405).json({message:'Method not allowed'});
}
