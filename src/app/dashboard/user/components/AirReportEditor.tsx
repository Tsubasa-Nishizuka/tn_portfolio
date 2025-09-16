"use client";

import dynamic from 'next/dynamic';

const DocxEditor = dynamic(() => import("../air-report3/DocxEditor"), { ssr: false });

export const AirReportEditor = ({ isMenuOpen }: { isMenuOpen: boolean }) => (
  <div className={`transition-all duration-300 ${isMenuOpen ? 'ml-0' : 'ml-0'}`}>
    <DocxEditor />
  </div>
);