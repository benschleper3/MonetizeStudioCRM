import { useState, useEffect } from "react";
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Users, MessageSquare, DollarSign, TrendingUp, Film, Radio,
  BookOpen, Plus, X, ChevronDown, Zap, Eye, Check,
  ArrowUpRight, ArrowDownRight, Target, Send, UserCheck,
  BarChart2, Star, Building2, AlertTriangle, Layers
} from "lucide-react";

// ─── CSS ─────────────────────────────────────────────────────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
:root {
  --bg:#08080B; --surface:#111116; --card:#17171D; --border:#222228;
  --bh:#35353D; --txt:#EAEAEA; --muted:#555560; --dim:#252530;
  --amber:#F59E0B; --a10:rgba(245,158,11,.10); --a20:rgba(245,158,11,.18);
  --green:#22C55E; --g10:rgba(34,197,94,.10);
  --red:#EF4444; --r10:rgba(239,68,68,.10);
  --blue:#60A5FA; --b10:rgba(96,165,250,.10);
  --purple:#A78BFA; --p10:rgba(167,139,250,.10);
  --orange:#FB923C; --o10:rgba(251,146,60,.10);
}
*{box-sizing:border-box;}
body{background:var(--bg);color:var(--txt);font-family:'DM Mono',monospace;margin:0;}
.D{font-family:'Syne',sans-serif;}
::-webkit-scrollbar{width:5px;height:5px;}
::-webkit-scrollbar-track{background:var(--bg);}
::-webkit-scrollbar-thumb{background:var(--dim);border-radius:3px;}
.T{width:100%;border-collapse:collapse;font-size:12px;}
.T th{text-align:left;padding:8px 12px;color:var(--muted);font-size:10px;
  letter-spacing:.08em;text-transform:uppercase;font-weight:500;
  border-bottom:1px solid var(--border);background:var(--surface);
  position:sticky;top:0;z-index:1;}
.T td{padding:10px 12px;border-bottom:1px solid var(--border);vertical-align:middle;}
.T tr:hover td{background:var(--card);}
.T tr:last-child td{border-bottom:none;}
@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes si{from{opacity:0;transform:translateX(-6px)}to{opacity:1;transform:translateX(0)}}
.fi{animation:fi .18s ease;}
.si{animation:si .18s ease;}
.inp{background:var(--surface);border:1px solid var(--border);color:var(--txt);
  padding:8px 12px;border-radius:6px;font-family:'DM Mono',monospace;font-size:12px;
  outline:none;width:100%;transition:border-color .15s;}
.inp:focus{border-color:var(--amber);}
.inp::placeholder{color:var(--muted);}
select.inp option{background:var(--card);}
.btn{background:var(--amber);color:#000;border:none;padding:8px 16px;border-radius:6px;
  font-family:'DM Mono',monospace;font-size:12px;font-weight:500;cursor:pointer;
  transition:opacity .15s;display:inline-flex;align-items:center;gap:6px;}
.btn:hover{opacity:.88;}
.btng{background:transparent;color:var(--muted);border:1px solid var(--border);
  padding:7px 14px;border-radius:6px;font-family:'DM Mono',monospace;font-size:12px;
  cursor:pointer;transition:all .15s;display:inline-flex;align-items:center;gap:6px;}
.btng:hover{border-color:var(--bh);color:var(--txt);}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;
  justify-content:center;z-index:200;backdrop-filter:blur(6px);animation:fi .15s ease;}
.mb{background:var(--card);border:1px solid var(--border);border-radius:12px;
  width:580px;max-width:96vw;max-height:90vh;overflow-y:auto;animation:fi .18s ease;}
.ni{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;
  cursor:pointer;font-size:12px;color:var(--muted);transition:all .15s;border:1px solid transparent;}
.ni:hover{color:var(--txt);background:var(--surface);}
.ni.act{color:var(--txt);background:var(--surface);border-color:var(--border);}
.ni.act svg{color:var(--amber);}
.sc{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:18px 20px;}
.badge{display:inline-flex;align-items:center;padding:3px 8px;border-radius:4px;
  font-size:10px;font-weight:500;letter-spacing:.04em;white-space:nowrap;}
.pc{background:var(--surface);border-radius:10px;border:1px solid var(--border);
  padding:12px;min-height:180px;}
