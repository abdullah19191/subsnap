import {ImageResponse} from "next/og";
export const alt="SubSnap - Find Forgotten Subscriptions";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function OG(){return new ImageResponse(
 (<div style={{width:"100%",height:"100%",background:"#000",color:"#fff",display:"flex",flexDirection:"column",justifyContent:"center",padding:80}}>
  <div style={{fontSize:140,fontWeight:800,display:"flex"}}>SUB<span style={{color:"#B6FF3C"}}>SNAP</span></div>
  <div style={{fontSize:44,color:"#a1a1aa",marginTop:20}}>Find forgotten subscriptions in 60 seconds. No bank login.</div></div>),size)}
