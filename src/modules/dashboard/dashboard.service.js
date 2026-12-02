import { Order } from '../../models/Order.model.js';
import { Ticket } from '../../models/Ticket.model.js';
export async function getDashboard(){
 const now=new Date(), start=new Date(Date.UTC(now.getUTCFullYear(),now.getUTCMonth()-5,1));
 const [totalOrders,openTickets,productionCount,revenue,recentOrders,statusBreakdown,monthly,payments,overdue]=await Promise.all([
 Order.countDocuments(),Ticket.countDocuments({status:'Open'}),Order.countDocuments({status:'In Production'}),Order.aggregate([{$match:{status:{$ne:'Cancelled'}}},{$group:{_id:null,total:{$sum:'$total'}}}]),Order.find().sort({createdAt:-1}).limit(5),Order.aggregate([{$group:{_id:'$status',count:{$sum:1}}}]),Order.aggregate([{$match:{createdAt:{$gte:start},status:{$ne:'Cancelled'}}},{$group:{_id:{$dateToString:{format:'%Y-%m',date:'$createdAt'}},total:{$sum:'$total'},count:{$sum:1}}}]),Order.aggregate([{$match:{status:{$ne:'Cancelled'}}},{$group:{_id:{$ifNull:['$paymentStatus','Unpaid']},total:{$sum:'$total'},count:{$sum:1}}}]),Order.countDocuments({dueDate:{$lt:new Date(now.toISOString().slice(0,10))},status:{$nin:['Delivered','Cancelled']}})]);
 const months=Array.from({length:6},(_,i)=>{const key=new Date(Date.UTC(start.getUTCFullYear(),start.getUTCMonth()+i,1)).toISOString().slice(0,7);return {month:key,total:0,count:0,...monthly.find(m=>m._id===key)};});
 return {totalOrders,openTickets,productionCount,revenue:revenue[0]?.total||0,recentOrders,statusBreakdown,monthly:months,payments,overdue,paidRevenue:payments.find(p=>p._id==='Paid')?.total||0,outstanding:payments.filter(p=>p._id!=='Paid').reduce((n,p)=>n+p.total,0)};
}
