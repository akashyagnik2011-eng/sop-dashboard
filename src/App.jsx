import { useState } from "react";

/* ── DESIGN TOKENS ─────────────────────────────────────────────────────────── */
const C = {
  bg: "#0A0F1E", surface: "#111827", card: "#1A2236", cardHover: "#1E2A42",
  border: "#1F2D45", accent: "#3B82F6", accentLight: "#60A5FA",
  accentGlow: "rgba(59,130,246,0.15)", green: "#10B981", greenBg: "rgba(16,185,129,0.12)",
  red: "#EF4444", redBg: "rgba(239,68,68,0.12)", amber: "#F59E0B",
  amberBg: "rgba(245,158,11,0.12)", purple: "#8B5CF6", purpleBg: "rgba(139,92,246,0.12)",
  text: "#F1F5F9", textMuted: "#94A3B8", textDim: "#475569",
};

const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; -webkit-font-smoothing: antialiased; -webkit-tap-highlight-color: transparent; }
  html, body, #root { height: 100%; overflow: hidden; background: ${C.bg}; }
  body { font-family: 'DM Sans', -apple-system, sans-serif; color: ${C.text}; overscroll-behavior: none; }
  input, select, button { font-family: inherit; }
  input[type=date]::-webkit-calendar-picker-indicator { filter: invert(0.6); }

  .app { display: flex; flex-direction: column; height: 100dvh; background: ${C.bg}; max-width: 430px; margin: 0 auto; position: relative; overflow: hidden; }

  /* NAV */
  .nav { display:flex; border-top: 1px solid ${C.border}; background: rgba(10,15,30,0.97); backdrop-filter: blur(20px); padding: 6px 0 max(env(safe-area-inset-bottom, 8px), 8px); position: relative; z-index: 100; flex-shrink: 0; }
  .nav-btn { flex:1; display:flex; flex-direction:column; align-items:center; gap:3px; padding:8px 4px 4px; background:none; border:none; color:${C.textDim}; font-size:10px; font-weight:500; cursor:pointer; border-radius:12px; transition:all .2s; }
  .nav-btn.active { color:${C.accent}; }
  .nav-btn svg { width:22px; height:22px; }
  .nav-dot { width:4px; height:4px; border-radius:50%; background:${C.accent}; opacity:0; transition:.2s; }
  .nav-btn.active .nav-dot { opacity:1; }

  /* SCREEN */
  .screen { flex:1; overflow-y:auto; overflow-x:hidden; -webkit-overflow-scrolling:touch; padding-top: env(safe-area-inset-top, 0); }
  .screen::-webkit-scrollbar { display:none; }
  .screen-pad { padding-bottom: 120px; }

  /* HEADER */
  .s-header { padding: 20px 20px 12px; position:sticky; top:0; z-index:50; background: ${C.bg}; }
  .s-title { font-size:30px; font-weight:700; letter-spacing:-0.5px; }
  .s-sub { font-size:13px; color:${C.textMuted}; margin-top:2px; }

  /* CARDS */
  .card { background:${C.card}; border:1px solid ${C.border}; border-radius:16px; margin:0 16px 12px; overflow:hidden; }
  .card-hd { display:flex; align-items:center; justify-content:space-between; padding:14px 16px 10px; border-bottom:1px solid ${C.border}; }
  .card-title { font-size:12px; font-weight:700; color:${C.textMuted}; text-transform:uppercase; letter-spacing:.08em; }

  /* KPI */
  .kpi-grid { display:grid; grid-template-columns:1fr 1fr; gap:12px; padding:16px; }
  .kpi { background:${C.card}; border:1px solid ${C.border}; border-radius:16px; padding:16px; }
  .kpi-lbl { font-size:11px; font-weight:500; color:${C.textMuted}; text-transform:uppercase; letter-spacing:.06em; margin-bottom:8px; }
  .kpi-val { font-size:22px; font-weight:700; letter-spacing:-.5px; }
  .kpi-sub { font-size:11px; color:${C.textMuted}; margin-top:4px; }

  /* ROWS */
  .row { display:flex; align-items:flex-start; padding:14px 16px; border-bottom:1px solid ${C.border}; gap:12px; cursor:pointer; transition:background .15s; -webkit-user-select:none; }
  .row:last-child { border-bottom:none; }
  .row:active { background:${C.cardHover}; }
  .row-icon { width:36px; height:36px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:17px; flex-shrink:0; }
  .row-main { flex:1; min-width:0; }
  .row-t { font-size:14px; font-weight:600; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .row-s { font-size:12px; color:${C.textMuted}; margin-top:2px; }
  .row-r { text-align:right; flex-shrink:0; }
  .row-v { font-size:14px; font-weight:700; font-family:'DM Mono',monospace; }
  .row-d { font-size:11px; color:${C.textMuted}; margin-top:2px; }

  /* BADGES */
  .badge { display:inline-flex; align-items:center; padding:3px 8px; border-radius:20px; font-size:11px; font-weight:600; }
  .bg { background:${C.greenBg}; color:${C.green}; }
  .br { background:${C.redBg}; color:${C.red}; }
  .ba { background:${C.amberBg}; color:${C.amber}; }
  .bb { background:${C.accentGlow}; color:${C.accentLight}; }
  .bp { background:${C.purpleBg}; color:${C.purple}; }

  /* FAB */
  .fab { position:fixed; bottom: calc(80px + max(env(safe-area-inset-bottom,8px),8px)); right: calc(50% - 215px + 16px); width:54px; height:54px; border-radius:16px; background:${C.accent}; border:none; color:#fff; display:flex; align-items:center; justify-content:center; cursor:pointer; box-shadow:0 8px 24px rgba(59,130,246,.4); transition:.2s; z-index:200; }
  .fab:active { transform:scale(.92); }

  /* MODAL */
  .overlay { position:fixed; inset:0; background:rgba(0,0,0,.7); backdrop-filter:blur(8px); z-index:500; display:flex; align-items:flex-end; }
  .sheet { width:100%; max-width:430px; margin:0 auto; background:#131C2E; border-radius:28px 28px 0 0; padding-bottom: max(env(safe-area-inset-bottom,24px),24px); max-height:92dvh; overflow-y:auto; animation:up .3s cubic-bezier(.32,.72,0,1); }
  .sheet::-webkit-scrollbar { display:none; }
  @keyframes up { from{transform:translateY(100%)} to{transform:translateY(0)} }
  .handle { width:36px; height:4px; background:${C.border}; border-radius:2px; margin:12px auto 0; }
  .sheet-hd { display:flex; align-items:center; justify-content:space-between; padding:20px 20px 16px; }
  .sheet-title { font-size:20px; font-weight:700; letter-spacing:-.3px; }

  /* INPUTS */
  .ig { padding:0 20px 12px; }
  .il { font-size:12px; font-weight:600; color:${C.textMuted}; text-transform:uppercase; letter-spacing:.06em; margin-bottom:6px; display:block; }
  .if { width:100%; padding:13px 14px; background:${C.card}; border:1px solid ${C.border}; border-radius:12px; color:${C.text}; font-size:15px; outline:none; transition:border-color .2s; -webkit-appearance:none; }
  .if:focus { border-color:${C.accent}; box-shadow:0 0 0 3px ${C.accentGlow}; }
  .if::placeholder { color:${C.textDim}; }
  .row2 { display:flex; gap:10px; padding:0 20px 12px; }
  .row2 > div { flex:1; }

  .btn-p { width:calc(100% - 40px); margin:8px 20px 0; padding:15px; border-radius:14px; background:${C.accent}; color:#fff; font-size:16px; font-weight:600; border:none; cursor:pointer; transition:.2s; }
  .btn-p:active { opacity:.88; transform:scale(.98); }
  .btn-g { background:transparent; border:1px solid ${C.border}; color:${C.textMuted}; border-radius:10px; padding:8px 14px; font-size:14px; font-weight:500; cursor:pointer; transition:.2s; display:flex; align-items:center; justify-content:center; }

  .auto-field { display:flex; align-items:center; gap:6px; padding:10px 14px; background:rgba(16,185,129,.05); border:1px solid rgba(16,185,129,.2); border-radius:12px; font-size:13px; color:${C.green}; margin:0 20px 12px; }
  .auto-lbl { font-size:11px; color:${C.green}; opacity:.7; }

  /* TABS */
  .pills { display:flex; gap:8px; padding:0 16px 12px; overflow-x:auto; }
  .pills::-webkit-scrollbar { display:none; }
  .pill { padding:6px 14px; border-radius:20px; font-size:13px; font-weight:500; white-space:nowrap; cursor:pointer; border:none; transition:.2s; }
  .pill.on { background:${C.accent}; color:#fff; }
  .pill.off { background:${C.card}; color:${C.textMuted}; border:1px solid ${C.border}; }

  /* DETAIL */
  .dr { display:flex; justify-content:space-between; align-items:center; padding:13px 16px; border-bottom:1px solid ${C.border}; }
  .dr:last-child { border-bottom:none; }
  .dk { font-size:13px; color:${C.textMuted}; }
  .dv { font-size:13px; font-weight:600; text-align:right; max-width:60%; }

  /* MISC */
  .sec-lbl { font-size:11px; font-weight:700; color:${C.textDim}; text-transform:uppercase; letter-spacing:.1em; padding:16px 20px 8px; }
  .empty { display:flex; flex-direction:column; align-items:center; padding:48px 32px; text-align:center; gap:12px; }
  .empty-ico { font-size:48px; }
  .empty-t { font-size:16px; font-weight:600; color:${C.textMuted}; }
  .empty-s { font-size:13px; color:${C.textDim}; }
  .divider { height:1px; background:${C.border}; }
  .pbar-bg { height:6px; background:${C.border}; border-radius:3px; overflow:hidden; }
  .pbar { height:100%; border-radius:3px; background:linear-gradient(90deg,${C.accent},${C.purple}); transition:width 1s cubic-bezier(.4,0,.2,1); }
  .fade { animation:fi .3s ease forwards; }
  @keyframes fi { from{opacity:0;transform:translateY(8px)} to{opacity:1;transform:translateY(0)} }
  .calc-box { margin:0 20px 12px; background:${C.card}; border-radius:12px; border:1px solid ${C.border}; overflow:hidden; }
  .calc-hd { padding:10px 14px 6px; font-size:11px; font-weight:700; color:${C.textDim}; text-transform:uppercase; letter-spacing:.06em; }
  .calc-row { display:flex; justify-content:space-between; padding:8px 14px; border-top:1px solid ${C.border}; }
  .calc-k { font-size:12px; color:${C.textMuted}; }
  .calc-v { font-size:12px; font-weight:700; color:${C.green}; font-family:'DM Mono',monospace; }
`;

/* ── MASTER DATA ────────────────────────────────────────────────────────────── */
const PRODUCTS = [
  { id:"CHEM001", name:"Sulphuric Acid",     unit:"KG",    buy:25.5, sell:35   },
  { id:"CHEM002", name:"Caustic Soda",       unit:"KG",    buy:30,   sell:42.5 },
  { id:"CHEM003", name:"Hydrochloric Acid",  unit:"Litre", buy:15.75,sell:25   },
  { id:"CHEM004", name:"Sodium Hypochlorite",unit:"Litre", buy:22,   sell:30   },
  { id:"CHEM005", name:"Octanol",            unit:"KG",    buy:110,  sell:140  },
  { id:"CHEM006", name:"Propylene Glycol",   unit:"KG",    buy:84,   sell:105  },
];
const CUSTOMERS = [
  { id:"CUST01", name:"Alpha Industries",   days:30 },
  { id:"CUST02", name:"Beta Manufacturing", days:45 },
  { id:"CUST03", name:"Gamma Textiles",     days:60 },
];
const SUPPLIERS = ["Global Chemicals Ltd.","Indo Chem Corp","Bharat Solvents","Sandeep Organics","Kruti Chemplast LLP"];
const BROKERS   = [{ name:"Ashok Kumar",  rate:0.01 },{ name:"Suresh Mehta", rate:0.015 }];

const INIT_PO = [
  { id:"po/mum/25-26/00165", date:"2026-02-04", supplier:"Sandeep Organics",     product:"Octanol",           qty:2040, unit:"kg",    rate:113.5 },
  { id:"po/mum/25-26/00166", date:"2026-02-04", supplier:"Kruti Chemplast LLP",  product:"Propylene Glycol",  qty:3225, unit:"kg",    rate:86    },
];
const INIT_PDC = [
  { id:1, po:"PO-VCL-2425-001", cheque:"123451", date:"2024-05-15", bank:"HDFC Bank",  status:"Cleared" },
  { id:2, po:"PO-VCL-2425-002", cheque:"123452", date:"2024-05-18", bank:"HDFC Bank",  status:"Cleared" },
  { id:3, po:"PO-VCL-2425-003", cheque:"567891", date:"2024-06-02", bank:"ICICI Bank", status:"Issued"  },
  { id:4, po:"PO-VCL-2425-004", cheque:"123453", date:"2024-06-10", bank:"HDFC Bank",  status:"Issued"  },
];
const INIT_SALES = [
  { id:"SI-001", date:"2024-04-20", type:"Direct Dispatch", po:"PO-VCL-2425-002", customer:"Alpha Industries",   product:"Caustic Soda",       qty:500,  rate:42.5, terms:30, rcvd:"2024-05-18", broker:"Ashok Kumar",  cc:"Trading Division"       },
  { id:"SI-002", date:"2024-05-12", type:"Direct Dispatch", po:"PO-VCL-2425-004", customer:"Beta Manufacturing", product:"Sulphuric Acid",      qty:1500, rate:35,   terms:45, rcvd:"",            broker:"Suresh Mehta", cc:"Trading Division"       },
  { id:"SI-003", date:"2024-05-25", type:"Warehouse",       po:"",                customer:"Gamma Textiles",     product:"Sulphuric Acid",      qty:400,  rate:36,   terms:60, rcvd:"",            broker:"",             cc:"Manufacturing Division"  },
  { id:"SI-004", date:"2024-06-01", type:"Warehouse",       po:"",                customer:"Alpha Industries",   product:"Hydrochloric Acid",   qty:1000, rate:25,   terms:30, rcvd:"",            broker:"Ashok Kumar",  cc:"Manufacturing Division"  },
];
const INIT_GRN = [
  { id:"GRN001", date:"2024-04-17", po:"PO-VCL-2425-001", product:"Sulphuric Acid",      qty:1000, loc:"A1" },
  { id:"GRN002", date:"2024-05-04", po:"PO-VCL-2425-003", product:"Hydrochloric Acid",   qty:2000, loc:"B2" },
  { id:"GRN003", date:"2024-05-22", po:"PO-VCL-2425-005", product:"Sodium Hypochlorite", qty:800,  loc:"A3" },
];

/* ── UTILS ──────────────────────────────────────────────────────────────────── */
const fmt  = v => v==null||isNaN(v)?"—":"₹"+Number(v).toLocaleString("en-IN",{maximumFractionDigits:0});
const fmtN = v => v==null||isNaN(v)?"—":Number(v).toLocaleString("en-IN",{maximumFractionDigits:0});
const fmtD = d => { if(!d)return"—"; return new Date(d).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}); };
const today= ()=>new Date().toISOString().split("T")[0];
const addD = (d,n)=>{ if(!d)return""; const x=new Date(d); x.setDate(x.getDate()+n); return x.toISOString().split("T")[0]; };
const diffD= d=>{ if(!d)return 0; return Math.max(0,Math.floor((new Date()-new Date(d))/86400000)); };
const payStatus = s => {
  if(s.rcvd) return addD(s.date,s.terms)>=s.rcvd?"Paid on Time":"Paid Late";
  return today()>addD(s.date,s.terms)?"Overdue":"Pending";
};
const calcSale = s => {
  const taxable = s.qty*s.rate;
  const pm = PRODUCTS.find(p=>p.name===s.product);
  const cost = pm ? pm.buy*s.qty : 0;
  const margin = taxable-cost;
  const broker = BROKERS.find(b=>b.name===s.broker);
  const comm = broker ? broker.rate*taxable : 0;
  const dueDate = addD(s.date,s.terms);
  const status = payStatus(s);
  return {...s, taxable, cost, margin, comm, dueDate, status};
};

/* ── ICONS ──────────────────────────────────────────────────────────────────── */
const Ico = {
  Grid:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>,
  Doc: ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/></svg>,
  Card:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>,
  Cash:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>,
  Box: ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>,
  Plus:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M12 5v14M5 12h14"/></svg>,
  X:   ()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M18 6L6 18M6 6l12 12"/></svg>,
  Chev:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M9 18l6-6-6-6"/></svg>,
  Auto:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} width={13} height={13}><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>,
  Warn:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Trend:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M22 7l-9.5 9.5-5-5L2 17M22 7h-7M22 7v7"/></svg>,
};

/* ── MODAL SHELL ────────────────────────────────────────────────────────────── */
function Modal({title,onClose,children}){
  return(
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="sheet">
        <div className="handle"/>
        <div className="sheet-hd">
          <span className="sheet-title">{title}</span>
          <button className="btn-g" onClick={onClose}><Ico.X/></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ── PO MODAL ───────────────────────────────────────────────────────────────── */
function POModal({onClose,onSave}){
  const [f,setF]=useState({id:"",date:today(),supplier:"",product:"",qty:"",unit:"kg",rate:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  const total=(+f.qty||0)*(+f.rate||0);
  return(
    <Modal title="New Purchase Order" onClose={onClose}>
      <div className="ig"><label className="il">PO Number</label><input className="if" placeholder="po/mum/25-26/00167" value={f.id} onChange={e=>s("id",e.target.value)}/></div>
      <div className="ig"><label className="il">Date</label><input type="date" className="if" value={f.date} onChange={e=>s("date",e.target.value)}/></div>
      <div className="ig"><label className="il">Supplier</label>
        <select className="if" value={f.supplier} onChange={e=>s("supplier",e.target.value)}>
          <option value="">Select supplier…</option>
          {SUPPLIERS.map(x=><option key={x}>{x}</option>)}
        </select>
      </div>
      <div className="ig"><label className="il">Product</label>
        <select className="if" value={f.product} onChange={e=>s("product",e.target.value)}>
          <option value="">Select product…</option>
          {PRODUCTS.map(p=><option key={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div className="row2">
        <div><label className="il">Quantity</label><input type="number" className="if" placeholder="0" value={f.qty} onChange={e=>s("qty",e.target.value)}/></div>
        <div style={{maxWidth:110}}><label className="il">Unit</label>
          <select className="if" value={f.unit} onChange={e=>s("unit",e.target.value)}>
            {["kg","litre","MT","pcs"].map(u=><option key={u}>{u}</option>)}
          </select>
        </div>
      </div>
      <div className="ig"><label className="il">Rate (₹ per unit)</label><input type="number" className="if" placeholder="0.00" value={f.rate} onChange={e=>s("rate",e.target.value)}/></div>
      {total>0&&<div className="auto-field"><Ico.Auto/><span className="auto-lbl">Auto:</span><strong>Total PO Value = {fmt(total)}</strong></div>}
      <button className="btn-p" onClick={()=>{if(f.id&&f.supplier&&f.product&&f.qty&&f.rate)onSave(f);}}>Create Purchase Order</button>
    </Modal>
  );
}

/* ── PDC MODAL ──────────────────────────────────────────────────────────────── */
function PDCModal({onClose,onSave,poList}){
  const [f,setF]=useState({po:"",cheque:"",date:today(),bank:"HDFC Bank",status:"Issued"});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  const po=poList.find(p=>p.id===f.po);
  const amt=po?po.qty*po.rate:0;
  return(
    <Modal title="New PDC Entry" onClose={onClose}>
      <div className="ig"><label className="il">PO Number</label>
        <select className="if" value={f.po} onChange={e=>s("po",e.target.value)}>
          <option value="">Select PO…</option>
          {poList.map((p,i)=><option key={i} value={p.id}>{p.id}</option>)}
        </select>
      </div>
      {amt>0&&<div className="auto-field"><Ico.Auto/><span className="auto-lbl">Amount (auto):</span><strong>{fmt(amt)}</strong></div>}
      <div className="ig"><label className="il">Cheque Number</label><input className="if" placeholder="123456" value={f.cheque} onChange={e=>s("cheque",e.target.value)}/></div>
      <div className="ig"><label className="il">Cheque Date</label><input type="date" className="if" value={f.date} onChange={e=>s("date",e.target.value)}/></div>
      <div className="ig"><label className="il">Bank</label>
        <select className="if" value={f.bank} onChange={e=>s("bank",e.target.value)}>
          {["HDFC Bank","ICICI Bank","SBI","Axis Bank","Kotak Bank"].map(b=><option key={b}>{b}</option>)}
        </select>
      </div>
      <div className="ig"><label className="il">Status</label>
        <select className="if" value={f.status} onChange={e=>s("status",e.target.value)}>
          <option>Issued</option><option>Cleared</option><option>Bounced</option>
        </select>
      </div>
      <button className="btn-p" onClick={()=>{if(f.po&&f.cheque)onSave({...f,id:Date.now()});}}>Add PDC Entry</button>
    </Modal>
  );
}

/* ── SALES MODAL ────────────────────────────────────────────────────────────── */
function SalesModal({onClose,onSave,poList}){
  const [f,setF]=useState({id:`SI-${Math.floor(Math.random()*900)+100}`,date:today(),type:"Direct Dispatch",po:"",customer:"",product:"",qty:"",rate:"",terms:30,rcvd:"",broker:"",cc:"Trading Division"});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  const taxable=(+f.qty||0)*(+f.rate||0);
  const gst=taxable*0.18; const total=taxable+gst;
  const due=addD(f.date,+f.terms||0);
  const pm=PRODUCTS.find(p=>p.name===f.product);
  const cost=pm?pm.buy*(+f.qty||0):0;
  const margin=taxable-cost;
  const br=BROKERS.find(b=>b.name===f.broker);
  const comm=br?br.rate*taxable:0;
  const handleCust=name=>{
    const c=CUSTOMERS.find(x=>x.name===name);
    s("customer",name); if(c)s("terms",c.days);
  };
  const handleProd=name=>{
    const p=PRODUCTS.find(x=>x.name===name);
    s("product",name); if(p)s("rate",p.sell);
  };
  return(
    <Modal title="New Sales Invoice" onClose={onClose}>
      <div className="ig"><label className="il">Invoice ID</label><input className="if" value={f.id} onChange={e=>s("id",e.target.value)}/></div>
      <div className="ig"><label className="il">Date</label><input type="date" className="if" value={f.date} onChange={e=>s("date",e.target.value)}/></div>
      <div className="ig"><label className="il">Dispatch Type</label>
        <select className="if" value={f.type} onChange={e=>s("type",e.target.value)}>
          <option>Direct Dispatch</option><option>Warehouse</option>
        </select>
      </div>
      {f.type==="Direct Dispatch"&&(
        <div className="ig"><label className="il">PO Number</label>
          <select className="if" value={f.po} onChange={e=>s("po",e.target.value)}>
            <option value="">Select PO…</option>
            {poList.map((p,i)=><option key={i} value={p.id}>{p.id}</option>)}
          </select>
        </div>
      )}
      <div className="ig"><label className="il">Customer</label>
        <select className="if" value={f.customer} onChange={e=>handleCust(e.target.value)}>
          <option value="">Select customer…</option>
          {CUSTOMERS.map(c=><option key={c.id}>{c.name}</option>)}
        </select>
      </div>
      <div className="ig"><label className="il">Product</label>
        <select className="if" value={f.product} onChange={e=>handleProd(e.target.value)}>
          <option value="">Select product…</option>
          {PRODUCTS.map(p=><option key={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div className="row2">
        <div><label className="il">Quantity</label><input type="number" className="if" placeholder="0" value={f.qty} onChange={e=>s("qty",e.target.value)}/></div>
        <div><label className="il">Rate (₹)</label><input type="number" className="if" placeholder="0.00" value={f.rate} onChange={e=>s("rate",e.target.value)}/></div>
      </div>
      <div className="ig"><label className="il">Broker</label>
        <select className="if" value={f.broker} onChange={e=>s("broker",e.target.value)}>
          <option value="">None</option>
          {BROKERS.map(b=><option key={b.name}>{b.name}</option>)}
        </select>
      </div>
      <div className="ig"><label className="il">Cost Center</label>
        <select className="if" value={f.cc} onChange={e=>s("cc",e.target.value)}>
          <option>Trading Division</option><option>Manufacturing Division</option>
        </select>
      </div>
      {taxable>0&&(
        <div className="calc-box">
          <div className="calc-hd">Auto-Calculated</div>
          {[["Taxable",fmt(taxable)],["GST 18%",fmt(gst)],["Total Invoice",fmt(total)],["Due Date",fmtD(due)],["Gross Margin",fmt(margin)],...(comm>0?[["Broker Comm",fmt(comm)]]:[])]
            .map(([k,v])=><div key={k} className="calc-row"><span className="calc-k">{k}</span><span className="calc-v">{v}</span></div>)}
        </div>
      )}
      <button className="btn-p" onClick={()=>{if(f.id&&f.customer&&f.product&&f.qty&&f.rate)onSave(f);}}>Create Sales Invoice</button>
    </Modal>
  );
}

/* ── GRN MODAL ──────────────────────────────────────────────────────────────── */
function GRNModal({onClose,onSave,poList}){
  const [f,setF]=useState({id:`GRN${String(Date.now()).slice(-3)}`,date:today(),po:"",product:"",qty:"",loc:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  const po=poList.find(p=>p.id===f.po);
  return(
    <Modal title="New GRN Entry" onClose={onClose}>
      <div className="ig"><label className="il">GRN Number</label><input className="if" value={f.id} onChange={e=>s("id",e.target.value)}/></div>
      <div className="ig"><label className="il">GRN Date</label><input type="date" className="if" value={f.date} onChange={e=>s("date",e.target.value)}/></div>
      <div className="ig"><label className="il">PO Number</label>
        <select className="if" value={f.po} onChange={e=>{s("po",e.target.value);const p=poList.find(x=>x.id===e.target.value);if(p)s("product",p.product);}}>
          <option value="">Select PO…</option>
          {poList.map((p,i)=><option key={i} value={p.id}>{p.id}</option>)}
        </select>
      </div>
      {po&&<div className="auto-field"><Ico.Auto/><span className="auto-lbl">Product (auto):</span><strong>{po.product}</strong></div>}
      <div className="ig"><label className="il">Quantity Received</label><input type="number" className="if" placeholder="0" value={f.qty} onChange={e=>s("qty",e.target.value)}/></div>
      <div className="ig"><label className="il">Warehouse Location</label><input className="if" placeholder="e.g. A1" value={f.loc} onChange={e=>s("loc",e.target.value)}/></div>
      <button className="btn-p" onClick={()=>{if(f.id&&f.qty)onSave({...f,product:po?.product||f.product});}}>Record GRN</button>
    </Modal>
  );
}

/* ── SCREENS ────────────────────────────────────────────────────────────────── */
function DashboardScreen({pos,pdcs,sales,grns}){
  const sc=sales.map(calcSale);
  const totalTaxable=sc.reduce((a,x)=>a+x.taxable,0);
  const totalMargin=sc.reduce((a,x)=>a+x.margin,0);
  const marginPct=totalTaxable>0?totalMargin/totalTaxable:0;
  const receivables=sc.filter(s=>s.status==="Pending"||s.status==="Overdue").reduce((a,x)=>a+x.taxable*1.18,0);
  const overdue=sc.filter(s=>s.status==="Overdue");
  const overdueAmt=overdue.reduce((a,x)=>a+x.taxable*1.18,0);
  const pdcExposure=pdcs.filter(p=>p.status==="Issued").reduce((a,p)=>{
    const po=pos.find(x=>x.id===p.po); return a+(po?po.qty*po.rate:0);
  },0);
  const invSummary=PRODUCTS.map(prod=>{
    const totalIn=grns.filter(g=>g.product===prod.name).reduce((a,g)=>a+(+g.qty||0),0);
    const totalOut=sc.filter(s=>s.product===prod.name&&s.type==="Warehouse").reduce((a,x)=>a+x.qty,0);
    const stock=Math.max(0,totalIn-totalOut);
    return {...prod,stock,value:stock*prod.buy};
  }).filter(p=>p.stock>0);
  const totalInvValue=invSummary.reduce((a,p)=>a+p.value,0);

  return(
    <div className="fade screen-pad">
      <div className="s-header"><div className="s-title">Overview</div><div className="s-sub">SOP Dashboard · Live</div></div>
      <div className="kpi-grid">
        <div className="kpi"><div className="kpi-lbl">Total Sales</div><div className="kpi-val" style={{color:C.accentLight}}>{fmt(totalTaxable)}</div><div className="kpi-sub">Taxable</div></div>
        <div className="kpi"><div className="kpi-lbl">Gross Margin</div><div className="kpi-val" style={{color:C.green}}>{fmt(totalMargin)}</div><div className="kpi-sub">{(marginPct*100).toFixed(1)}%</div></div>
        <div className="kpi"><div className="kpi-lbl">Receivables</div><div className="kpi-val" style={{color:C.amber}}>{fmt(receivables)}</div><div className="kpi-sub">{sc.filter(s=>s.status==="Pending"||s.status==="Overdue").length} invoices</div></div>
        <div className="kpi"><div className="kpi-lbl">Overdue</div><div className="kpi-val" style={{color:C.red}}>{fmt(overdueAmt)}</div><div className="kpi-sub">{overdue.length} invoices</div></div>
      </div>
      <div style={{display:"flex",gap:12,padding:"0 16px 12px"}}>
        <div style={{flex:1,background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:14}}>
          <div className="kpi-lbl">PDC Exposure</div>
          <div style={{fontSize:18,fontWeight:700,color:C.purple,marginTop:6}}>{fmt(pdcExposure)}</div>
          <div className="kpi-sub">Issued cheques</div>
        </div>
        <div style={{flex:1,background:C.card,border:`1px solid ${C.border}`,borderRadius:16,padding:14}}>
          <div className="kpi-lbl">Inventory Value</div>
          <div style={{fontSize:18,fontWeight:700,color:C.accentLight,marginTop:6}}>{fmt(totalInvValue)}</div>
          <div className="kpi-sub">{invSummary.length} products</div>
        </div>
      </div>

      {/* Revenue by product */}
      <div className="card">
        <div className="card-hd"><span className="card-title">Revenue by Product</span><Ico.Trend/></div>
        <div style={{padding:"14px 16px 8px"}}>
          {PRODUCTS.slice(0,4).map(prod=>{
            const rev=sc.filter(s=>s.product===prod.name).reduce((a,x)=>a+x.taxable,0);
            const pct=totalTaxable>0?(rev/totalTaxable)*100:0;
            return(
              <div key={prod.id} style={{marginBottom:12}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                  <span style={{fontSize:12,color:C.textMuted}}>{prod.name}</span>
                  <span style={{fontSize:12,fontWeight:700,fontFamily:"DM Mono"}}>{fmt(rev)}</span>
                </div>
                <div className="pbar-bg"><div className="pbar" style={{width:`${pct}%`}}/></div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Overdue alerts */}
      {overdue.length>0&&(
        <div className="card" style={{border:`1px solid rgba(239,68,68,.3)`,background:"rgba(239,68,68,.04)"}}>
          <div className="card-hd"><span className="card-title" style={{color:C.red}}>⚠ Overdue Payments</span><span className="badge br">{overdue.length}</span></div>
          {overdue.map((s,i)=>(
            <div key={i} className="row">
              <div className="row-icon" style={{background:C.redBg}}>💸</div>
              <div className="row-main"><div className="row-t">{s.customer}</div><div className="row-s">{s.id} · Due {fmtD(s.dueDate)}</div></div>
              <div className="row-r"><div className="row-v" style={{color:C.red}}>{fmt(s.taxable*1.18)}</div><div className="row-d">{diffD(s.dueDate)}d late</div></div>
            </div>
          ))}
        </div>
      )}

      {/* Stock summary */}
      {invSummary.length>0&&(
        <div className="card">
          <div className="card-hd"><span className="card-title">Stock Summary</span><Ico.Box/></div>
          {invSummary.map((p,i)=>(
            <div key={i} className="row">
              <div className="row-icon" style={{background:C.accentGlow}}>🧪</div>
              <div className="row-main"><div className="row-t">{p.name}</div><div className="row-s">{fmtN(p.stock)} {p.unit}</div></div>
              <div className="row-r"><div className="row-v" style={{color:C.green}}>{fmt(p.value)}</div><div className="row-d">@ {fmt(p.buy)}/{p.unit}</div></div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function POScreen({pos,onAdd,setDetail}){
  const total=pos.reduce((a,p)=>a+p.qty*p.rate,0);
  return(
    <div className="fade screen-pad">
      <div className="s-header"><div className="s-title">PO Log</div><div className="s-sub">{pos.length} orders · {fmt(total)}</div></div>
      <div className="card">
        {pos.length===0
          ?<div className="empty"><div className="empty-ico">📋</div><div className="empty-t">No POs yet</div><div className="empty-s">Tap + to create your first PO</div></div>
          :pos.map((po,i)=>(
            <div key={i} className="row" onClick={()=>setDetail({type:"po",data:po})}>
              <div className="row-icon" style={{background:C.accentGlow}}>🧾</div>
              <div className="row-main">
                <div className="row-t">{po.id}</div>
                <div className="row-s">{po.supplier}</div>
                <div style={{marginTop:5}}><span className="badge bb">{po.product} · {fmtN(po.qty)} {po.unit}</span></div>
              </div>
              <div className="row-r">
                <div className="row-v" style={{color:C.accentLight}}>{fmt(po.qty*po.rate)}</div>
                <div className="row-d">{fmtD(po.date)}</div>
                <div style={{marginTop:4,display:"flex",justifyContent:"flex-end",color:C.textDim}}><Ico.Chev/></div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function PDCScreen({pdcs,pos,onAdd,setDetail}){
  const [filter,setFilter]=useState("All");
  const filtered=filter==="All"?pdcs:pdcs.filter(p=>p.status===filter);
  return(
    <div className="fade screen-pad">
      <div className="s-header"><div className="s-title">PDC Log</div><div className="s-sub">Post-dated cheques</div></div>
      <div className="pills">
        {["All","Issued","Cleared"].map(f=>(
          <button key={f} className={`pill ${filter===f?"on":"off"}`} onClick={()=>setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="card">
        {filtered.length===0
          ?<div className="empty"><div className="empty-ico">🏦</div><div className="empty-t">No PDCs</div></div>
          :filtered.map((p,i)=>{
            const po=pos.find(x=>x.id===p.po);
            const amt=po?po.qty*po.rate:0;
            return(
              <div key={i} className="row" onClick={()=>setDetail({type:"pdc",data:{...p,amt}})}>
                <div className="row-icon" style={{background:p.status==="Cleared"?C.greenBg:C.amberBg}}>{p.status==="Cleared"?"✅":"📄"}</div>
                <div className="row-main">
                  <div className="row-t">{p.po}</div>
                  <div className="row-s">{p.bank} · #{p.cheque}</div>
                  <div style={{marginTop:5}}><span className={`badge ${p.status==="Cleared"?"bg":"ba"}`}>{p.status}</span></div>
                </div>
                <div className="row-r">
                  <div className="row-v" style={{color:p.status==="Cleared"?C.green:C.amber}}>{fmt(amt)}</div>
                  <div className="row-d">{fmtD(p.date)}</div>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

function SalesScreen({sales,onAdd,setDetail}){
  const [filter,setFilter]=useState("All");
  const sc=sales.map(calcSale);
  const filtered=filter==="All"?sc:sc.filter(s=>s.status===filter);
  return(
    <div className="fade screen-pad">
      <div className="s-header"><div className="s-title">Sales Log</div><div className="s-sub">{sales.length} invoices</div></div>
      <div className="pills">
        {["All","Pending","Overdue","Paid on Time"].map(f=>(
          <button key={f} className={`pill ${filter===f?"on":"off"}`} onClick={()=>setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="card">
        {filtered.length===0
          ?<div className="empty"><div className="empty-ico">💰</div><div className="empty-t">No sales</div><div className="empty-s">Tap + to log a sale</div></div>
          :filtered.map((s,i)=>(
            <div key={i} className="row" onClick={()=>setDetail({type:"sale",data:s})}>
              <div className="row-icon" style={{background:s.type==="Direct Dispatch"?C.accentGlow:C.purpleBg}}>{s.type==="Direct Dispatch"?"🚚":"🏭"}</div>
              <div className="row-main">
                <div className="row-t">{s.id} · {s.customer}</div>
                <div className="row-s">{s.product} · {fmtN(s.qty)} units</div>
                <div style={{marginTop:5,display:"flex",gap:6,flexWrap:"wrap"}}>
                  <span className={`badge ${s.status==="Paid on Time"?"bg":s.status==="Overdue"?"br":s.status==="Paid Late"?"ba":"bb"}`}>{s.status}</span>
                  {s.cc&&<span className="badge bp">{s.cc.replace(" Division","")}</span>}
                </div>
              </div>
              <div className="row-r">
                <div className="row-v" style={{color:C.accentLight}}>{fmt(s.taxable*1.18)}</div>
                <div className="row-d">{fmtD(s.date)}</div>
                <div style={{fontSize:11,color:C.green,marginTop:2}}>GM {fmt(s.margin)}</div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}

function InventoryScreen({grns,sales,onAdd,setDetail}){
  const [view,setView]=useState("grn");
  const sc=sales.map(calcSale);
  const summary=PRODUCTS.map(prod=>{
    const totalIn=grns.filter(g=>g.product===prod.name).reduce((a,g)=>a+(+g.qty||0),0);
    const totalOut=sc.filter(s=>s.product===prod.name&&s.type==="Warehouse").reduce((a,x)=>a+x.qty,0);
    const stock=Math.max(0,totalIn-totalOut);
    return {...prod,totalIn,totalOut,stock,value:stock*prod.buy};
  }).filter(p=>p.totalIn>0);

  return(
    <div className="fade screen-pad">
      <div className="s-header"><div className="s-title">Inventory</div><div className="s-sub">Warehouse stock</div></div>
      <div className="pills">
        <button className={`pill ${view==="grn"?"on":"off"}`} onClick={()=>setView("grn")}>GRN Log</button>
        <button className={`pill ${view==="summary"?"on":"off"}`} onClick={()=>setView("summary")}>Stock Summary</button>
      </div>
      {view==="grn"?(
        <div className="card">
          {grns.length===0
            ?<div className="empty"><div className="empty-ico">📦</div><div className="empty-t">No GRNs yet</div></div>
            :grns.map((g,i)=>{
              const days=diffD(g.date);
              const dead=days>90;
              return(
                <div key={i} className="row" onClick={()=>setDetail({type:"grn",data:g})}>
                  <div className="row-icon" style={{background:dead?C.redBg:C.greenBg}}>{dead?"⚠️":"📦"}</div>
                  <div className="row-main">
                    <div className="row-t">{g.id}</div>
                    <div className="row-s">{g.product} · {g.loc}</div>
                    <div style={{marginTop:5}}><span className={`badge ${dead?"br":"bg"}`}>{days}d {dead?"⚠ Dead Stock":"in stock"}</span></div>
                  </div>
                  <div className="row-r">
                    <div className="row-v" style={{color:C.green}}>{fmtN(+g.qty)}</div>
                    <div className="row-d">units</div>
                    <div style={{fontSize:11,color:C.textMuted,marginTop:2}}>{fmtD(g.date)}</div>
                  </div>
                </div>
              );
            })}
        </div>
      ):(
        <div className="card">
          {summary.length===0
            ?<div className="empty"><div className="empty-ico">📊</div><div className="empty-t">No stock data</div></div>
            :summary.map((p,i)=>(
              <div key={i}>
                <div style={{padding:"14px 16px 10px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}>
                    <div>
                      <div style={{fontSize:14,fontWeight:600}}>{p.name}</div>
                      <div style={{fontSize:12,color:C.textMuted,marginTop:2}}>{p.unit} · {fmt(p.buy)}/unit</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:18,fontWeight:700,color:p.stock>0?C.green:C.red}}>{fmtN(p.stock)}</div>
                      <div style={{fontSize:11,color:C.textMuted}}>in stock</div>
                    </div>
                  </div>
                  <div style={{display:"flex",gap:8}}>
                    {[["In",fmtN(p.totalIn),C.accentLight],["Out",fmtN(p.totalOut),C.red],["Value",fmt(p.value),C.green]].map(([lbl,val,col])=>(
                      <div key={lbl} style={{flex:1,background:C.surface,borderRadius:10,padding:"8px 10px",textAlign:"center"}}>
                        <div style={{fontSize:11,color:C.textMuted}}>{lbl}</div>
                        <div style={{fontSize:13,fontWeight:700,color:col,marginTop:2}}>{val}</div>
                      </div>
                    ))}
                  </div>
                </div>
                {i<summary.length-1&&<div className="divider"/>}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

/* ── DETAIL SHEETS ──────────────────────────────────────────────────────────── */
function DetailRows({rows}){
  return(
    <div className="card" style={{margin:"0 16px 12px"}}>
      {rows.filter(Boolean).map(([k,v,style])=>(
        <div key={k} className="dr"><span className="dk">{k}</span><span className="dv" style={style}>{v}</span></div>
      ))}
    </div>
  );
}

function PODetail({data,onClose}){
  const total=data.qty*data.rate;
  return(
    <Modal title="PO Details" onClose={onClose}>
      <DetailRows rows={[
        ["PO Number",data.id],["Date",fmtD(data.date)],["Supplier",data.supplier],
        ["Product",data.product],[`Quantity`,`${fmtN(+data.qty)} ${data.unit}`],
        ["Rate",`₹${data.rate}/unit`],["Total PO Value",fmt(total),{color:C.accentLight,fontSize:16}],
      ]}/>
    </Modal>
  );
}
function PDCDetail({data,onClose}){
  return(
    <Modal title="PDC Details" onClose={onClose}>
      <DetailRows rows={[
        ["PO Number",data.po],["Cheque No",data.cheque],["Date",fmtD(data.date)],
        ["Bank",data.bank],["Amount",fmt(data.amt),{color:C.accentLight}],
        ["Status",data.status,{color:data.status==="Cleared"?C.green:C.amber}],
      ]}/>
    </Modal>
  );
}
function SaleDetail({data,onClose}){
  const s=calcSale(data);
  const sc={color:{Overdue:C.red,"Paid on Time":C.green,"Paid Late":C.amber,Pending:C.textMuted}[s.status]};
  return(
    <Modal title="Invoice Details" onClose={onClose}>
      <DetailRows rows={[
        ["Invoice ID",s.id],["Date",fmtD(s.date)],["Customer",s.customer],
        ["Product",s.product],["Quantity",fmtN(s.qty)],["Rate",`₹${s.rate}/unit`],
        ["Taxable Amount",fmt(s.taxable)],["GST 18%",fmt(s.taxable*.18)],
        ["Total Invoice",fmt(s.taxable*1.18),{color:C.accentLight,fontSize:15}],
        ["Due Date",fmtD(s.dueDate)],["Payment Status",s.status,sc],
        ["Gross Margin",fmt(s.margin),{color:C.green}],
        ["Cost Center",s.cc||"—"],
        s.broker?["Broker",s.broker]:null,
        s.comm>0?["Broker Comm",fmt(s.comm)]:null,
      ]}/>
    </Modal>
  );
}
function GRNDetail({data,onClose}){
  const days=diffD(data.date);
  return(
    <Modal title="GRN Details" onClose={onClose}>
      <DetailRows rows={[
        ["GRN Number",data.id],["Date",fmtD(data.date)],["PO Number",data.po||"—"],
        ["Product",data.product],["Quantity",fmtN(+data.qty)],
        ["Location",data.loc],["Days in Stock",`${days} days`,days>90?{color:C.red}:{}],
        ["Dead Stock",days>90?"⚠ Yes":"No",days>90?{color:C.red}:{}],
      ]}/>
    </Modal>
  );
}

/* ── ROOT ───────────────────────────────────────────────────────────────────── */
export default function App(){
  const [tab,setTab]=useState("dashboard");
  const [pos,setPos]=useState(INIT_PO);
  const [pdcs,setPdcs]=useState(INIT_PDC);
  const [sales,setSales]=useState(INIT_SALES);
  const [grns,setGrns]=useState(INIT_GRN);
  const [modal,setModal]=useState(null);
  const [detail,setDetail]=useState(null);

  const TABS=[
    {k:"dashboard",lbl:"Overview",ico:<Ico.Grid/>},
    {k:"po",       lbl:"PO Log",  ico:<Ico.Doc/>},
    {k:"pdc",      lbl:"PDC",     ico:<Ico.Card/>},
    {k:"sales",    lbl:"Sales",   ico:<Ico.Cash/>},
    {k:"inventory",lbl:"Stock",   ico:<Ico.Box/>},
  ];

  return(
    <>
      <style>{globalStyles}</style>
      <div className="app">
        <div className="screen">
          {tab==="dashboard"&&<DashboardScreen pos={pos} pdcs={pdcs} sales={sales} grns={grns}/>}
          {tab==="po"&&<POScreen pos={pos} onAdd={()=>setModal("po")} setDetail={setDetail}/>}
          {tab==="pdc"&&<PDCScreen pdcs={pdcs} pos={pos} onAdd={()=>setModal("pdc")} setDetail={setDetail}/>}
          {tab==="sales"&&<SalesScreen sales={sales} onAdd={()=>setModal("sales")} setDetail={setDetail}/>}
          {tab==="inventory"&&<InventoryScreen grns={grns} sales={sales} onAdd={()=>setModal("grn")} setDetail={setDetail}/>}
        </div>

        <nav className="nav">
          {TABS.map(t=>(
            <button key={t.k} className={`nav-btn ${tab===t.k?"active":""}`} onClick={()=>setTab(t.k)}>
              {t.ico}{t.lbl}<div className="nav-dot"/>
            </button>
          ))}
        </nav>

        {tab!=="dashboard"&&(
          <button className="fab" onClick={()=>setModal(tab==="po"?"po":tab==="pdc"?"pdc":tab==="sales"?"sales":"grn")}>
            <Ico.Plus/>
          </button>
        )}

        {modal==="po"&&<POModal onClose={()=>setModal(null)} onSave={d=>{setPos(p=>[d,...p]);setModal(null);}}/>}
        {modal==="pdc"&&<PDCModal onClose={()=>setModal(null)} onSave={d=>{setPdcs(p=>[d,...p]);setModal(null);}} poList={pos}/>}
        {modal==="sales"&&<SalesModal onClose={()=>setModal(null)} onSave={d=>{setSales(p=>[d,...p]);setModal(null);}} poList={pos}/>}
        {modal==="grn"&&<GRNModal onClose={()=>setModal(null)} onSave={d=>{setGrns(p=>[d,...p]);setModal(null);}} poList={pos}/>}

        {detail?.type==="po"&&<PODetail data={detail.data} onClose={()=>setDetail(null)}/>}
        {detail?.type==="pdc"&&<PDCDetail data={detail.data} onClose={()=>setDetail(null)}/>}
        {detail?.type==="sale"&&<SaleDetail data={detail.data} onClose={()=>setDetail(null)}/>}
        {detail?.type==="grn"&&<GRNDetail data={detail.data} onClose={()=>setDetail(null)}/>}
      </div>
    </>
  );
}
