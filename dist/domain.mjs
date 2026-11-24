export const STORE_KEY = 'access-ux-demo-v2';
export const LEGACY_STORE_KEY = 'access-ux-demo-v1';
export const WINDOW_MS = 15 * 60 * 1000;
export const QR_WINDOW_MS = 9 * 60 * 1000;
export const stations = [
  {id:'WR',name:'Waru',city:'Sidoarjo'},
  {id:'WO',name:'Wonokromo',city:'Surabaya'},
  {id:'SGU',name:'Surabaya Gubeng',city:'Surabaya'},
  {id:'ML',name:'Malang',city:'Malang'},
];
// These are bounded demonstration fixtures, never live inventory.
export const trips = [
  {id:'supas',name:'COMMUTER LINE SUPAS',number:'454',kind:'lokal',from:'WR',to:'WO',depart:'06.15',arrive:'06.22',duration:'7 menit',price:6000,category:'Ekonomi (C)',autoSeat:true,seats:0},
  {id:'dhoho412',name:'COMMUTER LINE DHOHO',number:'412',kind:'lokal',from:'WR',to:'WO',depart:'06.38',arrive:'06.47',duration:'9 menit',price:10000,category:'Ekonomi (C)',autoSeat:true,seats:0},
  {id:'dhoho414',name:'COMMUTER LINE DHOHO',number:'414',kind:'lokal',from:'WR',to:'WO',depart:'08.33',arrive:'08.41',duration:'8 menit',price:10000,category:'Ekonomi (C)',autoSeat:true,seats:31},
  {id:'jayabaya',name:'JAYABAYA',number:'108',kind:'antarkota',from:'SGU',to:'ML',depart:'07.00',arrive:'09.05',duration:'2 jam 5 menit',price:45000,category:'Ekonomi',autoSeat:false,seats:24},
  {id:'penataran',name:'PENATARAN',number:'431',kind:'lokal',from:'SGU',to:'ML',depart:'10.20',arrive:'13.05',duration:'2 jam 45 menit',price:12000,category:'Ekonomi',autoSeat:true,seats:0},
  {id:'jenggala',name:'COMMUTER LINE JENGGALA',number:'474',kind:'lokal',from:'WR',to:'WO',depart:'05.51',arrive:'05.59',duration:'8 menit',price:4000,category:'Ekonomi (C)',autoSeat:true,seats:0,legacy:true},
];
export const station=id=>stations.find(s=>s.id===id)||{id:'—',name:'Stasiun tidak ditemukan',city:'—'};
export const tripById=id=>trips.find(t=>t.id===id);
export const money=value=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value);
export const clockTime=value=>new Intl.DateTimeFormat('id-ID',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta',hour12:false}).format(new Date(value)).replace(':','.');
export const dayOfInstant=value=>new Intl.DateTimeFormat('id-ID',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Jakarta'}).format(new Date(value));
export function dateLabel(value,short=false){return new Intl.DateTimeFormat('id-ID',{weekday:short?undefined:'long',day:'numeric',month:short?'short':'long',year:'numeric',timeZone:'Asia/Jakarta'}).format(new Date(`${value}T12:00:00+07:00`));}
export const demoDate=()=> '2026-11-23';
export function validDate(value){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value||''))return false;
  const date=new Date(value+'T12:00:00Z');
  return !Number.isNaN(date.getTime())&&date.toISOString().slice(0,10)===value;
}
export function createOrder(tripId='supas',now=Date.now(),options={}){
  const trip=tripById(tripId);if(!trip)throw new Error('Perjalanan tidak ditemukan.');
  const nonce=options.nonce||globalThis.crypto?.randomUUID?.().slice(0,8)||String(now).slice(-8);
  return {id:`AX${nonce.replaceAll('-','').toUpperCase()}`,tripId,date:options.date||demoDate(),passengers:options.passengers||1,seat:trip.autoSeat?'6D':options.seat||'8A',status:'pending',createdAt:now,deadline:now+WINDOW_MS,qrDeadline:now+QR_WINDOW_MS,qrVersion:1,paidAt:null,checks:0,delayed:false,failNext:false};
}
export function statusOf(order,now=Date.now()){return order.status==='pending'&&now>=order.deadline?'expired':order.status;}
export function qrStatus(order,now=Date.now()){
  if(statusOf(order,now)!=='pending')return 'unavailable';
  return now>=order.qrDeadline?'expired':'active';
}
export const qrIdentity=order=>`${order.id}-Q${order.qrVersion}`;
export function transition(order,event,now=Date.now()){
  const current=statusOf(order,now);
  if(event==='PAY'&&current==='pending'&&qrStatus(order,now)==='active')return {...order,status:'verifying',paidAt:now,checks:0};
  if(event==='CANCEL'&&current==='pending')return {...order,status:'cancelled'};
  // Proposed production integration must check payment and invalidate the old QR first.
  if(event==='RENEW_QR'&&current==='pending'&&qrStatus(order,now)==='expired')return {...order,qrDeadline:Math.min(now+QR_WINDOW_MS,order.deadline),qrVersion:order.qrVersion+1};
  if(event==='CHECK'&&current==='verifying'){
    if(order.failNext)return {...order,failNext:false};
    const checks=order.checks+1;
    return {...order,checks,status:checks>=(order.delayed?3:1)?'paid':'verifying'};
  }
  return order;
}
export function validOrder(o){
  return o&&/^AX[A-Z0-9]{1,12}$/.test(o.id)&&tripById(o.tripId)&&validDate(o.date)&&['pending','verifying','paid','cancelled'].includes(o.status)&&Number.isFinite(o.createdAt)&&Number.isFinite(o.deadline)&&o.deadline>o.createdAt&&Number.isFinite(o.qrDeadline)&&o.qrDeadline>o.createdAt&&o.qrDeadline<=o.deadline&&Number.isInteger(o.qrVersion)&&o.qrVersion>=1&&[1,2,3,4].includes(o.passengers)&&['6D','8A','8B','8C','8D','9A','9B','9C','9D'].includes(o.seat)&&Number.isInteger(o.checks)&&o.checks>=0&&typeof o.delayed==='boolean'&&typeof o.failNext==='boolean';
}
export function parseState(raw){
  const input=JSON.parse(raw);
  if(![1,2].includes(input.version)||!Array.isArray(input.orders)||input.orders.length>10)throw new Error('Data demo tidak valid.');
  const orders=input.orders.map(o=>input.version===1?{...o,qrDeadline:Math.min(o.deadline,o.createdAt+QR_WINDOW_MS),qrVersion:1}:o);
  if(!orders.every(validOrder)||new Set(orders.map(o=>o.id)).size!==orders.length)throw new Error('Data demo tidak valid.');
  return {version:2,orders};
}
export function validateSearch(values){
  const errors={};
  if(!stations.some(s=>s.id===values.from))errors.from='Pilih stasiun asal.';
  if(!stations.some(s=>s.id===values.to))errors.to='Pilih stasiun tujuan.';
  if(values.from===values.to)errors.to='Stasiun asal dan tujuan harus berbeda.';
  if(!validDate(values.date))errors.date='Pilih tanggal keberangkatan yang valid.';
  if(![1,2,3,4].includes(Number(values.passengers)))errors.passengers='Pilih 1 sampai 4 penumpang.';
  return errors;
}
