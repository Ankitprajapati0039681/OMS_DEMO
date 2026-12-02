import { Order } from '../../models/Order.model.js';
import ExcelJS from 'exceljs';
import { dateQuery } from './date-query.js';
import { fail } from '../../utils/http.js';
export async function getReport({ body, queryParams, params }) {
    const orders = await Order.find(dateQuery(queryParams)).sort({ createdAt: -1 });
    return { orders, totalOrders: orders.length, revenue: orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.total, 0) };
}
export async function exportReport({ body, queryParams, params }) {
    const orders = await Order.find(dateQuery(queryParams)).sort({ createdAt: -1 });
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('Orders');
    ws.columns = [{ header: 'Order No', key: 'orderNumber', width: 24 }, { header: 'Customer', key: 'customer', width: 25 }, { header: 'Product', key: 'product', width: 25 }, { header: 'Quantity', key: 'quantity', width: 12 }, { header: 'Unit Price (INR)', key: 'unitPrice', width: 20 }, { header: 'Total (INR)', key: 'total', width: 20 }, { header: 'Status', key: 'status', width: 20 }, { header: 'Production', key: 'productionStatus', width: 20 }, { header: 'Payment Status', key: 'paymentStatus', width: 20 }, { header: 'Payment Method', key: 'paymentMethod', width: 20 }, { header: 'Payment Reference', key: 'paymentReference', width: 30 }, { header: 'Booked Date (UTC)', key: 'createdAt', width: 24 }];
    orders.forEach(o => ws.addRow({ ...o.toObject(), paymentStatus:o.paymentStatus||'Unpaid',paymentMethod:o.paymentMethod||'Offline',paymentReference:o.gatewayPaymentId||o.paymentReference, createdAt: o.createdAt.toISOString().slice(0, 10) }));
    ws.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
    ws.getRow(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF243B53' } };
    ws.views = [{ state: 'frozen', ySplit: 1 }];
    ws.autoFilter = 'A1:L1';
    ws.getColumn('unitPrice').numFmt = '#,##0.00';
    ws.getColumn('total').numFmt = '#,##0.00';
    return Buffer.from(await wb.xlsx.writeBuffer());
}
