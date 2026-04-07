import { useState, useEffect } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { Users, MessageSquare, DollarSign, TrendingUp, Film, Radio, BookOpen, Plus, X, ChevronDown, Zap, Eye, Check, ArrowUpRight, ArrowDownRight, Target, Send, UserCheck, BarChart2, Star, Building2 } from "lucide-react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Mono:wght@300;400;500&display=swap');
:root{--bg:#08080B;--sf:#111116;--cd:#17171D;--br:#222228;--bh:#35353D;--tx:#EAEAEA;--mu:#555560;--dm:#252530;
--am:#F59E0B;--a1:rgba(245,158,11,.10);--a2:rgba(245,158,11,.18);
--gn:#22C55E;--g1:rgba(34,197,94,.10);--rd:#EF4444;--r1:rgba(239,68,68,.10);
--bl:#60A5FA;--b1:rgba(96,165,250,.10);--pu:#A78BFA;--p1:rgba(167,139,250,.10);--og:#FB923C;--o1:rgba(251,146,60,.10);}
*{box-sizing:border-box;}
body{background:var(--bg);color:var(--tx);font-family:'DM Mono',monospace;margin:0;}
.D{font-family:'Syne',sans-serif;}
::-webkit-scrollbar{width:5px;height:5px;}::-webkit-scrollbar-track{background:var(--bg);}::-webkit-scrollbar-thumb{background:var(--dm);border-radius:3px;}
.T{width:100%;border-collapse:collapse;font-size:12px;}
.T th{text-align:left;padding:8px 12px;color:var(--mu);font-size:10px;letter-spacing:.08em;text-transform:uppercase;font-weight:500;border-bottom:1px solid var(--br);background:var(--sf);position:sticky;top:0;z-index:1;}
.T td{padding:10px 12px;border-bottom:1px solid var(--br);vertical-align:middle;}
.T tr:hover td{background:var(--cd);}
.T tr:last-child td{border-bottom:none;}
@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.fi{animation:fi .18s ease;}
.inp{background:var(--sf);border:1px solid var(--br);color:var(--tx);padding:8px 12px;border-radius:6px;font-family:'DM Mono',monospace;font-size:12px;outline:none;width:100%;transition:border-color .15s;}
.inp:focus{border-color:var(--am);}.inp::placeholder{color:var(--mu);}
select.inp option{background:var(--cd);}
.btn{background:var(--am);color:#000;border:none;padding:8px 16px;border-radius:6px;font-family:'DM Mono',monospace;font-size:12px;font-weight:500;cursor:pointer;transition:opacity .15s;display:inline-flex;align-items:center;gap:6px;}
.btn:hover{opacity:.88;}
.btng{background:transparent;color:var(--mu);border:1px solid var(--br);padding:7px 14px;border-radius:6px;font-family:'DM Mono',monospace;font-size:12px;cursor:pointer;transition:all .15s;display:inline-flex;align-items:center;gap:6px;}
.btng:hover{border-color:var(--bh);color:var(--tx);}
.ov{position:fixed;inset:0;background:rgba(0,0,0,.75);display:flex;align-items:center;justify-content:center;z-index:200;backdrop-filter:blur(6px);}
.mb{background:var(--cd);border:1px solid var(--br);border-radius:12px;width:580px;max-width:96vw;max-height:90vh;overflow-y:auto;}
.ni{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:8px;cursor:pointer;font-size:12px;color:var(--mu);transition:all .15s;border:1px solid transparent;}
.ni:hover{color:var(--tx);background:var(--sf);}
.ni.act{color:var(--tx);background:var(--sf);border-color:var(--br);}
.ni.act svg{color:var(--am);}
.sc{background:var(--cd);border:1px solid var(--br);border-radius:10px;padding:18px 20px;}
.badge{display:inline-flex;align-items:center;padding:3px 8px;border-radius:4px;font-size:10px;font-weight:500;letter-spacing:.04em;white-space:nowrap;}
.pc{background:var(--sf);border-radius:10px;border:1px solid var(--br);padding:12px;min-height:160px;}
`;

const INIT = {
  clients:[{id:1,name:"Jake Austin",niche:"UGC Education",platform:"Instagram",followers:7800,engagement:.4,offer:"UGC Creator Accelerator",price:3000,share:30,status:"Active",monthlyRev:3000,totalRev:9000,msEarnings:2700,handle:"@jakeaustin",contractStart:"2026-02-01"}],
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
    {id:3,task:"Resolve Calendly OAuth issue",client:"Jake Austin",category:"Tech/Automation",priority:"🔴 Urgent",status:"In Progress",due:"2026-04-07"},
    {id:4,task:"Set up GHL pipeline stages",client:"Jake Austin",category:"Tech/Automation",priority:"🟠 High",status:"Done",due:"2026-04-05"},
  ],
  content:[
    {id:1,hook:"I reviewed 47 UGC portfolios — here's what separates the ones getting paid",platform:"Instagram Reel",pillar:"Pillar 1",stage:"TOF",type:"Insider Reveal",date:"2026-04-01",views:18400,likes:892,comments:134,shares:267,saves:1840,newFollowers:89,dms:12,engagement:2.1,rating:"🔥 Top Performer"},
    {id:2,hook:"Day in my life making $3K this month creating UGC content",platform:"Instagram Reel",pillar:"Pillar 2",stage:"TOF",type:"Day in the Life",date:"2026-04-02",views:9200,likes:445,comments:67,shares:89,saves:420,newFollowers:34,dms:4,engagement:1.1,rating:"✅ Good"},
    {id:3,hook:"She had zero brand deals. Here's what happened in week 3.",platform:"Instagram Reel",pillar:"Pillar 3",stage:"MOF",type:"Social Proof Drop",date:"2026-04-03",views:6800,likes:312,comments:89,shares:145,saves:280,newFollowers:22,dms:8,engagement:1.2,rating:"✅ Good"},
    {id:4,hook:"You don't need 10K followers to get brand deals",platform:"TikTok",pillar:"Pillar 1",stage:"TOF",type:"Myth Bust",date:"2026-04-04",views:24100,likes:1240,comments:203,shares:890,saves:1100,newFollowers:145,dms:0,engagement:3.4,rating:"🔥 Top Performer"},
  ],
  dms:[
    {id:1,name:"Sarah M.",stage:"Closed Won",trigger:"2026-04-01",keyword:"BRANDS",source:"Instagram Story",qualified:true,callDate:"2026-04-04",showed:true,outcome:"Closed",revenue:3000,closer:"Jake",objection:""},
    {id:2,name:"Tyler K.",stage:"Call Booked",trigger:"2026-04-03",keyword:"BRANDS",source:"Instagram Reel",qualified:true,callDate:"2026-04-07",showed:false,outcome:"",revenue:0,closer:"Jake",objection:""},
    {id:3,name:"Priya R.",stage:"Qualifying",trigger:"2026-04-04",keyword:"BRANDS",source:"Instagram Story",qualified:false,callDate:"",showed:false,outcome:"",revenue:0,closer:"Jake",objection:""},
    {id:4,name:"Marcus D.",stage:"Not Qualified",trigger:"2026-04-02",keyword:"BRANDS",source:"Instagram Story",qualified:false,callDate:"",showed:false,outcome:"",revenue:0,closer:"Jake",objection:"Just starting out"},
    {id:5,name:"Emma L.",stage:"Follow Up",trigger:"2026-04-03",keyword:"BRANDS",source:"Instagram Story",qualified:true,callDate:"2026-04-05",showed:true,outcome:"Objection - Price",revenue:0,closer:"Jake",objection:"Price concern"},
  ],
  students:[{id:1,name:"Sarah M.",enroll:"2026-04-04",offer:"UGC Creator Accelerator",price:3000,payment:"Paid in Full",stage:"Week 1",result:true,resultDetails:"First brand pitch response day 3",testimonial:false,type:"None",nps:"Promoter (9-10)",churn:"Low"}],
  stories:[
    {id:1,date:"2026-04-01",views:387,replies:8,polls:12,triggers:3,qualified:1,calls:0,phase:"Problem Awareness",topic:"Most UGC creators leaving $3-5K/mo on table"},
    {id:2,date:"2026-04-02",views:412,replies:11,polls:18,triggers:5,qualified:2,calls:1,phase:"Proof Drop",topic:"Sarah's week 3 result — $1,200 brand deal"},
    {id:3,date:"2026-04-03",views:398,replies:6,polls:9,triggers:2,qualified:1,calls:0,phase:"Myth Bust",topic:"You don't need 10K followers"},
    {id:4,date:"2026-04-04",views:445,replies:14,polls:0,triggers:8,qualified:3,calls:2,phase:"Direct CTA",topic:"Opening 8 spots — DM me BRANDS"},
  ],
  ads:[],
  kpis:[{id:1,week:"Mar 30 – Apr 5",start:"2026-03-30",followers:7800,newFollowers:112,engagement:.6,reels:4,tiktoks:4,storyDays:6,avgStoryViews:411,storyReplies:39,triggers:18,qualified:7,callsBooked:3,showed:2,showRate:67,closes:1,closeRate:50,revenue:3000,adSpend:0,topContent:"UGC portfolio reel (18K views)",win:"First close at $3K — Sarah M.",problem:"0.4% engagement rate",health:"⚠️ Needs Attention"}],
};

const $=n=>n?`$${Number(n).toLocaleString()}`:"$0";
const K=n=>n>=1000?`${(n/1000).toFixed(1)}K`:String(n);
const P=n=>`${Number(n).toFixed(1)}%`;
const COLS={"Active":"green","Signed":"green","Closed Won":"green","Collected":"green","Done":"green","Paid in Full":"green","Low":"green","Promoter (9-10)":"green","✅ On Track":"green","✅ Good":"green","🔥 Top Performer":"amber","🔥 Firing":"amber","In Progress":"blue","Call Booked":"blue","DM Sent":"blue","Replied":"blue","Qualifying":"blue","Qualified":"blue","Payment Plan":"blue","Follow Up":"orange","Not Started":"orange","Medium":"orange","😐 Average":"orange","⚠️ Needs Attention":"orange","Ghosted":"red","Churned":"red","Closed Lost":"red","Not Qualified":"red","High":"red","📉 Low":"red","🚨 Off Track":"red","TOF":"blue","MOF":"amber","BOF":"red","Problem Awareness":"blue","Proof Drop":"green","Myth Bust":"amber","Direct CTA":"red","Pillar 1":"blue","Pillar 2":"green","Pillar 3":"purple","Pillar 4":"red"};
const CV={green:["var(--g1)","var(--gn)"],blue:["var(--b1)","var(--bl)"],amber:["var(--a1)","var(--am)"],red:["var(--r1)","var(--rd)"],orange:["var(--o1)","var(--og)"],purple:["var(--p1)","var(--pu)"]};
const TT={contentStyle:{background:"var(--cd)",border:"1px solid var(--br)",borderRadius:8,fontSize:11,fontFamily:"'DM Mono',monospace"},itemStyle:{color:"var(--tx)"},labelStyle:{color:"var(--mu)"}};

function Badge({label}){const c=COLS[label]||"blue";const[bg,fg]=CV[c]||CV.blue;return<span className="badge" style={{background:bg,color:fg}}>{label}</span>;}
function Stat({icon:I,label,value,sub,color="amber"}){const[bg,fg]=CV[color]||CV.amber;return<div className="sc" style={{display:"flex",flexDirection:"column",gap:8}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}><span style={{color:"var(--mu)",fontSize:11}}>{label}</span><span style={{background:bg,color:fg,padding:5,borderRadius:6,lineHeight:0}}><I size={13}/></span></div><div className="D" style={{fontSize:26,fontWeight:800,lineHeight:1}}>{value}</div>{sub&&<div style={{fontSize:11,color:"var(--mu)"}}>{sub}</div>}</div>;}
function Hdr({title,sub,btn,onBtn}){return<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:20}}><div><h2 className="D" style={{fontSize:19,fontWeight:800,margin:0,letterSpacing:"-.02em"}}>{title}</h2>{sub&&<p style={{color:"var(--mu)",fontSize:12,margin:"4px 0 0"}}>{sub}</p>}</div>{btn&&<button className="btn" onClick={onBtn}><Plus size={13}/>{btn}</button>}</div>;}
function Tbl({children}){return<div style={{background:"var(--cd)",borderRadius:10,border:"1px solid var(--br)",overflow:"auto"}}><table className="T">{children}</table></div>;}
function Modal({title,onClose,children}){return<div className="ov" onClick={e=>e.target===e.currentTarget&&onClose()}><div className="mb"><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 20px",borderBottom:"1px solid var(--br)"}}><h3 className="D" style={{fontSize:16,fontWeight:800,margin:0}}>{title}</h3><button onClick={onClose} style={{background:"none",border:"none",color:"var(--mu)",cursor:"pointer",padding:4,lineHeight:0}}><X size={16}/></button></div><div style={{padding:20}}>{children}</div></div></div>;}
function FR({label,children}){return<div style={{display:"flex",flexDirection:"column",gap:5,marginBottom:14}}><label style={{fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".06em"}}>{label}</label>{children}</div>;}
function In(p){return<input className="inp" {...p}/>;}
function Sel({children,...p}){return<select className="inp" {...p}>{children}</select>;}
function Empty({icon:I=Zap,msg}){return<div style={{textAlign:"center",padding:"50px 20px",color:"var(--mu)"}}><I size={26} style={{marginBottom:10,opacity:.35}}/><p style={{fontSize:13}}>{msg}</p></div>;}

// ── OPERATOR VIEWS ────────────────────────────────────────────────────────────
function OpDash({d}){
  const rev=d.revenue.reduce((s,r)=>s+r.collected,0),earn=d.revenue.reduce((s,r)=>s+r.msEarnings,0);
  const active=d.clients.filter(c=>c.status==="Active").length,leads=d.outreach.filter(o=>!["Ghosted","Not a Fit","Signed"].includes(o.stage)).length;
  const rc=d.revenue.map(r=>({m:r.month.split(" ")[0],rev:r.collected,earn:r.msEarnings}));
  return<div className="fi"><Hdr title="MonetizeStudio Overview" sub="Operator dashboard — clients, revenue, pipeline"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
      <Stat icon={DollarSign} label="Total Revenue Generated" value={$(rev)} sub="all clients" color="amber"/>
      <Stat icon={TrendingUp} label="MS Earnings" value={$(earn)} sub="revenue share" color="green"/>
      <Stat icon={Users} label="Active Clients" value={active} color="blue"/>
      <Stat icon={Target} label="Open Leads" value={leads} sub="in pipeline" color="purple"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:16}}>
      <div className="sc"><div style={{marginBottom:12,fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".08em"}}>Revenue by Month</div>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={rc} style={{fontFamily:"'DM Mono',monospace",fontSize:10}}>
            <XAxis dataKey="m" stroke="var(--dm)" tick={{fill:"var(--mu)",fontSize:10}}/>
            <YAxis stroke="var(--dm)" tick={{fill:"var(--mu)",fontSize:10}} tickFormatter={v=>`$${v/1000}K`}/>
            <Tooltip {...TT} formatter={v=>$(v)}/>
            <Bar dataKey="rev" fill="var(--am)" radius={[3,3,0,0]} name="Client Revenue"/>
            <Bar dataKey="earn" fill="var(--gn)" radius={[3,3,0,0]} name="MS Earnings"/>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="sc"><div style={{marginBottom:14,fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".08em"}}>Outreach Stages</div>
        {["DM Sent","Replied","Call Booked","Call Done","Proposal Sent"].map(st=>{const n=d.outreach.filter(o=>o.stage===st).length;return n?<div key={st} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"7px 0",borderBottom:"1px solid var(--br)"}}><span style={{fontSize:12,color:"var(--mu)"}}>{st}</span><Badge label={st}/></div>:null;})}
        <div style={{marginTop:12,fontSize:11,color:"var(--mu)"}}>{leads} active leads</div>
      </div>
    </div>
  </div>;
}
function ClientRoster({d,onAdd}){return<div className="fi"><Hdr title="Client Roster" sub="All creator clients on revenue share" btn="Add Client" onBtn={onAdd}/><Tbl><thead><tr><th>Client</th><th>Niche</th><th>Followers</th><th>Engagement</th><th>Offer</th><th>Price</th><th>Rev Share</th><th>Monthly Rev</th><th>Status</th></tr></thead><tbody>{d.clients.length===0?<tr><td colSpan={9}><Empty msg="No clients yet."/></td></tr>:d.clients.map(c=><tr key={c.id}><td><div style={{fontWeight:500}}>{c.name}</div><div style={{color:"var(--mu)",fontSize:10}}>{c.handle}</div></td><td><Badge label={c.niche}/></td><td style={{color:"var(--am)"}}>{K(c.followers)}</td><td style={{color:c.engagement<1?"var(--rd)":"var(--gn)"}}>{P(c.engagement)}</td><td style={{maxWidth:160,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:"var(--mu)",fontSize:11}}>{c.offer}</td><td style={{color:"var(--am)"}}>{$(c.price)}</td><td>{P(c.share)}</td><td style={{color:"var(--gn)"}}>{$(c.monthlyRev)}</td><td><Badge label={c.status}/></td></tr>)}</tbody></Tbl></div>;}
function OutreachView({d,onAdd}){return<div className="fi"><Hdr title="Outreach Pipeline" sub="Prospect tracking from first DM to signed" btn="Add Prospect" onBtn={onAdd}/><Tbl><thead><tr><th>Name</th><th>Platform</th><th>Followers</th><th>Engagement</th><th>Stage</th><th>Source</th><th>Date</th><th>Notes</th></tr></thead><tbody>{d.outreach.map(p=><tr key={p.id}><td><div style={{fontWeight:500}}>{p.name}</div><div style={{color:"var(--mu)",fontSize:10}}>{p.niche}</div></td><td><Badge label={p.platform}/></td><td style={{color:"var(--am)"}}>{K(p.followers)}</td><td style={{color:p.engagement<1?"var(--rd)":p.engagement<2?"var(--am)":"var(--gn)"}}>{P(p.engagement)}</td><td><Badge label={p.stage}/></td><td style={{color:"var(--mu)",fontSize:11}}>{p.source}</td><td style={{color:"var(--mu)",fontSize:11}}>{p.date}</td><td style={{color:"var(--mu)",fontSize:11,maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{p.notes||"—"}</td></tr>)}</tbody></Tbl></div>;}
function RevView({d}){const tot=d.revenue.reduce((s,r)=>s+r.collected,0),earn=d.revenue.reduce((s,r)=>s+r.msEarnings,0),net=d.revenue.reduce((s,r)=>s+r.netProfit,0);return<div className="fi"><Hdr title="Revenue Tracker" sub="Monthly revenue, MS earnings, and net profit"/><div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20}}><Stat icon={DollarSign} label="Total Revenue" value={$(tot)} color="amber"/><Stat icon={TrendingUp} label="MS Earnings" value={$(earn)} color="green"/><Stat icon={Zap} label="Net Profit" value={$(net)} color="blue"/></div><Tbl><thead><tr><th>Month</th><th>Client</th><th>Revenue</th><th>Share</th><th>MS Earnings</th><th>Ad Spend</th><th>Tools</th><th>Net Profit</th><th>Closes</th><th>Status</th></tr></thead><tbody>{d.revenue.map(r=><tr key={r.id}><td style={{fontWeight:500}}>{r.month}</td><td style={{color:"var(--mu)"}}>{r.client}</td><td style={{color:"var(--am)"}}>{$(r.collected)}</td><td style={{color:"var(--mu)"}}>{P(r.share)}</td><td style={{color:"var(--gn)"}}>{$(r.msEarnings)}</td><td style={{color:r.adSpend>0?"var(--rd)":"var(--mu)"}}>{$(r.adSpend)}</td><td style={{color:"var(--mu)"}}>{$(r.toolCosts)}</td><td style={{color:"var(--gn)",fontWeight:500}}>{$(r.netProfit)}</td><td style={{color:"var(--am)"}}>{r.closes}</td><td><Badge label={r.status}/></td></tr>)}</tbody></Tbl></div>;}
function TasksView({d,onAdd}){return<div className="fi"><Hdr title="Deliverables & Tasks" sub="Track work across all clients" btn="Add Task" onBtn={onAdd}/><Tbl><thead><tr><th>Task</th><th>Client</th><th>Category</th><th>Priority</th><th>Status</th><th>Due</th></tr></thead><tbody>{d.tasks.map(t=><tr key={t.id}><td style={{fontWeight:500}}>{t.task}</td><td style={{color:"var(--mu)",fontSize:11}}>{t.client}</td><td><Badge label={t.category}/></td><td style={{fontSize:12}}>{t.priority}</td><td><Badge label={t.status}/></td><td style={{color:t.status!=="Done"&&t.due<"2026-04-08"?"var(--rd)":"var(--mu)",fontSize:11}}>{t.due}</td></tr>)}</tbody></Tbl></div>;}

// ── CLIENT VIEWS ─────────────────────────────────────────────────────────────
function ClientDash({d}){
  const rev=d.dms.filter(x=>x.outcome==="Closed").reduce((s,x)=>s+x.revenue,0);
  const closes=d.dms.filter(x=>x.stage==="Closed Won").length;
  const avgSv=d.stories.length?Math.round(d.stories.reduce((s,x)=>s+x.views,0)/d.stories.length):0;
  const sData=d.stories.map(s=>({dt:s.date.slice(5),views:s.views,trig:s.triggers}));
  const top=[...d.content].sort((a,b)=>b.views-a.views)[0];
  return<div className="fi"><Hdr title="Jake Austin Dashboard" sub="Real-time performance across all channels"/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:24}}>
      <Stat icon={DollarSign} label="Revenue This Launch" value={$(rev)} sub={`${closes} closes`} color="amber"/>
      <Stat icon={MessageSquare} label="DM Conversations" value={d.dms.length} sub={`${d.dms.filter(x=>x.qualified).length} qualified`} color="blue"/>
      <Stat icon={Film} label="Content Posted" value={d.content.length} sub="tracked" color="purple"/>
      <Stat icon={Eye} label="Avg Story Views" value={avgSv} sub="per day" color="green"/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:16}}>
      <div className="sc"><div style={{marginBottom:12,fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".08em"}}>Daily Story Views + DM Triggers</div>
        <ResponsiveContainer width="100%" height={170}>
          <AreaChart data={sData} style={{fontFamily:"'DM Mono',monospace",fontSize:10}}>
            <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--am)" stopOpacity={.18}/><stop offset="95%" stopColor="var(--am)" stopOpacity={0}/></linearGradient></defs>
            <XAxis dataKey="dt" stroke="var(--dm)" tick={{fill:"var(--mu)",fontSize:9}}/><YAxis stroke="var(--dm)" tick={{fill:"var(--mu)",fontSize:9}}/>
            <Tooltip {...TT}/>
            <Area type="monotone" dataKey="views" stroke="var(--am)" fill="url(#ag)" strokeWidth={2} name="Views"/>
            <Area type="monotone" dataKey="trig" stroke="var(--bl)" fill="none" strokeWidth={2} name="Triggers" strokeDasharray="4 2"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="sc"><div style={{marginBottom:14,fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".08em"}}>DM Pipeline</div>
        {["Closed Won","Call Booked","Follow Up","Qualifying","Not Qualified"].map(st=>{
          const n=d.dms.filter(x=>x.stage===st).length,pct=d.dms.length?Math.round(n/d.dms.length*100):0;
          const c=COLS[st]||"blue";
          return<div key={st} style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
            <div style={{fontSize:11,color:"var(--mu)",width:96,flexShrink:0}}>{st}</div>
            <div style={{flex:1,height:4,background:"var(--dm)",borderRadius:2}}><div style={{width:`${pct}%`,height:"100%",background:CV[c]?.[1]||"var(--bl)",borderRadius:2}}/></div>
            <span style={{fontSize:11,color:CV[c]?.[1]||"var(--bl)",width:16,textAlign:"right",flexShrink:0}}>{n}</span>
          </div>;
        })}
      </div>
    </div>
    {top&&<div className="sc"><div style={{fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:10}}>🔥 Top Content</div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20}}>
        <div style={{flex:1}}><div style={{fontWeight:500,marginBottom:4,fontSize:13}}>{top.hook}</div><div style={{color:"var(--mu)",fontSize:11}}>{top.platform} · {top.type} · {top.date}</div></div>
        <div style={{display:"flex",gap:20}}>{[["Views",K(top.views),"am"],["Saves",top.saves,"bl"],["DMs",top.dms,"gn"]].map(([l,v,c])=><div key={l} style={{textAlign:"right"}}><div style={{fontSize:10,color:"var(--mu)"}}>{l}</div><div style={{color:`var(--${c})`,fontWeight:600}}>{v}</div></div>)}</div>
      </div>
    </div>}
  </div>;
}

function ContentView({d,onAdd}){return<div className="fi"><Hdr title="Content Tracker" sub="Every piece of content — performance and pillar breakdown" btn="Log Content" onBtn={onAdd}/><Tbl><thead><tr><th style={{minWidth:200}}>Hook</th><th>Platform</th><th>Pillar</th><th>Stage</th><th>Date</th><th>Views</th><th>Saves</th><th>Shares</th><th>DMs</th><th>Followers</th><th>ER%</th><th>Rating</th></tr></thead><tbody>{d.content.map(c=><tr key={c.id}><td style={{minWidth:200}}><div style={{fontSize:12,maxWidth:220,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.hook}</div><div style={{color:"var(--mu)",fontSize:10}}>{c.type}</div></td><td><Badge label={c.platform}/></td><td><Badge label={c.pillar}/></td><td><Badge label={c.stage}/></td><td style={{color:"var(--mu)",fontSize:11}}>{c.date}</td><td style={{color:"var(--am)"}}>{K(c.views)}</td><td style={{color:"var(--bl)"}}>{c.saves}</td><td style={{color:"var(--pu)"}}>{c.shares}</td><td style={{color:c.dms>5?"var(--gn)":"var(--mu)"}}>{c.dms}</td><td style={{color:"var(--gn)"}}>{c.newFollowers}</td><td style={{color:c.engagement>2?"var(--gn)":c.engagement>1?"var(--am)":"var(--rd)"}}>{P(c.engagement)}</td><td><Badge label={c.rating}/></td></tr>)}</tbody></Tbl></div>;}

function DMView({d,onAdd}){
  const board=["Qualifying","Call Booked","Follow Up","Closed Won"];
  return<div className="fi"><Hdr title="DM Pipeline" sub="Every lead from keyword trigger to close" btn="Add Lead" onBtn={onAdd}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:20}}>
      {board.map(st=>{const leads=d.dms.filter(x=>x.stage===st);return<div key={st} className="pc">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}><Badge label={st}/><span style={{fontSize:11,color:"var(--mu)"}}>{leads.length}</span></div>
        {leads.map(l=><div key={l.id} style={{background:"var(--cd)",border:"1px solid var(--br)",borderRadius:8,padding:10,marginBottom:8}}>
          <div style={{fontWeight:500,fontSize:12,marginBottom:4}}>{l.name}</div><div style={{color:"var(--mu)",fontSize:10}}>{l.source}</div>
          {l.revenue>0&&<div style={{color:"var(--gn)",fontSize:11,marginTop:4}}>{$(l.revenue)}</div>}
          {l.callDate&&<div style={{color:"var(--mu)",fontSize:10,marginTop:2}}>Call: {l.callDate}</div>}
        </div>)}
      </div>;})}
    </div>
    <Tbl><thead><tr><th>Name</th><th>Stage</th><th>Source</th><th>Date</th><th>Qualified</th><th>Call Date</th><th>Showed</th><th>Outcome</th><th>Revenue</th><th>Objection</th></tr></thead><tbody>{d.dms.map(dm=><tr key={dm.id}><td style={{fontWeight:500}}>{dm.name}</td><td><Badge label={dm.stage}/></td><td style={{color:"var(--mu)",fontSize:11}}>{dm.source}</td><td style={{color:"var(--mu)",fontSize:11}}>{dm.trigger}</td><td>{dm.qualified?<span style={{color:"var(--gn)"}}>✓</span>:<span style={{color:"var(--mu)"}}>—</span>}</td><td style={{color:"var(--mu)",fontSize:11}}>{dm.callDate||"—"}</td><td>{dm.showed?<span style={{color:"var(--gn)"}}>✓</span>:dm.callDate?<span style={{color:"var(--rd)"}}>✗</span>:<span style={{color:"var(--mu)"}}>—</span>}</td><td>{dm.outcome?<Badge label={dm.outcome}/>:<span style={{color:"var(--mu)"}}>—</span>}</td><td style={{color:dm.revenue>0?"var(--gn)":"var(--mu)"}}>{dm.revenue>0?$(dm.revenue):"—"}</td><td style={{color:"var(--mu)",fontSize:11,maxWidth:130,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{dm.objection||"—"}</td></tr>)}</tbody></Tbl>
  </div>;
}

function StudentsView({d,onAdd}){return<div className="fi"><Hdr title="Student Tracker" sub="Enrollment, progress, results, and retention" btn="Add Student" onBtn={onAdd}/><div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}><Stat icon={Users} label="Total Students" value={d.students.length} color="amber"/><Stat icon={Check} label="With Results" value={d.students.filter(s=>s.result).length} color="green"/><Stat icon={Star} label="Testimonials" value={d.students.filter(s=>s.testimonial).length} color="blue"/><Stat icon={DollarSign} label="Total Enrolled" value={$(d.students.reduce((s,x)=>s+x.price,0))} color="purple"/></div><Tbl><thead><tr><th>Student</th><th>Enrolled</th><th>Price</th><th>Payment</th><th>Progress</th><th>First Result</th><th>Testimonial</th><th>NPS</th><th>Churn Risk</th></tr></thead><tbody>{d.students.length===0?<tr><td colSpan={9}><Empty icon={BookOpen} msg="No students yet."/></td></tr>:d.students.map(s=><tr key={s.id}><td style={{fontWeight:500}}>{s.name}</td><td style={{color:"var(--mu)",fontSize:11}}>{s.enroll}</td><td style={{color:"var(--am)"}}>{$(s.price)}</td><td><Badge label={s.payment}/></td><td><Badge label={s.stage}/></td><td>{s.result?<div><span style={{color:"var(--gn)"}}>✓</span><div style={{color:"var(--mu)",fontSize:10,maxWidth:160}}>{s.resultDetails}</div></div>:<span style={{color:"var(--mu)",fontSize:11}}>Not yet</span>}</td><td><Badge label={s.type}/></td><td><Badge label={s.nps}/></td><td><Badge label={s.churn}/></td></tr>)}</tbody></Tbl></div>;}

function StoriesView({d,onAdd}){
  const avg=d.stories.length?Math.round(d.stories.reduce((s,x)=>s+x.views,0)/d.stories.length):0;
  return<div className="fi"><Hdr title="Story Metrics" sub="Daily story performance and DM trigger tracking" btn="Log Day" onBtn={onAdd}/>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20}}>
      <Stat icon={Eye} label="Avg Story Views" value={avg} sub="per day" color="amber"/>
      <Stat icon={MessageSquare} label="Total Triggers" value={d.stories.reduce((s,x)=>s+x.triggers,0)} sub="keyword DMed" color="blue"/>
      <Stat icon={UserCheck} label="Total Qualified" value={d.stories.reduce((s,x)=>s+x.qualified,0)} sub="from stories" color="green"/>
      <Stat icon={Radio} label="Days Tracked" value={d.stories.length} color="purple"/>
    </div>
    <div className="sc" style={{marginBottom:16}}><div style={{marginBottom:12,fontSize:10,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".08em"}}>Views Trend</div>
      <ResponsiveContainer width="100%" height={130}>
        <AreaChart data={d.stories.map(s=>({dt:s.date.slice(5),views:s.views}))} style={{fontFamily:"'DM Mono',monospace",fontSize:10}}>
          <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="var(--am)" stopOpacity={.15}/><stop offset="95%" stopColor="var(--am)" stopOpacity={0}/></linearGradient></defs>
          <XAxis dataKey="dt" stroke="var(--dm)" tick={{fill:"var(--mu)",fontSize:9}}/><Tooltip {...TT}/>
          <Area type="monotone" dataKey="views" stroke="var(--am)" fill="url(#sg)" strokeWidth={2} name="Views"/>
        </AreaChart>
      </ResponsiveContainer>
    </div>
    <Tbl><thead><tr><th>Date</th><th>Phase</th><th>Views</th><th>Replies</th><th>Polls</th><th>Triggers</th><th>Qualified</th><th>Calls</th><th>Topic</th></tr></thead><tbody>{d.stories.map(s=><tr key={s.id}><td style={{color:"var(--mu)",fontSize:11}}>{s.date}</td><td><Badge label={s.phase}/></td><td style={{color:"var(--am)"}}>{s.views}</td><td style={{color:"var(--bl)"}}>{s.replies}</td><td style={{color:"var(--pu)"}}>{s.polls}</td><td style={{color:s.triggers>3?"var(--gn)":"var(--mu)"}}>{s.triggers}</td><td style={{color:s.qualified>0?"var(--gn)":"var(--mu)"}}>{s.qualified}</td><td style={{color:s.calls>0?"var(--gn)":"var(--mu)"}}>{s.calls}</td><td style={{color:"var(--mu)",fontSize:11,maxWidth:200,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.topic}</td></tr>)}</tbody></Tbl>
  </div>;
}

function AdsView({d,onAdd}){return<div className="fi"><Hdr title="Ad Campaigns" sub="Paid campaign performance and ROI tracking" btn="Add Campaign" onBtn={onAdd}/>{d.ads.length===0?<div className="sc"><Empty icon={Target} msg="No campaigns yet. Profile ads activate in Phase 2 (Month 2) once 3+ reels are proven organic. Cost per call booked is your north star metric."/></div>:<Tbl><thead><tr><th>Campaign</th><th>Platform</th><th>Spend</th><th>Followers</th><th>CPF</th><th>DMs</th><th>Calls</th><th>Cost/Call</th><th>Closes</th><th>Revenue</th><th>ROAS</th></tr></thead><tbody/></Tbl>}</div>;}

function KPIsView({d,onAdd}){
  const latest=d.kpis[d.kpis.length-1];
  return<div className="fi"><Hdr title="Weekly KPIs" sub="Full performance rollup — content, DMs, sales, revenue" btn="Log Week" onBtn={onAdd}/>
    {latest&&<div style={{background:"var(--a1)",border:"1px solid var(--am)",borderRadius:10,padding:16,marginBottom:20}}>
      <div style={{fontSize:10,color:"var(--am)",textTransform:"uppercase",letterSpacing:".08em",marginBottom:10}}>Latest — {latest.week}</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
        {[["Engagement",P(latest.engagement)],["Story Views",latest.avgStoryViews],["Triggers",latest.triggers],["Calls",latest.callsBooked],["Closes",latest.closes],["Revenue",$(latest.revenue)]].map(([l,v])=><div key={l}><div style={{fontSize:10,color:"var(--mu)"}}>{l}</div><div style={{fontWeight:600}}>{v}</div></div>)}
      </div>
      <div style={{marginTop:12,display:"flex",gap:20,flexWrap:"wrap"}}>
        <span><span style={{fontSize:10,color:"var(--mu)"}}>WIN: </span><span style={{fontSize:11}}>{latest.win}</span></span>
        <span><span style={{fontSize:10,color:"var(--rd)"}}>PROBLEM: </span><span style={{fontSize:11}}>{latest.problem}</span></span>
      </div>
    </div>}
    <Tbl><thead><tr><th>Week</th><th>Followers</th><th>New</th><th>ER%</th><th>Reels</th><th>Avg Views</th><th>Triggers</th><th>Qualified</th><th>Calls</th><th>Show%</th><th>Closes</th><th>Close%</th><th>Revenue</th><th>Health</th></tr></thead><tbody>{d.kpis.map(k=><tr key={k.id}><td style={{fontSize:11,fontWeight:500,whiteSpace:"nowrap"}}>{k.week}</td><td style={{color:"var(--am)"}}>{K(k.followers)}</td><td style={{color:k.newFollowers>100?"var(--gn)":"var(--mu)"}}>+{k.newFollowers}</td><td style={{color:k.engagement>1.5?"var(--gn)":k.engagement>.8?"var(--am)":"var(--rd)"}}>{P(k.engagement)}</td><td style={{color:k.reels>=5?"var(--gn)":"var(--am)"}}>{k.reels}</td><td style={{color:"var(--am)"}}>{k.avgStoryViews}</td><td style={{color:k.triggers>10?"var(--gn)":"var(--mu)"}}>{k.triggers}</td><td style={{color:"var(--bl)"}}>{k.qualified}</td><td style={{color:k.callsBooked>3?"var(--gn)":"var(--mu)"}}>{k.callsBooked}</td><td style={{color:k.showRate>60?"var(--gn)":"var(--rd)"}}>{P(k.showRate)}</td><td style={{color:k.closes>0?"var(--gn)":"var(--mu)"}}>{k.closes}</td><td style={{color:k.closeRate>20?"var(--gn)":"var(--am)"}}>{P(k.closeRate)}</td><td style={{color:"var(--gn)",fontWeight:500}}>{$(k.revenue)}</td><td><Badge label={k.health}/></td></tr>)}</tbody></Tbl>
  </div>;
}

// ── ADD MODALS ────────────────────────────────────────────────────────────────
function AddContentModal({onClose,onSave}){
  const[f,sf]=useState({hook:"",platform:"Instagram Reel",pillar:"Pillar 1",stage:"TOF",type:"Contrarian Take",date:"",views:"",saves:"",shares:"",likes:"",comments:"",dms:"",newFollowers:""});
  const s=(k,v)=>sf(p=>({...p,[k]:v}));
  return<Modal title="Log Content" onClose={onClose}>
    <FR label="Hook / Title"><In value={f.hook} onChange={e=>s("hook",e.target.value)} placeholder="Enter the content hook..."/></FR>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <FR label="Platform"><Sel value={f.platform} onChange={e=>s("platform",e.target.value)}>{["Instagram Reel","Instagram Story","TikTok","YouTube Long-Form","YouTube Short"].map(p=><option key={p}>{p}</option>)}</Sel></FR>
      <FR label="Pillar"><Sel value={f.pillar} onChange={e=>s("pillar",e.target.value)}>{["Pillar 1","Pillar 2","Pillar 3","Pillar 4"].map(p=><option key={p}>{p}</option>)}</Sel></FR>
      <FR label="Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["TOF","MOF","BOF"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      <FR label="Date Posted"><In type="date" value={f.date} onChange={e=>s("date",e.target.value)}/></FR>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
      {[["Views","views"],["Saves","saves"],["Shares","shares"],["Likes","likes"],["Comments","comments"],["DMs Generated","dms"]].map(([l,k])=><FR key={k} label={l}><In type="number" value={f[k]} onChange={e=>s(k,e.target.value)} placeholder="0"/></FR>)}
    </div>
    <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
      <button className="btng" onClick={onClose}>Cancel</button>
      <button className="btn" onClick={()=>onSave({...f,id:Date.now(),views:+f.views||0,saves:+f.saves||0,shares:+f.shares||0,likes:+f.likes||0,comments:+f.comments||0,dms:+f.dms||0,newFollowers:+f.newFollowers||0,engagement:f.views>0?(((+f.likes||0)+(+f.comments||0))/(+f.views)*100).toFixed(1):0,rating:(+f.saves>1000||(+f.views>15000))?"🔥 Top Performer":"✅ Good"})}>Save</button>
    </div>
  </Modal>;
}

function AddDMModal({onClose,onSave}){
  const[f,sf]=useState({name:"",stage:"Keyword Triggered",trigger:"",keyword:"BRANDS",source:"Instagram Story",qualified:false,callDate:"",outcome:"",revenue:"",closer:"",objection:""});
  const s=(k,v)=>sf(p=>({...p,[k]:v}));
  return<Modal title="Add DM Lead" onClose={onClose}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <FR label="Lead Name"><In value={f.name} onChange={e=>s("name",e.target.value)} placeholder="First name + last initial"/></FR>
      <FR label="Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["Keyword Triggered","Qualifying","Qualified","Call Booked","Call Showed","Follow Up","Closed Won","Closed Lost","Not Qualified"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      <FR label="Source"><Sel value={f.source} onChange={e=>s("source",e.target.value)}>{["Instagram Story","Instagram Reel","TikTok","DM Outbound"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      <FR label="Trigger Date"><In type="date" value={f.trigger} onChange={e=>s("trigger",e.target.value)}/></FR>
      <FR label="Call Date"><In type="date" value={f.callDate} onChange={e=>s("callDate",e.target.value)}/></FR>
      <FR label="Revenue ($)"><In type="number" value={f.revenue} onChange={e=>s("revenue",e.target.value)} placeholder="0"/></FR>
      <FR label="Closer"><In value={f.closer} onChange={e=>s("closer",e.target.value)} placeholder="e.g. Jake"/></FR>
      <FR label="Outcome"><Sel value={f.outcome} onChange={e=>s("outcome",e.target.value)}><option value="">—</option>{["Closed","Follow Up","Not Interested","No Show","Objection - Price","Objection - Timing"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
    </div>
    <FR label="Objection / Notes"><In value={f.objection} onChange={e=>s("objection",e.target.value)} placeholder="Any objections..."/></FR>
    <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
      <button className="btng" onClick={onClose}>Cancel</button>
      <button className="btn" onClick={()=>onSave({...f,id:Date.now(),revenue:+f.revenue||0,showed:false})}>Save</button>
    </div>
  </Modal>;
}

function AddStudentModal({onClose,onSave}){
  const[f,sf]=useState({name:"",enroll:"",offer:"UGC Creator Accelerator",price:3000,payment:"Paid in Full",stage:"Just Enrolled",result:false,resultDetails:"",testimonial:false,type:"None",nps:"Promoter (9-10)",churn:"Low"});
  const s=(k,v)=>sf(p=>({...p,[k]:v}));
  return<Modal title="Add Student" onClose={onClose}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <FR label="Student Name"><In value={f.name} onChange={e=>s("name",e.target.value)} placeholder="Full name"/></FR>
      <FR label="Enroll Date"><In type="date" value={f.enroll} onChange={e=>s("enroll",e.target.value)}/></FR>
      <FR label="Price Paid ($)"><In type="number" value={f.price} onChange={e=>s("price",+e.target.value)}/></FR>
      <FR label="Payment Type"><Sel value={f.payment} onChange={e=>s("payment",e.target.value)}>{["Paid in Full","Payment Plan","Refunded"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      <FR label="Progress Stage"><Sel value={f.stage} onChange={e=>s("stage",e.target.value)}>{["Just Enrolled","Week 1","Week 2","Week 3","Week 4","Week 5","Week 6","Week 7","Week 8","Completed"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
      <FR label="NPS"><Sel value={f.nps} onChange={e=>s("nps",e.target.value)}>{["Promoter (9-10)","Passive (7-8)","Detractor (0-6)"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
    </div>
    <FR label="First Result"><In value={f.resultDetails} onChange={e=>s("resultDetails",e.target.value)} placeholder="Describe their first win..."/></FR>
    <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
      <button className="btng" onClick={onClose}>Cancel</button>
      <button className="btn" onClick={()=>onSave({...f,id:Date.now()})}>Save</button>
    </div>
  </Modal>;
}

function AddStoryModal({onClose,onSave}){
  const[f,sf]=useState({date:"",views:"",replies:"",polls:"",triggers:"",qualified:"",calls:"",phase:"Problem Awareness",topic:""});
  const s=(k,v)=>sf(p=>({...p,[k]:v}));
  return<Modal title="Log Story Day" onClose={onClose}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <FR label="Date"><In type="date" value={f.date} onChange={e=>s("date",e.target.value)}/></FR>
      <FR label="Phase"><Sel value={f.phase} onChange={e=>s("phase",e.target.value)}>{["Problem Awareness","Proof Drop","Myth Bust","Direct CTA"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
      {[["Views","views"],["Replies","replies"],["Poll Responses","polls"],["Keyword Triggers","triggers"],["Qualified Leads","qualified"],["Calls Booked","calls"]].map(([l,k])=><FR key={k} label={l}><In type="number" value={f[k]} onChange={e=>s(k,e.target.value)} placeholder="0"/></FR>)}
    </div>
    <FR label="Story Topic"><In value={f.topic} onChange={e=>s("topic",e.target.value)} placeholder="What was the story about?"/></FR>
    <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
      <button className="btng" onClick={onClose}>Cancel</button>
      <button className="btn" onClick={()=>onSave({...f,id:Date.now(),views:+f.views||0,replies:+f.replies||0,polls:+f.polls||0,triggers:+f.triggers||0,qualified:+f.qualified||0,calls:+f.calls||0})}>Save</button>
    </div>
  </Modal>;
}

function AddKPIModal({onClose,onSave}){
  const[f,sf]=useState({week:"",start:"",followers:"",newFollowers:"",engagement:"",reels:"",avgStoryViews:"",triggers:"",qualified:"",callsBooked:"",showed:"",closes:"",revenue:"",win:"",problem:"",health:"✅ On Track"});
  const s=(k,v)=>sf(p=>({...p,[k]:v}));
  return<Modal title="Log Weekly KPIs" onClose={onClose}>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <FR label="Week Label"><In value={f.week} onChange={e=>s("week",e.target.value)} placeholder="Apr 6 – Apr 12"/></FR>
      <FR label="Week Start"><In type="date" value={f.start} onChange={e=>s("start",e.target.value)}/></FR>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12}}>
      {[["Followers","followers"],["New Followers","newFollowers"],["Engagement %","engagement"],["Reels Posted","reels"],["Avg Story Views","avgStoryViews"],["Triggers","triggers"],["Qualified","qualified"],["Calls Booked","callsBooked"],["Closes","closes"],["Revenue $","revenue"]].map(([l,k])=><FR key={k} label={l}><In type="number" value={f[k]} onChange={e=>s(k,e.target.value)} placeholder="0"/></FR>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
      <FR label="Biggest Win"><In value={f.win} onChange={e=>s("win",e.target.value)}/></FR>
      <FR label="Biggest Problem"><In value={f.problem} onChange={e=>s("problem",e.target.value)}/></FR>
    </div>
    <FR label="Health"><Sel value={f.health} onChange={e=>s("health",e.target.value)}>{["🔥 Firing","✅ On Track","⚠️ Needs Attention","🚨 Off Track"].map(x=><option key={x}>{x}</option>)}</Sel></FR>
    <div style={{display:"flex",justifyContent:"flex-end",gap:10,marginTop:4}}>
      <button className="btng" onClick={onClose}>Cancel</button>
      <button className="btn" onClick={()=>{const cb=+f.callsBooked||0,sh=+f.showed||0,cl=+f.closes||0;onSave({...f,id:Date.now(),followers:+f.followers,newFollowers:+f.newFollowers,engagement:+f.engagement,reels:+f.reels,tiktoks:0,storyDays:7,avgStoryViews:+f.avgStoryViews,storyReplies:0,triggers:+f.triggers,qualified:+f.qualified,callsBooked:cb,showed:sh,showRate:cb?Math.round(sh/cb*100):0,closes:cl,closeRate:cb?Math.round(cl/cb*100):0,revenue:+f.revenue,adSpend:0,topContent:"",cpCall:0});}}>Save</button>
    </div>
  </Modal>;
}

function AddProspectModal({onClose,onSave}){
  const[f,sf]=useState({name:"",niche:"Freelancing",platform:"Instagram",followers:"",engagement:"",stage:"DM Sent",date:"",source:"Manual Search",notes:""});
  const s=(k,v)=>sf(p=>({...p,[k]:v}));
  return<Modal title="Add Prospect" onClose={onClose}>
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
  </Modal>;
}

// ── NAV ───────────────────────────────────────────────────────────────────────
const MS_NAV=[{id:"dashboard",label:"Overview",icon:BarChart2},{id:"clients",label:"Client Roster",icon:Users},{id:"outreach",label:"Outreach Pipeline",icon:Send},{id:"revenue",label:"Revenue Tracker",icon:DollarSign},{id:"tasks",label:"Deliverables",icon:Check}];
const CL_NAV=[{id:"dashboard",label:"Dashboard",icon:BarChart2},{id:"content",label:"Content Tracker",icon:Film},{id:"dms",label:"DM Pipeline",icon:MessageSquare},{id:"students",label:"Students",icon:BookOpen},{id:"stories",label:"Story Metrics",icon:Radio},{id:"ads",label:"Ad Campaigns",icon:Target},{id:"kpis",label:"Weekly KPIs",icon:TrendingUp}];
const WS=[{id:"monetize",label:"MonetizeStudio",sub:"Operator View",icon:Building2},{id:"jake",label:"Jake Austin",sub:"UGC Creator",icon:Film}];

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App(){
  const[data,setData]=useState(INIT);
  const[ws,setWs]=useState("monetize");
  const[sec,setSec]=useState("dashboard");
  const[modal,setModal]=useState(null);
  const[wsOpen,setWsOpen]=useState(false);

  useEffect(()=>{
    const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
    const lk=document.createElement("link");lk.rel="stylesheet";lk.href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Mono:wght@300;400;500&display=swap";document.head.appendChild(lk);
    return()=>{try{document.head.removeChild(st);document.head.removeChild(lk);}catch{}};
  },[]);

  useEffect(()=>{(async()=>{try{const r=await window.storage.get("ms_crm_v2");if(r)setData(JSON.parse(r.value));}catch{}})();},[]);
  useEffect(()=>{(async()=>{try{await window.storage.set("ms_crm_v2",JSON.stringify(data));}catch{}})();},[data]);

  const isClient=ws==="jake";
  const nav=isClient?CL_NAV:MS_NAV;
  const curWs=WS.find(w=>w.id===ws);
  const add=(k,item)=>{setData(d=>({...d,[k]:[...(d[k]||[]),item]}));setModal(null);};

  const renderView=()=>{
    if(isClient){switch(sec){case"dashboard":return<ClientDash d={data}/>;case"content":return<ContentView d={data} onAdd={()=>setModal("content")}/>;case"dms":return<DMView d={data} onAdd={()=>setModal("dm")}/>;case"students":return<StudentsView d={data} onAdd={()=>setModal("student")}/>;case"stories":return<StoriesView d={data} onAdd={()=>setModal("story")}/>;case"ads":return<AdsView d={data} onAdd={()=>setModal("ad")}/>;case"kpis":return<KPIsView d={data} onAdd={()=>setModal("kpi")}/>;default:return null;}}
    else{switch(sec){case"dashboard":return<OpDash d={data}/>;case"clients":return<ClientRoster d={data} onAdd={()=>setModal("client")}/>;case"outreach":return<OutreachView d={data} onAdd={()=>setModal("prospect")}/>;case"revenue":return<RevView d={data}/>;case"tasks":return<TasksView d={data} onAdd={()=>setModal("task")}/>;default:return null;}}
  };

  return(
    <div style={{display:"flex",height:"100vh",overflow:"hidden",fontFamily:"'DM Mono',monospace",background:"var(--bg)",color:"var(--tx)"}}>
      {/* SIDEBAR */}
      <div style={{width:224,minHeight:"100vh",background:"var(--sf)",borderRight:"1px solid var(--br)",display:"flex",flexDirection:"column",flexShrink:0}}>
        <div style={{padding:"18px 14px 14px",borderBottom:"1px solid var(--br)"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:30,height:30,borderRadius:8,background:"var(--am)",display:"flex",alignItems:"center",justifyContent:"center"}}><span className="D" style={{fontSize:13,fontWeight:800,color:"#000"}}>M</span></div>
            <div><div className="D" style={{fontSize:13,fontWeight:800,letterSpacing:"-.02em"}}>MonetizeStudio</div><div style={{fontSize:9,color:"var(--mu)",letterSpacing:".08em",textTransform:"uppercase"}}>CRM</div></div>
          </div>
        </div>

        <div style={{padding:"10px 10px",borderBottom:"1px solid var(--br)",position:"relative"}}>
          <div onClick={()=>setWsOpen(o=>!o)} style={{display:"flex",alignItems:"center",gap:9,padding:"9px 10px",borderRadius:8,cursor:"pointer",background:wsOpen?"var(--cd)":"transparent",border:"1px solid",borderColor:wsOpen?"var(--br)":"transparent",transition:"all .15s"}}>
            <div style={{width:24,height:24,borderRadius:7,background:"var(--a2)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>{curWs&&<curWs.icon size={11} color="var(--am)"/>}</div>
            <div style={{flex:1,overflow:"hidden"}}><div style={{fontSize:12,fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{curWs?.label}</div><div style={{fontSize:9,color:"var(--mu)"}}>{curWs?.sub}</div></div>
            <ChevronDown size={11} color="var(--mu)" style={{transform:wsOpen?"rotate(180deg)":"none",transition:"transform .15s"}}/>
          </div>
          {wsOpen&&<div style={{position:"absolute",left:10,right:10,top:"calc(100% - 2px)",background:"var(--cd)",border:"1px solid var(--br)",borderRadius:8,zIndex:50,overflow:"hidden",boxShadow:"0 8px 24px rgba(0,0,0,.4)"}}>
            {WS.map(w=><div key={w.id} onClick={()=>{setWs(w.id);setSec("dashboard");setWsOpen(false);}} style={{display:"flex",alignItems:"center",gap:9,padding:"10px 12px",cursor:"pointer",background:w.id===ws?"var(--sf)":"transparent",transition:"background .1s"}}>
              <div style={{width:22,height:22,borderRadius:6,background:"var(--a1)",display:"flex",alignItems:"center",justifyContent:"center"}}><w.icon size={11} color="var(--am)"/></div>
              <div style={{flex:1}}><div style={{fontSize:12}}>{w.label}</div><div style={{fontSize:9,color:"var(--mu)"}}>{w.sub}</div></div>
              {w.id===ws&&<Check size={11} color="var(--am)"/>}
            </div>)}
          </div>}
        </div>

        <div style={{padding:"10px 10px",flex:1,overflowY:"auto"}}>
          <div style={{fontSize:9,color:"var(--mu)",textTransform:"uppercase",letterSpacing:".1em",padding:"4px 6px 8px"}}>{isClient?"Client Tools":"Operator"}</div>
          {nav.map(item=><div key={item.id} className={`ni${sec===item.id?" act":""}`} onClick={()=>setSec(item.id)}><item.icon size={13}/>{item.label}</div>)}
        </div>

        <div style={{padding:"10px 14px",borderTop:"1px solid var(--br)",fontSize:9,color:"var(--mu)",display:"flex",alignItems:"center",gap:6}}>
          <div style={{width:6,height:6,borderRadius:"50%",background:"var(--gn)",flexShrink:0}}/>Synced locally
        </div>
      </div>

      {/* MAIN */}
      <div style={{flex:1,display:"flex",flexDirection:"column",overflow:"hidden"}}>
        <div style={{height:50,borderBottom:"1px solid var(--br)",display:"flex",alignItems:"center",padding:"0 24px",background:"var(--sf)",flexShrink:0,gap:12}}>
          <span style={{fontSize:11,color:"var(--mu)",flex:1}}>{curWs?.label}<span style={{color:"var(--dm)",margin:"0 6px"}}>›</span><span style={{color:"var(--tx)"}}>{nav.find(n=>n.id===sec)?.label}</span></span>
          <div style={{width:26,height:26,borderRadius:"50%",background:"var(--a2)",display:"flex",alignItems:"center",justifyContent:"center"}}><span className="D" style={{fontSize:11,color:"var(--am)",fontWeight:700}}>B</span></div>
        </div>
        <div key={`${ws}-${sec}`} style={{flex:1,overflowY:"auto",padding:24}}>{renderView()}</div>
      </div>

      {modal==="content"&&<AddContentModal onClose={()=>setModal(null)} onSave={i=>add("content",i)}/>}
      {modal==="dm"&&<AddDMModal onClose={()=>setModal(null)} onSave={i=>add("dms",i)}/>}
      {modal==="student"&&<AddStudentModal onClose={()=>setModal(null)} onSave={i=>add("students",i)}/>}
      {modal==="story"&&<AddStoryModal onClose={()=>setModal(null)} onSave={i=>add("stories",i)}/>}
      {modal==="kpi"&&<AddKPIModal onClose={()=>setModal(null)} onSave={i=>add("kpis",i)}/>}
      {modal==="prospect"&&<AddProspectModal onClose={()=>setModal(null)} onSave={i=>add("outreach",i)}/>}
    </div>
  );
}