`;

// ─── DATA ─────────────────────────────────────────────────────────────────────
const INIT = {
  clients:[
    {id:1,name:"Jake Austin",niche:"UGC Education",platform:"Instagram",followers:7800,
     engagement:.4,offer:"UGC Creator Accelerator",price:3000,share:30,status:"Active",
     monthlyRev:3000,totalRev:9000,msEarnings:2700,handle:"@jakeaustin",contractStart:"2026-02-01"}
  ],
  outreach:[
    {id:1,name:"Alex Rivera",niche:"Freelancing",platform:"Instagram",followers:28000,engagement:2.1,stage:"DM Sent",date:"2026-04-01",source:"Apify Scrape",notes:""},
    {id:2,name:"Maya Chen",niche:"Agency",platform:"Instagram",followers:45000,engagement:1.8,stage:"Replied",date:"2026-04-03",source:"Manual Search",notes:"Very interested"},
    {id:3,name:"Jordan Lee",niche:"E-Commerce",platform:"TikTok",followers:92000,engagement:3.2,stage:"Call Booked",date:"2026-03-28",source:"Referral",notes:"Call Apr 8"},
    {id:4,name:"Dani Park",niche:"Coaching",platform:"Instagram",followers:18000,engagement:1.4,stage:"Ghosted",date:"2026-03-20",source:"Manual Search",notes:""},
  ],
  revenue:[
    {id:1,month:"Feb 2026",client:"Jake Austin",collected:9000,share:30,msEarnings:2700,adSpend:0,toolCosts:150,netProfit:2550,closes:3,status:"Collected"},
    {id:2,month:"Mar 2026",client:"Jake Austin",collected:3000,share:30,msEarnings:900,adSpend:0,toolCosts:150,netProfit:750,closes:1,status:"Collected"},
  ],
  tasks:[
    {id:1,task:"Build ManyChat qualifier flow",client:"Jake Austin",category:"Tech/Automation",priority:"🔴 Urgent",status:"In Progress",due:"2026-04-08"},
    {id:2,task:"Write 14-day story sequence scripts",client:"Jake Austin",category:"Copywriting",priority:"🟠 High",status:"Not Started",due:"2026-04-10"},
    {id:3,task:"Set up GHL pipeline stages",client:"Jake Austin",category:"Tech/Automation",priority:"🟠 High",status:"Done",due:"2026-04-05"},
    {id:4,task:"Resolve Calendly OAuth issue",client:"Jake Austin",category:"Tech/Automation",priority:"🔴 Urgent",status:"In Progress",due:"2026-04-07"},
  ],
  content:[
    {id:1,hook:"I reviewed 47 UGC portfolios — here's what separates the ones getting paid",platform:"Instagram Reel",pillar:"Pillar 1",stage:"TOF",type:"Insider Reveal",date:"2026-04-01",views:18400,likes:892,comments:134,shares:267,saves:1840,newFollowers:89,dms:12,engagement:2.1,rating:"🔥 Top Performer",boosted:false},
    {id:2,hook:"Day in my life making $3K this month creating UGC content",platform:"Instagram Reel",pillar:"Pillar 2",stage:"TOF",type:"Day in the Life",date:"2026-04-02",views:9200,likes:445,comments:67,shares:89,saves:420,newFollowers:34,dms:4,engagement:1.1,rating:"✅ Good",boosted:false},
    {id:3,hook:"She had zero brand deals. Here's what happened in week 3.",platform:"Instagram Reel",pillar:"Pillar 3",stage:"MOF",type:"Social Proof Drop",date:"2026-04-03",views:6800,likes:312,comments:89,shares:145,saves:280,newFollowers:22,dms:8,engagement:1.2,rating:"✅ Good",boosted:false},
    {id:4,hook:"You don't need 10K followers to get brand deals",platform:"TikTok",pillar:"Pillar 1",stage:"TOF",type:"Myth Bust",date:"2026-04-04",views:24100,likes:1240,comments:203,shares:890,saves:1100,newFollowers:145,dms:0,engagement:3.4,rating:"🔥 Top Performer",boosted:false},
  ],
  dms:[
    {id:1,name:"Sarah M.",stage:"Closed Won",trigger:"2026-04-01",keyword:"BRANDS",source:"Instagram Story",qualified:true,callDate:"2026-04-04",showed:true,outcome:"Closed",revenue:3000,closer:"Jake",objection:""},
    {id:2,name:"Tyler K.",stage:"Call Booked",trigger:"2026-04-03",keyword:"BRANDS",source:"Instagram Reel",qualified:true,callDate:"2026-04-07",showed:false,outcome:"",revenue:0,closer:"Jake",objection:""},
    {id:3,name:"Priya R.",stage:"Qualifying",trigger:"2026-04-04",keyword:"BRANDS",source:"Instagram Story",qualified:false,callDate:"",showed:false,outcome:"",revenue:0,closer:"Jake",objection:""},
    {id:4,name:"Marcus D.",stage:"Not Qualified",trigger:"2026-04-02",keyword:"BRANDS",source:"Instagram Story",qualified:false,callDate:"",showed:false,outcome:"",revenue:0,closer:"Jake",objection:"Just starting out"},
    {id:5,name:"Emma L.",stage:"Follow Up",trigger:"2026-04-03",keyword:"BRANDS",source:"Instagram Story",qualified:true,callDate:"2026-04-05",showed:true,outcome:"Objection - Price",revenue:0,closer:"Jake",objection:"Price concern"},
  ],
  students:[
    {id:1,name:"Sarah M.",enroll:"2026-04-04",offer:"UGC Creator Accelerator",price:3000,payment:"Paid in Full",stage:"Week 1",result:true,resultDetails:"First brand pitch response day 3",resultAmount:0,testimonial:false,type:"None",nps:"Promoter (9-10)",churn:"Low"},
  ],
  stories:[
    {id:1,date:"2026-04-01",views:387,replies:8,polls:12,triggers:3,qualified:1,calls:0,phase:"Problem Awareness",topic:"Most UGC creators leaving $3-5K/mo on table"},
    {id:2,date:"2026-04-02",views:412,replies:11,polls:18,triggers:5,qualified:2,calls:1,phase:"Proof Drop",topic:"Sarah's week 3 result — $1,200 brand deal"},
    {id:3,date:"2026-04-03",views:398,replies:6,polls:9,triggers:2,qualified:1,calls:0,phase:"Myth Bust",topic:"You don't need 10K followers"},
    {id:4,date:"2026-04-04",views:445,replies:14,polls:0,triggers:8,qualified:3,calls:2,phase:"Direct CTA",topic:"Opening 8 spots — DM me BRANDS"},
  ],
  ads:[],
  kpis:[
    {id:1,week:"Mar 30 – Apr 5",start:"2026-03-30",followers:7800,newFollowers:112,engagement:.6,reels:4,tiktoks:4,youtube:0,storyDays:6,avgStoryViews:411,storyReplies:39,triggers:18,dms:12,qualified:7,callsBooked:3,showed:2,showRate:67,closes:1,closeRate:50,revenue:3000,adSpend:0,cpCall:0,topContent:"UGC portfolio reel (18K views)",win:"First close at $3K — Sarah M.",problem:"0.4% engagement rate",priority:"5-7 reels/week + daily stories",health:"⚠️ Needs Attention"},
  ]
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const $=(n)=>n?`$${Number(n).toLocaleString()}`:"$0";
const K=(n)=>n>=1000?`${(n/1000).toFixed(1)}K`:String(n);
const P=(n)=>`${Number(n).toFixed(1)}%`;

const COLORS={
  "Active":"green","Signed":"green","Closed Won":"green","Collected":"green","Done":"green","Paid in Full":"green","Low":"green","Promoter (9-10)":"green","✅ On Track":"green","🔥 Firing":"amber","✅ Good":"green","🔥 Top Performer":"amber",
  "In Progress":"blue","Call Booked":"blue","DM Sent":"blue","Replied":"blue","Qualifying":"blue","Qualified":"blue","Onboarding":"purple","Payment Plan":"blue",
  "Follow Up":"orange","Proposal Sent":"orange","Not Started":"orange","Medium":"orange","😐 Average":"orange","⚠️ Needs Attention":"orange","Partial":"orange","Pending":"orange",
  "Ghosted":"red","Churned":"red","Closed Lost":"red","Not Qualified":"red","Killed":"red","High":"red","📉 Low":"red","🚨 Off Track":"red","Overdue":"red","Call No-Show":"red","Refunded":"red",
  "TOF":"blue","MOF":"amber","BOF":"red",
  "Problem Awareness":"blue","Proof Drop":"green","Myth Bust":"amber","Direct CTA":"red",
  "Pillar 1":"blue","Pillar 2":"green","Pillar 3":"purple","Pillar 4":"red",
};
const CV={green:["var(--g10)","var(--green)"],blue:["var(--b10)","var(--blue)"],amber:["var(--a10)","var(--amber)"],red:["var(--r10)","var(--red)"],orange:["var(--o10)","var(--orange)"],purple:["var(--p10)","var(--purple)"]};

function Badge({label}){
  const c=COLORS[label]||"blue";
  const[bg,fg]=CV[c]||CV.blue;
  return<span className="badge" style={{background:bg,color:fg}}>{label}</span>;
}

const TT={contentStyle:{background:"var(--card)",border:"1px solid var(--border)",borderRadius:8,fontSize:11,fontFamily:"'DM Mono',monospace"},itemStyle:{color:"var(--txt)"},labelStyle:{color:"var(--muted)"}};

function Stat({icon:I,label,value,sub,color="amber",trend}){
  const[bg,fg]=CV[color]||CV.amber;
  return(
    <div className="sc" style={{display:"flex",flexDirection:"column",gap:8}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <span style={{color:"var(--muted)",fontSize:11}}>{label}</span>
        <span style={{background:bg,color:fg,padding:5,borderRadius:6,lineHeight:0}}><I size={13}/></span>
      </div>
      <div className="D" style={{fontSize:26,fontWeight:800,lineHeight:1}}>{value}</div>
      {(sub||trend!==undefined)&&(
        <div style={{fontSize:11,color:"var(--muted)",display:"flex",alignItems:"center",gap:4}}>
          {trend!==undefined&&<span style={{color:trend>0?"var(--green)":"var(--red)",display:"flex",alignItems:"center",gap:2}}>
            {trend>0?<ArrowUpRight size={11}/>:<ArrowDownRight size={11}/>}{Math.abs(trend)}%
          </span>}
          {sub}
        </div>
      )}
    </div>
  );
}

function Hdr({title,sub,btn,onBtn}){
  return(
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}>
      <div>
        <h2 className="D" style={{fontSize:19,fontWeight:800,margin:0,letterSpacing:"-.02em"}}>{title}</h2>
        {sub&&<p style={{color:"var(--muted)",fontSize:12,margin:"4px 0 0"}}>{sub}</p>}
      </div>
      {btn&&<button className="btn" onClick={onBtn}><Plus size={13}/>{btn}</button>}
    </div>
  );
}

function Modal({title,onClose,children}){
  return(
    <div className="ov" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="mb">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px",borderBottom:"1px solid var(--border)"}}>
          <h3 className="D" style={{fontSize:16,fontWeight:800,margin:0}}>{title}</h3>
          <button onClick={onClose} style={{background:"none",border:"none",color:"var(--muted)",cursor:"pointer",padding:4,lineHeight:0}}><X size={16}/></button>
        </div>
        <div style={{padding:20}}>{children}</div>
      </div>
    </div>
  );
}

function FR({label,children}){return<div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:14}}><label style={{fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".06em"}}>{label}</label>{children}</div>;}
function In(p){return<input className="inp" {...p}/>;}
function Sel({children,...p}){return<select className="inp" {...p}>{children}</select>;}
function Empty({icon:I=Zap,msg}){return<div style={{textAlign:"center",padding:"50px 20px",color:"var(--muted)"}}><I size={26} style={{marginBottom:10,opacity:.35}}/><p style={{fontSize:13}}>{msg}</p></div>;}

function Table({children}){return<div style={{background:"var(--card)",borderRadius:10,border:"1px solid var(--border)",overflow:"auto"}}><table className="T">{children}</table></div>;}

// ─── OPERATOR VIEWS ──────────────────────────────────────────────────────────
function OpDash({d}){
  const rev=d.revenue.reduce((s,r)=>s+r.collected,0);
  const earn=d.revenue.reduce((s,r)=>s+r.msEarnings,0);
  const active=d.clients.filter(c=>c.status==="Active").length;
  const leads=d.outreach.filter(o=>!["Ghosted","Not a Fit","Signed"].includes(o.stage)).length;
  const rChart=d.revenue.map(r=>({m:r.month.split(" ")[0],rev:r.collected,earn:r.msEarnings}));
  return(
    <div className="fi">
      <Hdr title="MonetizeStudio Overview" sub="Your operator dashboard — clients, revenue, pipeline"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
        <Stat icon={DollarSign} label="Total Revenue Generated" value={$(rev)} sub="all clients" color="amber"/>
        <Stat icon={TrendingUp} label="MS Earnings" value={$(earn)} sub="your revenue share" color="green"/>
        <Stat icon={Users} label="Active Clients" value={active} sub="on rev share" color="blue"/>
        <Stat icon={Target} label="Open Leads" value={leads} sub="in pipeline" color="purple"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
        <div className="sc">
          <div style={{marginBottom:14,fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".08em"}}>Revenue by Month</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={rChart} style={{fontFamily:"'DM Mono',monospace",fontSize:10}}>
              <XAxis dataKey="m" stroke="var(--dim)" tick={{fill:"var(--muted)",fontSize:10}}/>
              <YAxis stroke="var(--dim)" tick={{fill:"var(--muted)",fontSize:10}} tickFormatter={v=>`$${v/1000}K`}/>
              <Tooltip {...TT} formatter={v=>$(v)}/>
              <Bar dataKey="rev" fill="var(--amber)" radius={[3,3,0,0]} name="Client Revenue"/>
              <Bar dataKey="earn" fill="var(--green)" radius={[3,3,0,0]} name="MS Earnings"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="sc">
          <div style={{marginBottom:14,fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".08em"}}>Outreach Stages</div>
          {["DM Sent","Replied","Call Booked","Call Done","Proposal Sent"].map(stage=>{
            const n=d.outreach.filter(o=>o.stage===stage).length;
            if(!n)return null;
            return<div key={stage} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"1px solid var(--border)"}}>
              <span style={{fontSize:12,color:"var(--muted)"}}>{stage}</span>
              <Badge label={stage}/>
            </div>;
          })}
          <div style={{marginTop:12,fontSize:11,color:"var(--muted)"}}>{leads} active leads total</div>
        </div>
      </div>
    </div>
  );
}

function ClientRoster({d,onAdd}){
  return(
    <div className="fi">
      <Hdr title="Client Roster" sub="All creator clients on revenue share" btn="Add Client" onBtn={onAdd}/>
      <Table>
        <thead><tr><th>Client</th><th>Niche</th><th>Followers</th><th>Engagement</th><th>Offer</th><th>Price</th><th>Rev Share</th><th>Monthly Rev</th><th>Status</th></tr></thead>
        <tbody>
          {d.clients.length===0?<tr><td colSpan={9}><Empty msg="No clients yet."/></td></tr>:
          d.clients.map(c=><tr key={c.id}>
            <td><div style={{fontWeight:500}}>{c.name}</div><div style={{color:"var(--muted)",fontSize:10}}>{c.handle}</div></td>
            <td><Badge label={c.niche}/></td>
            <td style={{color:"var(--amber)"}}>{K(c.followers)}</td>
            <td style={{color:c.engagement<1?"var(--red)":"var(--green)"}}>{P(c.engagement)}</td>
            <td style={{maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:"var(--muted)",fontSize:11}}>{c.offer}</td>
            <td style={{color:"var(--amber)"}}>{$(c.price)}</td>
            <td>{P(c.share)}</td>
            <td style={{color:"var(--green)"}}>{$(c.monthlyRev)}</td>
            <td><Badge label={c.status}/></td>
          </tr>)}
        </tbody>
      </Table>
    </div>
  );
}

function OutreachView({d,onAdd}){
  return(
    <div className="fi">
      <Hdr title="Outreach Pipeline" sub="Prospect tracking from first DM to signed" btn="Add Prospect" onBtn={onAdd}/>
      <Table>
        <thead><tr><th>Name</th><th>Platform</th><th>Followers</th><th>Engagement</th><th>Stage</th><th>Source</th><th>Date</th><th>Notes</th></tr></thead>
        <tbody>
          {d.outreach.map(p=><tr key={p.id}>
            <td><div style={{fontWeight:500}}>{p.name}</div><div style={{color:"var(--muted)",fontSize:10}}>{p.niche}</div></td>
            <td><Badge label={p.platform}/></td>
            <td style={{color:"var(--amber)"}}>{K(p.followers)}</td>
            <td style={{color:p.engagement<1?"var(--red)":p.engagement<2?"var(--amber)":"var(--green)"}}>{P(p.engagement)}</td>
            <td><Badge label={p.stage}/></td>
            <td style={{color:"var(--muted)",fontSize:11}}>{p.source}</td>
            <td style={{color:"var(--muted)",fontSize:11}}>{p.date}</td>
            <td style={{color:"var(--muted)",fontSize:11,maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.notes||"—"}</td>
          </tr>)}
        </tbody>
      </Table>
    </div>
  );
}

function RevView({d,onAdd}){
  const tot=d.revenue.reduce((s,r)=>s+r.collected,0);
  const earn=d.revenue.reduce((s,r)=>s+r.msEarnings,0);
  const net=d.revenue.reduce((s,r)=>s+r.netProfit,0);
  return(
    <div className="fi">
      <Hdr title="Revenue Tracker" sub="Monthly revenue, MS earnings, and net profit" btn="Add Month" onBtn={onAdd}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20}}>
        <Stat icon={DollarSign} label="Total Client Revenue" value={$(tot)} color="amber"/>
        <Stat icon={TrendingUp} label="Total MS Earnings" value={$(earn)} color="green"/>
        <Stat icon={Zap} label="Total Net Profit" value={$(net)} color="blue"/>
      </div>
      <Table>
        <thead><tr><th>Month</th><th>Client</th><th>Revenue</th><th>Share</th><th>MS Earnings</th><th>Ad Spend</th><th>Tools</th><th>Net Profit</th><th>Closes</th><th>Status</th></tr></thead>
        <tbody>
          {d.revenue.map(r=><tr key={r.id}>
            <td style={{fontWeight:500}}>{r.month}</td>
            <td style={{color:"var(--muted)"}}>{r.client}</td>
            <td style={{color:"var(--amber)"}}>{$(r.collected)}</td>
            <td style={{color:"var(--muted)"}}>{P(r.share)}</td>
            <td style={{color:"var(--green)"}}>{$(r.msEarnings)}</td>
            <td style={{color:r.adSpend>0?"var(--red)":"var(--muted)"}}>{$(r.adSpend)}</td>
            <td style={{color:"var(--muted)"}}>{$(r.toolCosts)}</td>
            <td style={{color:"var(--green)",fontWeight:500}}>{$(r.netProfit)}</td>
            <td style={{color:"var(--amber)"}}>{r.closes}</td>
            <td><Badge label={r.status}/></td>
          </tr>)}
        </tbody>
      </Table>
    </div>
  );
}

function TasksView({d,onAdd}){
  return(
    <div className="fi">
      <Hdr title="Deliverables & Tasks" sub="Track work across all clients" btn="Add Task" onBtn={onAdd}/>
      <Table>
        <thead><tr><th>Task</th><th>Client</th><th>Category</th><th>Priority</th><th>Status</th><th>Due</th></tr></thead>
        <tbody>
          {d.tasks.map(t=><tr key={t.id}>
            <td style={{fontWeight:500}}>{t.task}</td>
            <td style={{color:"var(--muted)",fontSize:11}}>{t.client}</td>
            <td><Badge label={t.category}/></td>
            <td style={{fontSize:12}}>{t.priority}</td>
            <td><Badge label={t.status}/></td>
            <td style={{color:t.status!=="Done"&&t.due<"2026-04-08"?"var(--red)":"var(--muted)",fontSize:11}}>{t.due}</td>
          </tr>)}
        </tbody>
      </Table>
    </div>
  );
}

// ─── CLIENT VIEWS ─────────────────────────────────────────────────────────────
function ClientDash({d}){
  const rev=d.dms.filter(x=>x.outcome==="Closed").reduce((s,x)=>s+x.revenue,0);
  const closes=d.dms.filter(x=>x.stage==="Closed Won").length;
  const avgSv=d.stories.length?Math.round(d.stories.reduce((s,x)=>s+x.views,0)/d.stories.length):0;
  const sData=d.stories.map(s=>({dt:s.date.slice(5),views:s.views,trig:s.triggers}));
  const top=[...d.content].sort((a,b)=>b.views-a.views)[0];
  const dmStages=["Closed Won","Call Booked","Follow Up","Qualifying","Not Qualified"];
  return(
    <div className="fi">
      <Hdr title="Jake Austin Dashboard" sub="Real-time performance — content, DMs, sales"/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
        <Stat icon={DollarSign} label="Revenue This Launch" value={$(rev)} sub={`${closes} closes`} color="amber"/>
        <Stat icon={MessageSquare} label="DM Conversations" value={d.dms.length} sub={`${d.dms.filter(x=>x.qualified).length} qualified`} color="blue"/>
        <Stat icon={Film} label="Content Posted" value={d.content.length} sub="tracked pieces" color="purple"/>
        <Stat icon={Eye} label="Avg Story Views" value={avgSv} sub="per day" color="green"/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
        <div className="sc">
          <div style={{marginBottom:12,fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".08em"}}>Daily Story Views + Triggers</div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={sData} style={{fontFamily:"'DM Mono',monospace",fontSize:10}}>
              <defs>
                <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--amber)" stopOpacity={.18}/>
                  <stop offset="95%" stopColor="var(--amber)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="dt" stroke="var(--dim)" tick={{fill:"var(--muted)",fontSize:9}}/>
              <YAxis stroke="var(--dim)" tick={{fill:"var(--muted)",fontSize:9}}/>
              <Tooltip {...TT}/>
              <Area type="monotone" dataKey="views" stroke="var(--amber)" fill="url(#ag)" strokeWidth={2} name="Views"/>
              <Line type="monotone" dataKey="trig" stroke="var(--blue)" strokeWidth={2} dot={false} name="Triggers" strokeDasharray="4 2"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="sc">
          <div style={{marginBottom:14,fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".08em"}}>DM Pipeline Breakdown</div>
          {dmStages.map(stage=>{
            const n=d.dms.filter(x=>x.stage===stage).length;
            const pct=d.dms.length?Math.round(n/d.dms.length*100):0;
            const c=COLORS[stage]||"blue";
            return(
              <div key={stage} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <div style={{fontSize:11,color:"var(--muted)",width:100,flexShrink:0}}>{stage}</div>
                <div style={{flex:1,height:4,background:"var(--dim)",borderRadius:2}}>
                  <div style={{width:`${pct}%`,height:"100%",background:CV[c]?.[1]||"var(--blue)",borderRadius:2,transition:"width .3s"}}/>
                </div>
                <span style={{fontSize:11,color:CV[c]?.[1]||"var(--blue)",width:16,textAlign:"right",flexShrink:0}}>{n}</span>
              </div>
            );
          })}
        </div>
      </div>
      {top&&(
        <div className="sc">
          <div style={{fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:10}}>🔥 Top Content This Week</div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20}}>
            <div style={{flex:1}}>
              <div style={{fontWeight:500,marginBottom:4,fontSize:13}}>{top.hook}</div>
              <div style={{color:"var(--muted)",fontSize:11}}>{top.platform} · {top.type} · {top.date}</div>
            </div>
            <div style={{display:"flex",gap:20}}>
              {[["Views",K(top.views),"amber"],["Saves",top.saves,"blue"],["DMs",top.dms,"green"]].map(([l,v,c])=>(
                <div key={l} style={{textAlign:"right"}}>
                  <div style={{fontSize:10,color:"var(--muted)"}}>{l}</div>
                  <div style={{color:`var(--${c})`,fontWeight:600}}>{v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ContentView({d,onAdd}){
  return(
    <div className="fi">
      <Hdr title="Content Tracker" sub="Every piece of content — performance and pillar breakdown" btn="Log Content" onBtn={onAdd}/>
      <Table>
        <thead><tr><th style={{minWidth:200}}>Hook</th><th>Platform</th><th>Pillar</th><th>Stage</th><th>Date</th><th>Views</th><th>Saves</th><th>Shares</th><th>DMs</th><th>Followers</th><th>ER%</th><th>Rating</th></tr></thead>
        <tbody>
          {d.content.map(c=>(
            <tr key={c.id}>
              <td style={{minWidth:200}}><div style={{fontSize:12,maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.hook}</div><div style={{color:"var(--muted)",fontSize:10}}>{c.type}</div></td>
              <td><Badge label={c.platform}/></td>
              <td><Badge label={c.pillar}/></td>
              <td><Badge label={c.stage}/></td>
              <td style={{color:"var(--muted)",fontSize:11}}>{c.date}</td>
              <td style={{color:"var(--amber)"}}>{K(c.views)}</td>
              <td style={{color:"var(--blue)"}}>{c.saves}</td>
              <td style={{color:"var(--purple)"}}>{c.shares}</td>
              <td style={{color:c.dms>5?"var(--green)":"var(--muted)"}}>{c.dms}</td>
              <td style={{color:"var(--green)"}}>{c.newFollowers}</td>
              <td style={{color:c.engagement>2?"var(--green)":c.engagement>1?"var(--amber)":"var(--red)"}}>{P(c.engagement)}</td>
              <td><Badge label={c.rating}/></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

function DMView({d,onAdd}){
  const board=["Qualifying","Call Booked","Follow Up","Closed Won"];
  return(
    <div className="fi">
      <Hdr title="DM Pipeline" sub="Every lead from keyword trigger to close" btn="Add Lead" onBtn={onAdd}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:20}}>
        {board.map(stage=>{
          const leads=d.dms.filter(x=>x.stage===stage);
          return(
            <div key={stage} className="pc">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                <Badge label={stage}/><span style={{fontSize:11,color:"var(--muted)"}}>{leads.length}</span>
              </div>
              {leads.map(l=>(
                <div key={l.id} style={{background:"var(--card)",border:"1px solid var(--border)",borderRadius:8,padding:10,marginBottom:8}}>
                  <div style={{fontWeight:500,fontSize:12,marginBottom:4}}>{l.name}</div>
                  <div style={{color:"var(--muted)",fontSize:10}}>{l.source}</div>
                  {l.revenue>0&&<div style={{color:"var(--green)",fontSize:11,marginTop:4}}>{$(l.revenue)}</div>}
                  {l.callDate&&<div style={{color:"var(--muted)",fontSize:10,marginTop:2}}>Call: {l.callDate}</div>}
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <Table>
        <thead><tr><th>Name</th><th>Stage</th><th>Source</th><th>Date</th><th>Qualified</th><th>Call</th><th>Showed</th><th>Outcome</th><th>Revenue</th><th>Objection</th></tr></thead>
        <tbody>
          {d.dms.map(dm=>(
            <tr key={dm.id}>
              <td style={{fontWeight:500}}>{dm.name}</td>
              <td><Badge label={dm.stage}/></td>
              <td style={{color:"var(--muted)",fontSize:11}}>{dm.source}</td>
              <td style={{color:"var(--muted)",fontSize:11}}>{dm.trigger}</td>
              <td>{dm.qualified?<span style={{color:"var(--green)"}}>✓</span>:<span style={{color:"var(--muted)"}}>—</span>}</td>
              <td style={{color:"var(--muted)",fontSize:11}}>{dm.callDate||"—"}</td>
              <td>{dm.showed?<span style={{color:"var(--green)"}}>✓</span>:dm.callDate?<span style={{color:"var(--red)"}}>✗</span>:<span style={{color:"var(--muted)"}}>—</span>}</td>
              <td>{dm.outcome?<Badge label={dm.outcome}/>:<span style={{color:"var(--muted)"}}>—</span>}</td>
              <td style={{color:dm.revenue>0?"var(--green)":"var(--muted)"}}>{dm.revenue>0?$(dm.revenue):"—"}</td>
              <td style={{color:"var(--muted)",fontSize:11,maxWidth:120,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{dm.objection||"—"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

function StudentsView({d,onAdd}){
  return(
    <div className="fi">
      <Hdr title="Student Tracker" sub="Enrollment, progress, results, and retention" btn="Add Student" onBtn={onAdd}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}>
        <Stat icon={Users} label="Total Students" value={d.students.length} color="amber"/>
        <Stat icon={Check} label="With Results" value={d.students.filter(s=>s.result).length} color="green"/>
        <Stat icon={Star} label="Testimonials" value={d.students.filter(s=>s.testimonial).length} color="blue"/>
        <Stat icon={DollarSign} label="Total Enrolled" value={$(d.students.reduce((s,x)=>s+x.price,0))} color="purple"/>
      </div>
      <Table>
        <thead><tr><th>Student</th><th>Enrolled</th><th>Price</th><th>Payment</th><th>Progress</th><th>First Result</th><th>Testimonial</th><th>NPS</th><th>Churn Risk</th></tr></thead>
        <tbody>
          {d.students.length===0?<tr><td colSpan={9}><Empty icon={BookOpen} msg="No students enrolled yet."/></td></tr>:
          d.students.map(s=>(
            <tr key={s.id}>
              <td style={{fontWeight:500}}>{s.name}</td>
              <td style={{color:"var(--muted)",fontSize:11}}>{s.enroll}</td>
              <td style={{color:"var(--amber)"}}>{$(s.price)}</td>
              <td><Badge label={s.payment}/></td>
              <td><Badge label={s.stage}/></td>
              <td>{s.result?<div><span style={{color:"var(--green)"}}>✓</span><div style={{color:"var(--muted)",fontSize:10,maxWidth:160}}>{s.resultDetails}</div></div>:<span style={{color:"var(--muted)",fontSize:11}}>Not yet</span>}</td>
              <td><Badge label={s.type}/></td>
              <td><Badge label={s.nps}/></td>
              <td><Badge label={s.churn}/></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

function StoriesView({d,onAdd}){
  const avg=d.stories.length?Math.round(d.stories.reduce((s,x)=>s+x.views,0)/d.stories.length):0;
  const ttrig=d.stories.reduce((s,x)=>s+x.triggers,0);
  const tqual=d.stories.reduce((s,x)=>s+x.qualified,0);
  return(
    <div className="fi">
      <Hdr title="Story Metrics" sub="Daily story performance and DM trigger tracking" btn="Log Day" onBtn={onAdd}/>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}>
        <Stat icon={Eye} label="Avg Story Views" value={avg} sub="per day" color="amber"/>
        <Stat icon={MessageSquare} label="Total Triggers" value={ttrig} sub="keyword DMed" color="blue"/>
        <Stat icon={UserCheck} label="Total Qualified" value={tqual} sub="from stories" color="green"/>
        <Stat icon={Radio} label="Days Tracked" value={d.stories.length} color="purple"/>
      </div>
      <div className="sc" style={{marginBottom:16}}>
        <div style={{marginBottom:12,fontSize:10,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".08em"}}>Story Views Trend</div>
        <ResponsiveContainer width="100%" height={130}>
          <AreaChart data={d.stories.map(s=>({dt:s.date.slice(5),views:s.views,trig:s.triggers}))} style={{fontFamily:"'DM Mono',monospace",fontSize:10}}>
            <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--amber)" stopOpacity={.15}/><stop offset="95%" stopColor="var(--amber)" stopOpacity={0}/></linearGradient></defs>
            <XAxis dataKey="dt" stroke="var(--dim)" tick={{fill:"var(--muted)",fontSize:9}}/>
            <Tooltip {...TT}/>
            <Area type="monotone" dataKey="views" stroke="var(--amber)" fill="url(#sg)" strokeWidth={2} name="Views"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <Table>
        <thead><tr><th>Date</th><th>Phase</th><th>Views</th><th>Replies</th><th>Poll</th><th>Triggers</th><th>Qualified</th><th>Calls</th><th>Topic</th></tr></thead>
        <tbody>
          {d.stories.map(s=>(
            <tr key={s.id}>
              <td style={{color:"var(--muted)",fontSize:11}}>{s.date}</td>
              <td><Badge label={s.phase}/></td>
              <td style={{color:"var(--amber)"}}>{s.views}</td>
              <td style={{color:"var(--blue)"}}>{s.replies}</td>
              <td style={{color:"var(--purple)"}}>{s.polls}</td>
              <td style={{color:s.triggers>3?"var(--green)":"var(--muted)"}}>{s.triggers}</td>
              <td style={{color:s.qualified>0?"var(--green)":"var(--muted)"}}>{s.qualified}</td>
              <td style={{color:s.calls>0?"var(--green)":"var(--muted)"}}>{s.calls}</td>
              <td style={{color:"var(--muted)",fontSize:11,maxWidth:200,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.topic}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

function AdsView({d,onAdd}){
  return(
    <div className="fi">
      <Hdr title="Ad Campaigns" sub="Paid campaign performance and ROI tracking" btn="Add Campaign" onBtn={onAdd}/>
      {d.ads.length===0?
        <div className="sc"><Empty icon={Target} msg="No ad campaigns yet. Profile ads activate in Phase 2 (Month 2) once 3+ reels are proven organic. Cost per call booked is the north star metric."/></div>:
        <Table>
          <thead><tr><th>Campaign</th><th>Type</th><th>Platform</th><th>Spend</th><th>Followers</th><th>CPF</th><th>DMs</th><th>Calls</th><th>Cost/Call</th><th>Closes</th><th>Revenue</th><th>ROAS</th><th>Status</th></tr></thead>
          <tbody>{d.ads.map(a=><tr key={a.id}><td>{a.name}</td></tr>)}</tbody>
        </Table>
      }
    </div>
  );
}

function KPIsView({d,onAdd}){
  const latest=d.kpis[d.kpis.length-1];
  return(
    <div className="fi">
      <Hdr title="Weekly KPIs" sub="Full performance rollup — content, DMs, sales, revenue" btn="Log Week" onBtn={onAdd}/>
      {latest&&(
        <div style={{background:"var(--a10)",border:"1px solid var(--amber)",borderRadius:10,padding:16,marginBottom:20}}>
          <div style={{fontSize:10,color:"var(--amber)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:10}}>Latest — {latest.week}</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
            {[["Engagement",P(latest.engagement)],["Story Views",latest.avgStoryViews],["Triggers",latest.triggers],["Calls Booked",latest.callsBooked],["Closes",latest.closes],["Revenue",$(latest.revenue)]].map(([l,v])=>(
              <div key={l}><div style={{fontSize:10,color:"var(--muted)"}}>{l}</div><div style={{fontWeight:600}}>{v}</div></div>
            ))}
          </div>
          <div style={{marginTop:12,display:"flex",gap:20,flexWrap:"wrap"}}>
            <span><span style={{fontSize:10,color:"var(--muted)"}}>WIN: </span><span style={{fontSize:11}}>{latest.win}</span></span>
            <span><span style={{fontSize:10,color:"var(--red)"}}>PROBLEM: </span><span style={{fontSize:11}}>{latest.problem}</span></span>
          </div>
        </div>
      )}
      <Table>
        <thead><tr><th>Week</th><th>Followers</th><th>New</th><th>ER%</th><th>Reels</th><th>Avg Views</th><th>Triggers</th><th>Qualified</th><th>Calls</th><th>Show%</th><th>Closes</th><th>Close%</th><th>Revenue</th><th>Health</th></tr></thead>
        <tbody>
          {d.kpis.map(k=>(
            <tr key={k.id}>
              <td style={{fontSize:11,fontWeight:500,whiteSpace:"nowrap"}}>{k.week}</td>
              <td style={{color:"var(--amber)"}}>{K(k.followers)}</td>
              <td style={{color:k.newFollowers>100?"var(--green)":"var(--muted)"}}>+{k.newFollowers}</td>
              <td style={{color:k.engagement>1.5?"var(--green)":k.engagement>.8?"var(--amber)":"var(--red)"}}>{P(k.engagement)}</td>
              <td style={{color:k.reels>=5?"var(--green)":"var(--amber)"}}>{k.reels}</td>
              <td style={{color:"var(--amber)"}}>{k.avgStoryViews}</td>
              <td style={{color:k.triggers>10?"var(--green)":"var(--muted)"}}>{k.triggers}</td>
              <td style={{color:"var(--blue)"}}>{k.qualified}</td>
              <td style={{color:k.callsBooked>3?"var(--green)":"var(--muted)"}}>{k.callsBooked}</td>
              <td style={{color:k.showRate>60?"var(--green)":"var(--red)"}}>{P(k.showRate)}</td>
              <td style={{color:k.closes>0?"var(--green)":"var(--muted)"}}>{k.closes}</td>
              <td style={{color:k.closeRate>20?"var(--green)":"var(--amber)"}}>{P(k.closeRate)}</td>
              <td style={{color:"var(--green)",fontWeight:500}}>{$(k.revenue)}</td>
              <td><Badge label={k.health}/></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

// ─── MODALS ───────────────────────────────────────────────────────────────────
function AddContentModal({onClose,onSave}){
  const[f,setF]=useState({hook:"",platform:"Instagram Reel",pillar:"Pillar 1",stage:"TOF",type:"Contrarian Take",date:"",views:"",saves:"",shares:"",likes:"",comments:"",dms:"",newFollowers:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return(
    <Modal title="Log Content" onClose={onClose}>
      <FR label="Hook / Title"><In value={f.hook} onChange={e=>s("hook",e.target.value)} placeholder="Enter the content hook..."/></FR>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Platform"><Sel value={f.platform} onChange={e=>s("platform",e.target.value)}>{["Instagram Reel","Instagram Story","TikTok","YouTube Long-Form","YouTube Short"].map(p=><option key={p}>{p}</option>)}</Sel></FR>
        <FR label="Pillar"><Sel value={f.pillar} onChange={e=>s("pillar",e.target.value)}>{["Pillar 1","Pillar 2","Pillar 3","Pillar 4"].map(p=><option key={p}>{p}</option>)}</Sel></FR>
        <FR label="Funnel Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["TOF","MOF","BOF"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Date Posted"><In type="date" value={f.date} onChange={e=>s("date",e.target.value)}/></FR>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {[["Views","views"],["Saves","saves"],["Shares","shares"],["Likes","likes"],["Comments","comments"],["DMs Generated","dms"]].map(([l,k])=>(
          <FR key={k} label={l}><In type="number" value={f[k]} onChange={e=>s(k,e.target.value)} placeholder="0"/></FR>
        ))}
      </div>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
        <button className="btng" onClick={onClose}>Cancel</button>
        <button className="btn" onClick={()=>onSave({...f,id:Date.now(),views:+f.views||0,saves:+f.saves||0,shares:+f.shares||0,likes:+f.likes||0,comments:+f.comments||0,dms:+f.dms||0,newFollowers:+f.newFollowers||0,engagement:f.views>0?(((+f.likes||0)+(+f.comments||0))/(+f.views)*100).toFixed(1):0,rating:(+f.saves>1000||(+f.views>15000))?"🔥 Top Performer":"✅ Good",boosted:false})}>Save</button>
      </div>
    </Modal>
  );
}

function AddDMModal({onClose,onSave}){
  const[f,setF]=useState({name:"",stage:"Keyword Triggered",trigger:"",keyword:"BRANDS",source:"Instagram Story",qualified:false,callDate:"",outcome:"",revenue:"",closer:"",objection:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return(
    <Modal title="Add DM Lead" onClose={onClose}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Lead Name"><In value={f.name} onChange={e=>s("name",e.target.value)} placeholder="First name + last initial"/></FR>
        <FR label="Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["Keyword Triggered","Qualifying","Qualified","Call Booked","Call Showed","Follow Up","Closed Won","Closed Lost","Not Qualified"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Source"><Sel value={f.source} onChange={e=>s("source",e.target.value)}>{["Instagram Story","Instagram Reel","TikTok","DM Outbound","YouTube"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Trigger Date"><In type="date" value={f.trigger} onChange={e=>s("trigger",e.target.value)}/></FR>
        <FR label="Call Date"><In type="date" value={f.callDate} onChange={e=>s("callDate",e.target.value)}/></FR>
        <FR label="Revenue ($)"><In type="number" value={f.revenue} onChange={e=>s("revenue",e.target.value)} placeholder="0"/></FR>
        <FR label="Closer"><In value={f.closer} onChange={e=>s("closer",e.target.value)} placeholder="e.g. Jake"/></FR>
        <FR label="Outcome"><Sel value={f.outcome} onChange={e=>s("outcome",e.target.value)}><option value="">—</option>{["Closed","Follow Up","Not Interested","No Show","Objection - Price","Objection - Timing"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      </div>
      <FR label="Objection / Notes"><In value={f.objection} onChange={e=>s("objection",e.target.value)} placeholder="Any objections raised..."/></FR>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
        <button className="btng" onClick={onClose}>Cancel</button>
        <button className="btn" onClick={()=>onSave({...f,id:Date.now(),revenue:+f.revenue||0,showed:false})}>Save</button>
      </div>
    </Modal>
  );
}

function AddStudentModal({onClose,onSave}){
  const[f,setF]=useState({name:"",enroll:"",offer:"UGC Creator Accelerator",price:3000,payment:"Paid in Full",stage:"Just Enrolled",result:false,resultDetails:"",resultAmount:0,testimonial:false,type:"None",nps:"Promoter (9-10)",churn:"Low"});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return(
    <Modal title="Add Student" onClose={onClose}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Student Name"><In value={f.name} onChange={e=>s("name",e.target.value)} placeholder="Full name"/></FR>
        <FR label="Enroll Date"><In type="date" value={f.enroll} onChange={e=>s("enroll",e.target.value)}/></FR>
        <FR label="Price Paid ($)"><In type="number" value={f.price} onChange={e=>s("price",+e.target.value)}/></FR>
        <FR label="Payment Type"><Sel value={f.payment} onChange={e=>s("payment",e.target.value)}>{["Paid in Full","Payment Plan","Refunded"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Progress Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["Just Enrolled","Week 1","Week 2","Week 3","Week 4","Week 5","Week 6","Week 7","Week 8","Completed","Dropped Off"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="NPS Score"><Sel value={f.nps} onChange={e=>s("nps",e.target.value)}>{["Promoter (9-10)","Passive (7-8)","Detractor (0-6)"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      </div>
      <FR label="First Result Details"><In value={f.resultDetails} onChange={e=>s("resultDetails",e.target.value)} placeholder="Describe their first win if any..."/></FR>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
        <button className="btng" onClick={onClose}>Cancel</button>
        <button className="btn" onClick={()=>onSave({...f,id:Date.now()})}>Save</button>
      </div>
    </Modal>
  );
}

function AddStoryModal({onClose,onSave}){
  const[f,setF]=useState({date:"",views:"",replies:"",polls:"",triggers:"",qualified:"",calls:"",phase:"Problem Awareness",topic:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return(
    <Modal title="Log Story Day" onClose={onClose}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Date"><In type="date" value={f.date} onChange={e=>s("date",e.target.value)}/></FR>
        <FR label="Phase"><Sel value={f.phase} onChange={e=>s("phase",e.target.value)}>{["Problem Awareness","Proof Drop","Myth Bust","Direct CTA"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {[["Views","views"],["Replies","replies"],["Poll Responses","polls"],["Keyword Triggers","triggers"],["Qualified Leads","qualified"],["Calls Booked","calls"]].map(([l,k])=>(
          <FR key={k} label={l}><In type="number" value={f[k]} onChange={e=>s(k,e.target.value)} placeholder="0"/></FR>
        ))}
      </div>
      <FR label="Story Topic / Focus"><In value={f.topic} onChange={e=>s("topic",e.target.value)} placeholder="What was the story sequence about?"/></FR>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
        <button className="btng" onClick={onClose}>Cancel</button>
        <button className="btn" onClick={()=>onSave({...f,id:Date.now(),views:+f.views||0,replies:+f.replies||0,polls:+f.polls||0,triggers:+f.triggers||0,qualified:+f.qualified||0,calls:+f.calls||0})}>Save</button>
      </div>
    </Modal>
  );
}

function AddKPIModal({onClose,onSave}){
  const[f,setF]=useState({week:"",start:"",followers:"",newFollowers:"",engagement:"",reels:"",tiktoks:"",storyDays:"",avgStoryViews:"",storyReplies:"",triggers:"",dms:"",qualified:"",callsBooked:"",showed:"",closes:"",revenue:"",adSpend:"",topContent:"",win:"",problem:"",priority:"",health:"✅ On Track"});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return(
    <Modal title="Log Weekly KPIs" onClose={onClose}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Week Label"><In value={f.week} onChange={e=>s("week",e.target.value)} placeholder="Apr 6 – Apr 12"/></FR>
        <FR label="Week Start Date"><In type="date" value={f.start} onChange={e=>s("start",e.target.value)}/></FR>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
        {[["Followers","followers"],["New Followers","newFollowers"],["Engagement %","engagement"],["Reels Posted","reels"],["Avg Story Views","avgStoryViews"],["Triggers","triggers"],["Qualified","qualified"],["Calls Booked","callsBooked"],["Closes","closes"],["Revenue $","revenue"]].map(([l,k])=>(
          <FR key={k} label={l}><In type="number" value={f[k]} onChange={e=>s(k,e.target.value)} placeholder="0"/></FR>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Biggest Win"><In value={f.win} onChange={e=>s("win",e.target.value)}/></FR>
        <FR label="Biggest Problem"><In value={f.problem} onChange={e=>s("problem",e.target.value)}/></FR>
      </div>
      <FR label="Overall Health"><Sel value={f.health} onChange={e=>s("health",e.target.value)}>{["🔥 Firing","✅ On Track","⚠️ Needs Attention","🚨 Off Track"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
        <button className="btng" onClick={onClose}>Cancel</button>
        <button className="btn" onClick={()=>{
          const cb=+f.callsBooked||0,sh=+f.showed||0,cl=+f.closes||0;
          onSave({...f,id:Date.now(),followers:+f.followers,newFollowers:+f.newFollowers,engagement:+f.engagement,reels:+f.reels,tiktoks:+f.tiktoks,storyDays:+f.storyDays,avgStoryViews:+f.avgStoryViews,storyReplies:+f.storyReplies,triggers:+f.triggers,dms:+f.dms,qualified:+f.qualified,callsBooked:cb,showed:sh,showRate:cb?Math.round(sh/cb*100):0,closes:cl,closeRate:cb?Math.round(cl/cb*100):0,revenue:+f.revenue,adSpend:+f.adSpend,cpCall:cb?Math.round((+f.adSpend||0)/cb):0,youtube:0});
        }}>Save</button>
      </div>
    </Modal>
  );
}

function AddProspectModal({onClose,onSave}){
  const[f,setF]=useState({name:"",niche:"Freelancing",platform:"Instagram",followers:"",engagement:"",stage:"DM Sent",date:"",source:"Manual Search",notes:""});
  const s=(k,v)=>setF(p=>({...p,[k]:v}));
  return(
    <Modal title="Add Prospect" onClose={onClose}>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <FR label="Name"><In value={f.name} onChange={e=>s("name",e.target.value)} placeholder="Creator name"/></FR>
        <FR label="Niche"><Sel value={f.niche} onChange={e=>s("niche",e.target.value)}>{["Freelancing","Agency","E-Commerce","Trading","Coaching","Other"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Platform"><Sel value={f.platform} onChange={e=>s("platform",e.target.value)}>{["Instagram","TikTok","YouTube"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Followers"><In type="number" value={f.followers} onChange={e=>s("followers",e.target.value)}/></FR>
        <FR label="Engagement %"><In type="number" value={f.engagement} onChange={e=>s("engagement",e.target.value)} step=".1"/></FR>
        <FR label="Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["DM Sent","Replied","Call Booked","Call Done","Proposal Sent","Signed","Ghosted","Not a Fit"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Source"><Sel value={f.source} onChange={e=>s("source",e.target.value)}>{["Manual Search","Apify Scrape","Referral","Inbound"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
        <FR label="Date"><In type="date" value={f.date} onChange={e=>s("date",e.target.value)}/></FR>
      </div>
      <FR label="Notes"><In value={f.notes} onChange={e=>s("notes",e.target.value)} placeholder="Any notes..."/></FR>
      <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
        <button className="btng" onClick={onClose}>Cancel</button>
        <button className="btn" onClick={()=>onSave({...f,id:Date.now(),followers:+f.followers||0,engagement:+f.engagement||0})}>Save</button>
      </div>
    </Modal>
  );
}

// ─── NAV ──────────────────────────────────────────────────────────────────────
const MS_NAV=[
  {id:"dashboard",label:"Overview",icon:BarChart2},
  {id:"clients",label:"Client Roster",icon:Users},
  {id:"outreach",label:"Outreach Pipeline",icon:Send},
  {id:"revenue",label:"Revenue Tracker",icon:DollarSign},
  {id:"tasks",label:"Deliverables",icon:Check},
];
const CL_NAV=[
  {id:"dashboard",label:"Dashboard",icon:BarChart2},
  {id:"content",label:"Content Tracker",icon:Film},
  {id:"dms",label:"DM Pipeline",icon:MessageSquare},
  {id:"students",label:"Students",icon:BookOpen},
  {id:"stories",label:"Story Metrics",icon:Radio},
  {id:"ads",label:"Ad Campaigns",icon:Target},
  {id:"kpis",label:"Weekly KPIs",icon:TrendingUp},
];

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App(){
  const[data,setData]=useState(INIT);
  const[ws,setWs]=useState("monetize");
  const[sec,setSec]=useState("dashboard");
  const[modal,setModal]=useState(null);
  const[wsOpen,setWsOpen]=useState(false);

  useEffect(()=>{
    const st=document.createElement("style");
    st.textContent=CSS;
    document.head.appendChild(st);
    const lk=document.createElement("link");
    lk.rel="stylesheet";
    lk.href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Mono:wght@300;400;500&display=swap";
    document.head.appendChild(lk);
    return()=>{try{document.head.removeChild(st);document.head.removeChild(lk);}catch{}};
  },[]);

  useEffect(()=>{
    (async()=>{try{const r=await window.storage.get("ms_crm");if(r)setData(JSON.parse(r.value));}catch{}})();
  },[]);

  useEffect(()=>{
    (async()=>{try{await window.storage.set("ms_crm",JSON.stringify(data));}catch{}})();
  },[data]);

  const isClient=ws==="jake";
  const nav=isClient?CL_NAV:MS_NAV;
  const WS=[
    {id:"monetize",label:"MonetizeStudio",sub:"Operator View",icon:Building2},
    {id:"jake",label:"Jake Austin",sub:"UGC Creator",icon:Film},
  ];
  const curWs=WS.find(w=>w.id===ws);
  const add=(k,item)=>{setData(d=>({...d,[k]:[...(d[k]||[]),item]}));setModal(null);};

  const renderView=()=>{
    if(isClient){
      switch(sec){
        case"dashboard":return<ClientDash d={data}/>;
        case"content":return<ContentView d={data} onAdd={()=>setModal("content")}/>;
        case"dms":return<DMView d={data} onAdd={()=>setModal("dm")}/>;
        case"students":return<StudentsView d={data} onAdd={()=>setModal("student")}/>;
        case"stories":return<StoriesView d={data} onAdd={()=>setModal("story")}/>;
        case"ads":return<AdsView d={data} onAdd={()=>setModal("ad")}/>;
        case"kpis":return<KPIsView d={data} onAdd={()=>setModal("kpi")}/>;
        default:return null;
      }
    }else{
      switch(sec){
        case"dashboard":return<OpDash d={data}/>;
        case"clients":return<ClientRoster d={data} onAdd={()=>setModal("client")}/>;
        case"outreach":return<OutreachView d={data} onAdd={()=>setModal("prospect")}/>;
        case"revenue":return<RevView d={data} onAdd={()=>setModal("revenue")}/>;
        case"tasks":return<TasksView d={data} onAdd={()=>setModal("task")}/>;
        default:return null;
      }
    }
  };

  return(
    <div style={{display:"flex",height:"100vh",overflow:"hidden",fontFamily:"'DM Mono',monospace",background:"var(--bg)",color:"var(--txt)"}}>
      {/* SIDEBAR */}
      <div style={{width:230,minHeight:"100vh",background:"var(--surface)",borderRight:"1px solid var(--border)",display:"flex",flexDirection:"column",flexShrink:0,position:"sticky",top:0}}>
        {/* Logo */}
        <div style={{padding:"18px 16px 14px",borderBottom:"1px solid var(--border)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,borderRadius:8,background:"var(--amber)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span className="D" style={{fontSize:14,fontWeight:800,color:"#000"}}>M</span>
            </div>
            <div>
              <div className="D" style={{fontSize:14,fontWeight:800,letterSpacing:"-.02em"}}>MonetizeStudio</div>
              <div style={{fontSize:9,color:"var(--muted)",letterSpacing:".08em",textTransform:"uppercase"}}>CRM Platform</div>
            </div>
          </div>
        </div>

        {/* Workspace Switcher */}
        <div style={{padding:"10px 10px",borderBottom:"1px solid var(--border)",position:"relative"}}>
          <div onClick={()=>setWsOpen(o=>!o)} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 10px",borderRadius:8,cursor:"pointer",background:wsOpen?"var(--card)":"transparent",border:"1px solid",borderColor:wsOpen?"var(--border)":"transparent",transition:"all .15s"}}>
            <div style={{width:26,height:26,borderRadius:7,background:"var(--a20)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
              {curWs&&<curWs.icon size={12} color="var(--amber)"/>}
            </div>
            <div style={{flex:1,overflow:"hidden"}}>
              <div style={{fontSize:12,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{curWs?.label}</div>
              <div style={{fontSize:9,color:"var(--muted)"}}>{curWs?.sub}</div>
            </div>
            <ChevronDown size={11} color="var(--muted)" style={{transform:wsOpen?"rotate(180deg)":"none",transition:"transform .15s"}}/>
          </div>
          {wsOpen&&(
            <div style={{position:"absolute",left:10,right:10,top:"calc(100% - 2px)",background:"var(--card)",border:"1px solid var(--border)",borderRadius:8,zIndex:50,overflow:"hidden",boxShadow:"0 8px 24px rgba(0,0,0,.4)"}}>
              {WS.map(w=>(
                <div key={w.id} onClick={()=>{setWs(w.id);setSec("dashboard");setWsOpen(false);}} style={{display:"flex",alignItems:"center",gap:9,padding:"10px 12px",cursor:"pointer",background:w.id===ws?"var(--surface)":"transparent",transition:"background .1s"}}>
                  <div style={{width:22,height:22,borderRadius:6,background:"var(--a10)",display:"flex",alignItems:"center",justifyContent:"center"}}><w.icon size={11} color="var(--amber)"/></div>
                  <div style={{flex:1}}><div style={{fontSize:12}}>{w.label}</div><div style={{fontSize:9,color:"var(--muted)"}}>{w.sub}</div></div>
                  {w.id===ws&&<Check size={11} color="var(--amber)"/>}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Nav */}
        <div style={{padding:"10px 10px",flex:1,overflowY:"auto"}}>
          <div style={{fontSize:9,color:"var(--muted)",textTransform:"uppercase",letterSpacing:".1em",padding:"4px 6px 8px"}}>{isClient?"Client Tools":"Operator"}</div>
          {nav.map(item=>(
            <div key={item.id} className={`ni${sec===item.id?" act":""}`} onClick={()=>setSec(item.id)}>
              <item.icon size={13}/>{item.label}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{padding:"12px 14px",borderTop:"1px solid var(--border)",fontSize:9,color:"var(--muted)"}}>
          <div style={{display:"flex",alignItems:"center",gap:6"}}>
            <div style={{width:6,height:6,borderRadius:"50%",background:"var(--green)",flexShrink:0}}/>
            Data synced locally
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        {/* Topbar */}
        <div style={{height:50,borderBottom:"1px solid var(--border)",display:"flex",alignItems:"center",padding:"0 24px",background:"var(--surface)",flexShrink:0,gap:12}}>
          <span style={{fontSize:11,color:"var(--muted)",flex:1}}>
            {curWs?.label}<span style={{color:"var(--dim)",margin:"0 6px"}}>›</span>
            <span style={{color:"var(--txt)"}}>{nav.find(n=>n.id===sec)?.label}</span>
          </span>
          <div style={{width:28,height:28,borderRadius:"50%",background:"var(--a20)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            <span className="D" style={{fontSize:12,color:"var(--amber)",fontWeight:700}}>B</span>
          </div>
        </div>

        {/* Content */}
        <div key={`${ws}-${sec}`} style={{flex:1,overflowY:"auto",padding:24}}>
          {renderView()}
        </div>
      </div>

      {/* MODALS */}
      {modal==="content"&&<AddContentModal onClose={()=>setModal(null)} onSave={i=>add("content",i)}/>}
      {modal==="dm"&&<AddDMModal onClose={()=>setModal(null)} onSave={i=>add("dms",i)}/>}
      {modal==="student"&&<AddStudentModal onClose={()=>setModal(null)} onSave={i=>add("students",i)}/>}
      {modal==="story"&&<AddStoryModal onClose={()=>setModal(null)} onSave={i=>add("stories",i)}/>}
      {modal==="kpi"&&<AddKPIModal onClose={()=>setModal(null)} onSave={i=>add("kpis",i)}/>}
      {modal==="prospect"&&<AddProspectModal onClose={()=>setModal(null)} onSave={i=>add("outreach",i)}/>}
    </div>
  );
}
