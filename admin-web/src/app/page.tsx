"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Avatar,
  Input,
  Button
} from "@heroui/react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  AreaChart,
  Area
} from "recharts";
import { Activity, Pill, Users, Search, Bell, MapPin, Settings, LogOut, HelpCircle, LayoutDashboard } from "lucide-react";
import useSWR from 'swr';
import { motion } from "framer-motion";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const FADE_UP_ANIMATION_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
};

const StatsCard = ({ title, value, icon, trend, gradient }: { title: string, value: string, icon: React.ReactNode, trend: string, gradient: string }) => (
  <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
    <div className={`glass-card relative overflow-hidden group`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative z-10 p-6 flex flex-row items-center justify-between">
        <div className="flex flex-col gap-2">
          <p className="text-sm text-slate-500 font-medium tracking-wide uppercase">{title}</p>
          <div className="flex items-baseline gap-3">
            <h4 className="text-4xl font-extrabold text-slate-800 tracking-tight">{value}</h4>
            <span className="text-xs text-emerald-600 bg-emerald-100/50 px-2 py-1 rounded-full font-semibold">{trend}</span>
          </div>
        </div>
        <div className="p-4 rounded-2xl bg-white/50 shadow-sm border border-white/60 stat-icon-glow">
          {icon}
        </div>
      </div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const { data, error, isLoading } = useSWR('http://localhost:3005/api/v1/analytics/dashboard', fetcher);

  const rawDiseaseData = data?.diseaseData || [];
  const diseaseData = searchQuery
    ? rawDiseaseData.filter((d: any) => d.region.toLowerCase().includes(searchQuery.toLowerCase()))
    : rawDiseaseData;

  const drugNeedData = data?.drugNeedData || [];
  const stats = data?.stats || { totalCases: 0, activeRequests: 0, monitoredRegions: 0 };

  return (
    <div className="min-h-screen bg-slate-50/50 pb-20 relative overflow-hidden">
      {/* Background blobs for premium glassmorphism effect */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-blue-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-emerald-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      <header className="glass-header px-6 py-4 flex items-center justify-between max-w-full">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-xl text-white shadow-lg shadow-blue-500/30">
            <Activity size={24} strokeWidth={2.5} />
          </div>
          <p className="font-extrabold text-2xl tracking-tight text-slate-800">MedArch<span className="text-blue-600">.</span></p>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 bg-white/50 px-6 py-2 rounded-full border border-white/60 shadow-sm">
          <a href="#" className="text-blue-600 font-semibold text-sm flex items-center gap-2"><LayoutDashboard size={16}/> Dashboard</a>
          <a href="#" className="text-slate-500 hover:text-slate-800 font-medium text-sm transition-colors">Analytics</a>
          <a href="#" className="text-slate-500 hover:text-slate-800 font-medium text-sm transition-colors">Regions</a>
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden lg:block w-72 relative">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              className="w-full h-10 pl-10 pr-4 text-sm font-normal text-slate-600 bg-white/50 backdrop-blur-md border border-white/60 shadow-sm rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Search regions..."
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button isIconOnly variant="ghost" className="rounded-full text-slate-500 bg-white/50 border border-white/60 shadow-sm">
            <Bell size={20} />
          </Button>
          
          <Dropdown>
            <DropdownTrigger>
              <button className="rounded-full overflow-hidden border-2 border-white shadow-md hover:scale-105 transition-transform">
                <img src="https://i.pravatar.cc/150?u=a042581f4e29026024d" className="w-8 h-8 rounded-full" alt="Profile" />
              </button>
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" className="p-2">
              <DropdownItem key="profile" className="h-14 gap-2 mb-2 border-b border-slate-100">
                <p className="font-semibold text-slate-500 text-xs">Signed in as</p>
                <p className="font-bold text-slate-800">admin@medarch.core</p>
              </DropdownItem>
              <DropdownItem key="settings"><div className="flex items-center gap-2"><Settings size={16}/> Settings</div></DropdownItem>
              <DropdownItem key="help"><div className="flex items-center gap-2"><HelpCircle size={16}/> Help Center</div></DropdownItem>
              <DropdownItem key="logout" className="text-danger mt-2">
                <div className="flex items-center gap-2"><LogOut size={16}/> Sign Out</div>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </div>
      </header>

      <main className="p-6 lg:p-10 max-w-[1400px] mx-auto space-y-10 relative z-10">
        <motion.div 
          initial="hidden" 
          animate="show" 
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.15 } }
          }}
          className="flex flex-col gap-2"
        >
          <motion.h1 variants={FADE_UP_ANIMATION_VARIANTS} className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
            Global Data <span className="premium-gradient-text">Core</span>
          </motion.h1>
          <motion.p variants={FADE_UP_ANIMATION_VARIANTS} className="text-slate-500 text-lg font-medium">
            Real-time health insights and pharmaceutical intelligence.
          </motion.p>
        </motion.div>

        <motion.div 
          initial="hidden" 
          animate="show" 
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <StatsCard 
            title="Total Registered Cases" 
            value={stats.totalCases.toLocaleString()}
            trend="+12% this month"
            icon={<Users size={28} className="text-blue-600" />}
            gradient="from-blue-50 to-transparent"
          />
          <StatsCard 
            title="Active Drug Requests" 
            value={stats.activeRequests.toLocaleString()}
            trend="+5.2% this week"
            icon={<Pill size={28} className="text-indigo-600" />}
            gradient="from-indigo-50 to-transparent"
          />
          <StatsCard 
            title="Monitored Regions" 
            value={stats.monitoredRegions.toString()}
            trend="100% coverage"
            icon={<MapPin size={28} className="text-emerald-600" />}
            gradient="from-emerald-50 to-transparent"
          />
        </motion.div>

        <motion.div 
          initial="hidden" 
          animate="show" 
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } }
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
            <Card className="glass-card border-none h-[480px]">
              <CardHeader className="flex flex-col items-start px-8 pt-8 pb-4">
                <h4 className="text-xl font-extrabold text-slate-800 tracking-tight">Disease Prevalence</h4>
                <p className="text-sm font-medium text-slate-400">Cardiovascular, Respiratory, and Diabetes cases</p>
              </CardHeader>
              <CardContent className="px-8 pb-8 pt-2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={diseaseData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="region" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc', opacity: 0.5}}
                      contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.6)', backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)' }}
                      itemStyle={{ fontWeight: 600 }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '20px', fontWeight: 500 }} />
                    <Bar dataKey="cardiovascular" name="Cardiovascular" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="respiratory" name="Respiratory" fill="#10b981" radius={[6, 6, 0, 0]} barSize={24} />
                    <Bar dataKey="diabetes" name="Diabetes" fill="#f59e0b" radius={[6, 6, 0, 0]} barSize={24} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={FADE_UP_ANIMATION_VARIANTS}>
            <Card className="glass-card border-none h-[480px]">
              <CardHeader className="flex flex-col items-start px-8 pt-8 pb-4">
                <h4 className="text-xl font-extrabold text-slate-800 tracking-tight">Essential INN Drug Demand</h4>
                <p className="text-sm font-medium text-slate-400">6-month trend for vital medications</p>
              </CardHeader>
              <CardContent className="px-8 pb-8 pt-2 h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={drugNeedData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorMetformin" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorAspirin" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ec4899" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#ec4899" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="colorAmoxicillin" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 13, fontWeight: 500}} />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: '1px solid rgba(255,255,255,0.6)', backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)' }}
                      itemStyle={{ fontWeight: 600 }}
                    />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '20px', fontWeight: 500 }} />
                    <Area type="monotone" dataKey="Metformin" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorMetformin)" />
                    <Area type="monotone" dataKey="Aspirin" stroke="#ec4899" strokeWidth={4} fillOpacity={1} fill="url(#colorAspirin)" />
                    <Area type="monotone" dataKey="Amoxicillin" stroke="#06b6d4" strokeWidth={4} fillOpacity={1} fill="url(#colorAmoxicillin)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </main>
    </div>
  );
}
