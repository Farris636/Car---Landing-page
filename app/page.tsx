"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useMotion } from "./motion";

const models = [
  {name:"Revuelto", photo:"Union", text:"V12 Hybrid delivering 1,015 horsepower with instant electric response"},
  {name:"HURACÁN EVO", photo:"Union1", text:"Naturally aspirated V10 engineered for razor-sharp control and precision"},
  {name:"AVENTADOR ULTIMAE", photo:"Union2", text:"Iconic V12 performance refined into its most powerful expression"},
];
const navigation = [["Models","models"],["Technology","performance"],["Brand","brand"],["Experience","experience"]];
const footer = [
  ["Models","Revuelto","Huracán","Aventador","Urus"],
  ["Experience","Track Drive","Urban Drive","Private Acc"],
  ["Discover","Performance","Technology","Design"],
  ["Company","About","Dealers","Contact"],
  ["Legal","Privacy","Terms","Cookies"]
];
const legal:Record<string,string> = {
  Privacy:"Your drive preferences stay in this tab. Nothing is sent when you prepare a summary. Hosting logs may include basic request information.",
  Terms:"This concept site showcases vehicle designs. Specifications are illustrative. A drive summary is not a reservation or an offer of sale.",
  Cookies:"This site does not set advertising or analytics cookies. External sites have their own cookie policies."
};
const drives=["Track Drive","Urban Drive","Private Access"];
const social=[["Group","Instagram","instagram.com/lamborghini",18,21],["IconoirTiktokSolid","TikTok","tiktok.com/@lamborghini",24,24],["GardenTwitterFill16","Twitter","x.com/Lamborghini",16,16],["MaskGroup","YouTube","youtube.com/lamborghini",18,14]] as const;
function Brand({foot=false}:{foot?:boolean}) {
  return <a className="brand flex items-center gap-3" href="#home"><Image src={foot?"/Logo1.svg":"/Logo.svg"} alt="" width={40} height={40}/>Lamborg</a>
}
function Arrow({variant=""}:{variant?:string}) {
  const size=variant==="2"?18:14;
  return <Image src={"/Vector"+variant+".svg"} width={size} height={size} alt=""/>;
}
function Stats({main=false}:{main?:boolean}) {
  const data=main?[["343"," km/h","Max speed"],["677"," kW","Max power (combined ICE+EE)"],["2.7"," s","0-100 km/h"]]:
  [["1015"," HP","Max Power"],["2.5","s","0-100 km/h"],["350"," km/h","Top Speed"],["V12"," Hybrid","Powertrain"]];
  return <dl className={main?"stats glass":"stats wrap"}>{data.map(([value,unit,title])=>
    <div key={title} className="flex flex-col-reverse justify-end gap-1">
      <dt>{title}</dt><dd><span data-count={!main&&value!=="V12"?"":undefined}>{value}</span><span>{unit}</span></dd>
    </div>)}</dl>
}
function Scene({hero=false}:{hero?:boolean}){
  if (!hero) return <div className="photo"><Image src="/Polosan.png" alt="" fill sizes="100vw"/></div>;
  return <div className="photo studio" aria-hidden="true">
    <div className="approach">
      <div className="vehicle">
        <Image src="/HeroSection.png" alt="" fill sizes="(max-width: 600px) 130vw, 100vw" preload/>
        <div className="headlights"/>
      </div>
    </div>
  </div>
}
export default function Page(){
  useMotion();
  const dialog=useRef<HTMLDialogElement>(null);
  const [screen,setScreen]=useState("");
  const [model,setModel]=useState(0);
  const [drive,setDrive]=useState(drives[0]);
  const [summary,setSummary]=useState("");
  const [copied,setCopied]=useState(false);
  function open(title:string){
    setScreen(title);setSummary("");setCopied(false);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0,0);
  }
  function detail(i:number){setModel(i);open(models[i].name)}
  const book=<button className="pill outline-btn" onClick={()=>open("Book Experience")}>Book Experience</button>;
  function link(item:string){
    const i=footer[0].indexOf(item)-1;
    if(i>=0&&i<3)return <button onClick={()=>detail(i)}>{item}</button>;
    if(footer[1].slice(1).includes(item))return <button onClick={()=>{setDrive(drives[footer[1].indexOf(item)-1]);open("Book Experience")}}>{item}</button>;
    if(legal[item])return <button onClick={()=>open(item)}>{item}</button>;
    const urls:Record<string,string>={Urus:"https://www.lamborghini.com/en-en/models/urus",Dealers:"https://www.lamborghini.com/en-en/dealerships",Contact:"https://www.lamborghini.com/en-en/contact-us",Performance:"#performance",Technology:"#performance",Design:"#experience",About:"#brand"};
    return <a href={urls[item]}>{item}</a>
  }
  const links=navigation.map(([name,id])=><a key={id} href={"#"+id} onClick={()=>dialog.current?.close()}>{name}</a>);
  return <>
    <main>
      <section className="hero scene" id="home">
        <Scene hero/>
        <div className="nav-slot"><nav className="glass wrap flex items-center justify-between" aria-label="Main"><Brand/>
          <div className="flex items-center gap-11"><button onClick={()=>open("Menu")}>Menu</button>{links}</div>
        </nav></div>
        <div className="intro headline">
          <h1>A New Definition of<br/> Performance Luxury</h1>
          <p>Beyond speed and numbers, Lamborghini represents a philosophy of control, precision, and presence crafted for those who demand more than motion, and expect excellence in every detail.</p>
          <div className="actions"><a className="pill light" href="#models">Explore Models <Arrow/></a>{book}</div>
        </div>
        <Stats main/>
      </section>
      <section className="paper models" id="models">
        <div className="wrap">
          <header className="reveal text-center"><h2>FEATURED MODELS</h2><p className="lead mt-6">A curated selection of our most iconic machines</p></header>
          <div className="cars reveal">{models.map((m,i)=><article key={m.name}>
            <Image className="car" alt={m.name} src={"/"+m.photo+".png"} width={421} height={317} sizes="(max-width: 820px) 90vw, 421px"/>
            <div className="details"><h3>{m.name}</h3><p>{m.text}</p>
              <button className="pill dark" aria-label={"View "+m.name} onClick={()=>detail(i)}>View Models <Arrow variant="1"/></button>
            </div>
          </article>)}</div>
          <button className="pill large" onClick={()=>open("All Models")}>View All Models <Arrow variant="2"/></button>
        </div>
      </section>
      <section id="performance" aria-label="Performance"><Stats/></section>
      <section className="paper experience" id="experience">
        <div className="wrap">
          <p className="lead font-medium">EXPERIENCE</p>
          <div className="gallery reveal">
            <div><h2>More Than Driving <br/>It’s a Statement</h2>
              <p className="lead mt-6">Every journey begins with intention. From the precision of the steering wheel to the unmistakable presence on the road, RÉVOLTÉ delivers an experience crafted for those who seek control, refinement, and emotion in every moment behind the wheel.</p>
            </div>
            {["Lamborghini against the city skyline","Cockpit and steering wheel","Engine detail"].map((alt,i)=>
              <figure key={alt}><Image src={"/Rectangle"+(17+i)+".png"} fill sizes="(max-width: 820px) 90vw, 640px" alt={alt}/></figure>)}
          </div>
          <button className="pill large" onClick={()=>open("Discover Experience")}>Discover Experience</button>
        </div>
      </section>
      <section className="scene closing" id="brand">
        <Scene/>
        <div className="headline reveal"><h2>Ready to Define Your Presence?</h2>
          <p>Experience performance crafted without compromise where precision, power, and presence converge to create a driving experience that goes beyond expectation.</p>
          <div className="actions">{book}</div>
        </div>
        {Array.from({length:5},(_,i)=><blockquote key={i} aria-hidden={i>0} className={"quote q"+i}><Image alt="" src="/Ellipse1.png" width={44} height={44}/>“The moment I stepped behind the wheel, everything felt precise and controlled.”</blockquote>)}
      </section>
    </main>
    <footer><div className="wrap reveal">
      <div className="columns"><div><Brand foot/><p className="mt-3 max-w-[258px] font-semibold">A New Definition of Performance Luxury</p></div>
        {footer.map(([title,...items])=><div key={title}><h3>{title.toUpperCase()}</h3>{items.map(item=><div key={item}>{link(item)}</div>)}</div>)}
      </div>
      <div className="copyright flex flex-wrap items-center justify-between gap-5"><span>© 2026 Lamborg. All Rights Reserved</span>
        <div className="flex items-center gap-6">{social.map(([src,name,url,w,h])=><a href={"https://www."+url} key={name}><Image src={"/"+src+".svg"} width={w} height={h} alt={name}/></a>)}</div>
      </div>
    </div></footer>
    <dialog ref={dialog} data-lenis-prevent aria-labelledby="dialog-title" onClick={e=>{if(e.target===dialog.current)dialog.current.close()}}>
      <div className="panel flex flex-col gap-6"><div className="flex items-center justify-between gap-3">
        <h2 id="dialog-title">{screen}</h2><button className="close" onClick={()=>dialog.current?.close()} aria-label="Close">×</button></div>
        {screen==="Menu"&&<div className="flex flex-col gap-5 text-xl">{links}{book}</div>}
        {screen==="All Models"&&models.map((m,i)=><button key={m.name} className="choice" onClick={()=>detail(i)}><strong>{m.name}</strong><br/>{m.text}</button>)}
        {screen===models[model].name&&<><Image src={"/"+models[model].photo+".png"} alt={screen} width={421} height={317}/><p>{models[model].text}</p>{book}</>}
        {screen==="Discover Experience"&&drives.map((d,i)=><button className="choice" key={d} onClick={()=>{setDrive(d);open("Book Experience")}}><strong>{d}</strong><br/>{["Explore handling and acceleration on a circuit.","Experience the car in city traffic.","Plan an individual viewing and drive."][i]}</button>)}
        {screen==="Book Experience"&&<form className="flex flex-col gap-5" onChange={()=>{setSummary("");setCopied(false)}} onSubmit={e=>{
          e.preventDefault();const data=new FormData(e.currentTarget);
          setSummary([models[model].name,drive,data.get("date"),data.get("city")].join(" · "));
        }}>
          <label>Model<select value={model} onChange={e=>setModel(Number(e.target.value))}>{models.map((m,i)=><option key={m.name} value={i}>{m.name}</option>)}</select></label>
          <label>Experience<select value={drive} onChange={e=>setDrive(e.target.value)}>{drives.map(d=><option key={d}>{d}</option>)}</select></label>
          <label>Preferred date<input type="date" name="date" required min={new Date().toLocaleDateString("sv-SE")}/></label>
          <label>City<input name="city" required maxLength={80} pattern=".*\S.*" placeholder="Your city"/></label>
          <p>Prepare a request to share with a dealer. This does not reserve a drive.</p>
          <button className="pill light">Prepare request</button>
          {summary&&<div aria-live="polite"><p>{summary}</p><button type="button" className="underline" onClick={async()=>{try{await navigator.clipboard.writeText(summary);setCopied(true)}catch{window.prompt("Copy your request",summary)}}}>{copied?"Copied":"Copy request"}</button> · {link("Dealers")}</div>}
        </form>}
        {legal[screen]&&<p>{legal[screen]}</p>}
      </div>
    </dialog>
  </>
}
