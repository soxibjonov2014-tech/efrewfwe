/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  User, 
  Baby, 
  ChevronDown, 
  ChevronUp, 
  Info,
  Calendar,
  TreeDeciduous
} from 'lucide-react';

interface FamilyMember {
  id: string;
  name: string;
  gender: 'male' | 'female';
  birthYear?: string | number;
  relation?: string;
  children?: FamilyMember[];
  isHighlight?: boolean;
}

const familyData: FamilyMember[] = [
  {
    id: 'dedavoyxoji',
    name: 'Mirzaboyev Dedavoyxoji',
    gender: 'male',
    birthYear: '1877-1953',
    relation: 'Bosh Bobomiz',
    children: [
      {
        id: 'abduvohid',
        name: 'Dedabayev Abduvohid',
        gender: 'male',
        birthYear: '1924-2010',
        relation: 'Bobo',
        children: [
          {
            id: 'malik',
            name: 'Dedabayev Malik',
            gender: 'male',
            birthYear: 1959,
            relation: 'Ota',
            children: [
              {
                id: 'faxriddin',
                name: 'Dedabayev Faxriddin',
                gender: 'male',
                birthYear: 1982,
                relation: 'Katta Aka',
                children: [
                  { id: 'muhammadyor', name: 'Dedabayev Muhammadyor', gender: 'male', birthYear: 2005 },
                  { id: 'muhammadrosul', name: 'Malikov Muhammadrosul', gender: 'male', birthYear: 2007 },
                  { id: 'fotima', name: 'Malikova Fotima', gender: 'female', birthYear: 2013 },
                ]
              },
              {
                id: 'sharobiddin',
                name: 'Dedabayev Sharobiddin',
                gender: 'male',
                birthYear: 1985,
                relation: 'Uka',
                children: [
                  { id: 'mubina', name: 'Malikova Mubina', gender: 'female', birthYear: 2008 },
                  { id: 'abubakr', name: 'Malikov Abubakr', gender: 'male', birthYear: 2013 },
                ]
              },
              {
                id: 'utkurbek',
                name: 'Dedabayev Utkurbek',
                gender: 'male',
                birthYear: 1988,
                relation: 'Dada',
                children: [
                  { id: 'zakariyo', name: 'Malikov Zakariyo', gender: 'male', birthYear: 2013, isHighlight: true },
                  { id: 'oyshaxon', name: 'Malikova Oyshaxon', gender: 'female', birthYear: 2018 },
                ]
              },
              { id: 'abdulaziz', name: 'Dedabayev Abdulaziz', gender: 'male', birthYear: 1993, relation: 'Uka' },
              { id: 'erkinjon', name: 'Dedabayev Erkinjon', gender: 'male', birthYear: 1995, relation: 'Uka' },
            ]
          },
          { id: 'gani', name: 'Dedabayev G\'ani', gender: 'male', birthYear: 1961 },
          { id: 'botirjon', name: 'Dedabayev Botirjon', gender: 'male', birthYear: 1965 },
          { id: 'rano', name: 'Dedabayeva Ra\'no', gender: 'female', birthYear: 1968 },
          { id: 'husanboy', name: 'Dedabayev Husanboy', gender: 'male', birthYear: 1971 },
          { id: 'asila', name: 'Dedabayeva Asila', gender: 'female', birthYear: 1975 },
        ]
      },
      { id: 'xafisxon', name: 'Dedabayev Xafisxon', gender: 'male', birthYear: '1929-2000' },
      { id: 'bositxon', name: 'Dedabayev Bositxon', gender: 'male', birthYear: '1938-2023' },
    ]
  }
];

