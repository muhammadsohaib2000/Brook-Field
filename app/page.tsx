"use client";
import Header from "@/components/Header";
import Planarea from "@/components/PlanArea";
import Topbar from "@/components/Topbar";
import { useState } from "react";


export default function Home() {
  const [selectedTab, setSelectedTab] = useState("#tabs-1");
  
  return (
    <div>
      <Topbar></Topbar>
      <Header selectedTab={selectedTab} setSelectedTab={setSelectedTab} />
      <Planarea selectedTab={selectedTab} />
    </div>
  );
}
