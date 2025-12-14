import React from "react";
import { Header_Aside_Card } from "../components";
import { Smartphone, Tablet, SmartTV, Laptops, Play, VR } from "../assets";

export const MappingAside = () => {
  return (
    <>
      <div className=" md:grid md:grid-cols-3 block md:gap-x-16 relative">
        <Header_Aside_Card title="Smartphone" imageUrl={<Smartphone/>}/>
        <Header_Aside_Card title="Tablet" imageUrl={<Tablet/>}/>
        <Header_Aside_Card title="Smart TV" imageUrl={<SmartTV/>}/>
        <Header_Aside_Card title="Laptops" imageUrl={<Laptops/>}/>
        <Header_Aside_Card title="Gaming Consoles" imageUrl={<Play/>}/>
        <Header_Aside_Card title="VR Headsets " imageUrl={<VR/>}/>
      </div>
    </>
  );
};
