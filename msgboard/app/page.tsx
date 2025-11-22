import Image from "next/image";
import Navbar from "./components/topbar";

export default function Home() {
  return (
    <div className="bg-slate-800 h-screen">
      <Navbar></Navbar>
    </div>
  );
}