const MemberCard: React.FC<{ member: FamilyMember; depth?: number }> = ({ member, depth = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const hasChildren = member.children && member.children.length > 0;
  const isFemale = member.gender === 'female';

  return (
    <div className="flex flex-col-reverse items-center">
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.1 }}
        className={`relative p-2.5 rounded-sm backdrop-blur-md border transition-all duration-500 w-[140px] text-center ${
          member.isHighlight 
            ? 'bg-gold-500/20 border-gold-500 shadow-[0_0_40px_rgba(201,168,106,0.3)] ring-1 ring-gold-500/50 scale-110 z-30' 
            : isFemale 
              ? 'bg-rose-500/5 border-rose-500/20 hover:border-rose-500/60 shadow-lg shadow-rose-900/10' 
              : 'bg-sky-500/5 border-sky-500/20 hover:border-sky-500/60 shadow-lg shadow-sky-900/10'
        }`}
        id={`member-${member.id}`}
      >
        {member.isHighlight && (
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-gold-500 text-dark-900 px-2 py-0.5 rounded-full text-[7px] font-black tracking-widest uppercase z-50">
            Siz
          </div>
        )}
        
        <div className="flex flex-col items-center gap-1.5">
          <div className={`p-1 rounded-full border ${
            isFemale 
              ? 'bg-rose-500/20 border-rose-500/30 text-rose-400' 
              : 'bg-sky-500/20 border-sky-500/30 text-sky-400'
          }`}>
            {depth === 0 ? <Users size={12} /> : (isFemale ? <Baby size={12} /> : <User size={12} />)}
          </div>
          <div className="w-full">
            <h3 className={`font-bold text-[11px] leading-tight tracking-tighter px-0.5 ${
              member.isHighlight ? 'text-gold-500' : isFemale ? 'text-rose-200' : 'text-sky-200'
            }`}>
              {member.name.toUpperCase()}
            </h3>
            <div className="flex flex-col items-center gap-0.5 mt-1">
              {member.birthYear && (
                <span className={`text-[8px] font-mono tracking-tighter opacity-60 ${isFemale ? 'text-rose-300' : 'text-sky-300'}`}>
                  {member.birthYear}
                </span>
              )}
              {member.relation && (
                <span className="text-[7px] font-medium tracking-tighter text-[#E5E5E5]/20 uppercase">
                  {member.relation}
                </span>
              )}
            </div>
          </div>
        </div>

        {hasChildren && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className={`absolute -top-2.5 left-1/2 -translate-x-1/2 border shadow-lg rounded-full p-1 transition-all cursor-pointer z-40 ${
              isFemale 
                ? 'bg-rose-950 border-rose-500/50 text-rose-400 hover:bg-rose-500 hover:text-white' 
                : 'bg-sky-950 border-sky-500/50 text-sky-400 hover:bg-sky-500 hover:text-white'
            }`}
          >
            {isExpanded ? <ChevronDown size={8} /> : <ChevronUp size={8} />}
          </button>
        )}
      </motion.div>

      <AnimatePresence>
        {hasChildren && isExpanded && (
          <div className="relative pb-32 flex flex-wrap justify-center gap-x-2 gap-y-32">
            {/* Connecting line to children (Growing UPwards) */}
            <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-t from-gold-500/40 via-white/5 to-transparent`} />
            
            {member.children?.map((child, index) => (
              <div key={child.id} className="relative">
                {/* Horizontal line for multiple children (At the BOTTOM of the row) */}
                {member.children!.length > 1 && (
                  <>
                    {index === 0 && (
                      <div className="absolute bottom-0 left-1/2 right-0 h-px bg-white/10" />
                    )}
                    {index === member.children!.length - 1 && (
                      <div className="absolute bottom-0 left-0 right-1/2 h-px bg-white/10" />
                    )}
                    {index > 0 && index < member.children!.length - 1 && (
                      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
                    )}
                  </>
                )}
                <div className="pb-0">
                  <MemberCard member={child} depth={depth + 1} />
                </div>
              </div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-[#E5E5E5] font-sans p-6 md:p-12 overflow-x-auto selection:bg-gold-500/30">
      {/* Background Decorative Text */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 opacity-[0.03] text-[20vw] font-black tracking-tighter select-none pointer-events-none whitespace-nowrap z-0">
        SHAJARA
      </div>

      <header className="max-w-7xl mx-auto mb-20 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center justify-center p-3 mb-6 bg-gold-500/10 rounded-full text-gold-500 shadow-[0_0_20px_rgba(201,168,106,0.1)] border border-gold-500/20"
        >
          <TreeDeciduous size={32} />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-6xl font-serif italic tracking-wide text-gold-500 mb-6"
        >
          Dedabayevlar Avlodi
        </motion.h1>

        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="h-px w-32 bg-gold-500 mx-auto opacity-30 mb-6"
        />

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="uppercase text-[11px] tracking-[0.4em] opacity-60 font-medium"
        >
          Family Lineage & Genealogy
        </motion.p>
      </header>

      <main className="flex flex-col items-center relative z-10">
        <div className="w-full max-w-[2000px] flex flex-wrap justify-center gap-x-16 gap-y-32">
          {familyData.map((brother) => (
            <MemberCard key={brother.id} member={brother} />
          ))}
        </div>
      </main>

      <footer className="max-w-7xl mx-auto mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-60">
        <div className="text-[10px] uppercase tracking-[0.2em] leading-relaxed text-center md:text-left">
          Hujjatlashtirilgan: 2024 — 2026<br/>
          O'zbekiston, Farg'ona
        </div>
        
        <div className="text-center md:text-right">
          <p className="text-sm font-serif italic text-gold-500/80 mb-2">
            "Ildizi baquvvat daraxtning mevasidan hamma bahramand."
          </p>
          <p className="text-[10px] flex items-center justify-center md:justify-end gap-2 opacity-50">
            <Baby size={12} />
            Oilaviy Arxivi — Shajara Loyihasi
          </p>
        </div>
      </footer>
    </div>
  );
}
