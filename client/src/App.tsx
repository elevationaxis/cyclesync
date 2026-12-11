import { useState } from "react";
import GuestPreviewPage from "@/pages/GuestPreviewPage";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Route, Switch, useLocation } from "wouter";

function Demo() {
 const [, go] = useLocation();
 const [spoons,setSpoons]=useState(8);
 const [shared,setShared]=useState(false);
 const [action,setAction]=useState("");
 const [reply,setReply]=useState("");
 const [key,setKey]=useState(0);
 const panel="rounded-2xl border border-[#E8B4A0]/25 bg-white/5 p-5 space-y-3";
 const btn="rounded-xl border border-[#E8B4A0]/40 px-4 py-3 text-sm";
 return <div className="min-h-screen bg-[#0D0B0A] text-[#F7F2EB]">
 <header className="sticky top-0 z-50 bg-[#0D0B0A] border-b border-white/10 px-4 py-3 text-center text-xs">CYNC · Interactive concept preview · Fictional data only</header>
 <Switch>
 <Route path="/guest-preview"><GuestPreviewPage key={key} onSignUp={()=>go("/dashboard")}/></Route>
 <Route><main className="max-w-lg mx-auto p-5 space-y-5">
 <img src="/logo-mark.png" alt="Cync" className="w-16 h-16 object-contain"/>
 <p className="text-[#E8B4A0] text-xs uppercase tracking-widest">Your rhythm. Your way.</p>
 <h1 className="font-display text-4xl">Hey, love.</h1>
 <p className="text-[#c4b29a]">Explore a fictional day in Cync. Nothing is saved or sent.</p>
 <section className={panel}><p className="text-xs text-[#7A9E7E] uppercase">Sample cycle · Day 10</p><h2 className="font-display text-3xl">🌱 Bloom</h2><p>Cycle phases are estimates, not predictions of how you should feel.</p><button className={btn} onClick={()=>{setKey(k=>k+1);go("/guest-preview")}}>Try the check-in with Aunt B</button></section>
 <section className={panel}><h2 className="font-display text-2xl">Spoon tracker</h2><p className="text-3xl">{spoons} / 12</p><div className="flex flex-wrap gap-2">{Array.from({length:12},(_,i)=><span key={i} className={i<spoons?"opacity-100":"opacity-25"}>🥄</span>)}</div><div className="flex gap-2"><button className={btn} onClick={()=>setSpoons(s=>Math.max(0,s-1))}>Spend a spoon</button><button className={btn} onClick={()=>setSpoons(s=>Math.min(12,s+1))}>Restore a spoon</button></div></section>
 <section className={panel}><h2 className="font-display text-2xl">Aunt B</h2><p className="text-xs text-[#E8B4A0]">Scripted demo responses</p><p>What's on your mind today? Choose a sample conversation.</p>{["I feel overwhelmed","I need permission to rest","How can I ask for help?"].map((q,i)=><button key={q} className={btn+" block w-full text-left"} onClick={()=>setReply(["Pick one thing that matters today. The rest can wait.","Rest is a need, not a reward. What would make today gentler?","Try asking for one specific thing, like help with dinner."][i])}>{q}</button>)}{reply&&<p role="status" className="italic text-[#E8B4A0]">{reply}</p>}</section>
 <section className={panel}><h2 className="font-display text-2xl">CyncLink</h2><p>Choose what a trusted person could see in a shared support view.</p><label className="flex gap-3 items-center"><input type="checkbox" checked={shared} onChange={e=>setShared(e.target.checked)}/> Share sample energy level</label><div className="rounded-xl bg-white/5 p-4"><p className="text-xs uppercase text-[#E8B4A0]">Simulated partner view</p><p>{shared?"Energy today: 5/10":"Energy: private"}</p><p>Support idea: offer to handle dinner.</p><button className={btn} onClick={()=>setAction("Sample support offer accepted. No message was sent.")}>Offer to help</button>{action&&<p role="status">{action}</p>}</div></section>
 <button className={btn} onClick={()=>{setSpoons(8);setShared(false);setReply("");setAction("");setKey(k=>k+1)}}>Reset demo</button><p className="text-xs text-[#c4b29a]">Concept preview, not medical advice. No accounts, live AI, or external sharing.</p>
 </main></Route></Switch></div>;
}
export default function App(){return <ThemeProvider><Demo/></ThemeProvider>}
