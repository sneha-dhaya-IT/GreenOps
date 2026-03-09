'use client';

import { FileText, Download, Loader2 } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { useState } from 'react';

interface Log {
  endpoint: string;
  execution_time_ms: number;
  created_at: string;
}

export default function ReportButton({ logs }: { logs: Log[] }) {
  const [loading, setLoading] = useState(false);

  const generatePDF = () => {
    setLoading(true);
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.width;
    const date = new Date().toLocaleDateString();
    const time = new Date().toLocaleTimeString();

    // --- COLORS ---
    const BRAND_DARK: [number, number, number] = [5, 5, 5];       // Almost Pure Black (Header)
    const BRAND_GREEN: [number, number, number] = [138, 201, 38]; // Vibrant Apple Green (Accent)
    const TEXT_GRAY: [number, number, number] = [80, 80, 80];     // Dark Gray (For labels)

    // --- 1. HEADER SECTION (Dark Banner) ---
    doc.setFillColor(BRAND_DARK[0], BRAND_DARK[1], BRAND_DARK[2]);
    doc.rect(0, 0, pageWidth, 40, 'F'); // Dark header background

    // "Logo" - A simple Green Circle and Text
    doc.setFillColor(BRAND_GREEN[0], BRAND_GREEN[1], BRAND_GREEN[2]);
    doc.circle(20, 20, 6, 'F');
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.text("GreenOps", 30, 22);
    
    // Report Title
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(200, 200, 200);
    doc.text("CARBON INTELLIGENCE AUDIT", pageWidth - 14, 20, { align: 'right' });
    doc.text(`Ref: REF-${Math.floor(Math.random() * 10000)}`, pageWidth - 14, 25, { align: 'right' });

    // --- 2. EXECUTIVE SUMMARY (KPI Cards) ---
    const totalRequests = logs.length;
    const totalMs = logs.reduce((acc, log) => acc + log.execution_time_ms, 0);
    const avgLatency = totalRequests ? (totalMs / totalRequests).toFixed(2) : '0';
    const totalCarbon = (totalMs * 0.0001).toFixed(4);
    
    // Grading Logic
    const isGood = Number(avgLatency) < 200;
    const grade = isGood ? 'A' : 'C';

    // Helper to draw a KPI Box
    const drawCard = (x: number, label: string, value: string, sub: string, isAccent = false) => {
      // Box Shadow/Border
      doc.setDrawColor(200, 200, 200);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(x, 50, 55, 30, 2, 2, 'FD');
      
      // Accent Line
      if (isAccent) {
        doc.setDrawColor(BRAND_GREEN[0], BRAND_GREEN[1], BRAND_GREEN[2]);
        doc.setLineWidth(1);
        doc.line(x + 5, 50, x + 50, 50); 
      }

      // Text
      doc.setFontSize(9);
      doc.setTextColor(TEXT_GRAY[0], TEXT_GRAY[1], TEXT_GRAY[2]);
      doc.text(label, x + 5, 60);

      doc.setFontSize(14);
      doc.setTextColor(0, 0, 0);
      doc.setFont('helvetica', 'bold');
      doc.text(value, x + 5, 68);

      doc.setFontSize(8);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(150, 150, 150);
      doc.text(sub, x + 5, 75);
    };

    drawCard(14, "SUSTAINABILITY SCORE", `${grade} (Passing)`, "Based on latency", true);
    drawCard(77, "TOTAL CARBON OUTPUT", `${totalCarbon} gCO2`, "Scope 3 Emissions");
    drawCard(140, "AVG LATENCY", `${avgLatency} ms`, "Server Response Time");

    // --- 3. THE DATA TABLE ---
    const tableData = logs
      .sort((a, b) => b.execution_time_ms - a.execution_time_ms)
      .slice(0, 20)
      .map(log => [
        new Date(log.created_at).toLocaleTimeString(),
        log.endpoint,
        `${log.execution_time_ms.toFixed(2)} ms`,
        `${(log.execution_time_ms * 0.0001).toFixed(5)} g`
      ]);

    autoTable(doc, {
      startY: 90,
      head: [['TIMESTAMP', 'ENDPOINT', 'LATENCY', 'CARBON EST.']],
      body: tableData,
      theme: 'grid',
      styles: { 
        fontSize: 9, 
        cellPadding: 4, 
        lineColor: [230, 230, 230] 
      },
      headStyles: { 
        fillColor: BRAND_DARK, 
        textColor: [255, 255, 255], 
        fontStyle: 'bold',
        halign: 'left'
      },
      columnStyles: {
        0: { fontStyle: 'bold', textColor: [100, 100, 100] }, // Timestamp
        2: { halign: 'right', fontStyle: 'bold' }, // Latency
        3: { halign: 'right', textColor: BRAND_GREEN } // Carbon
      },
      alternateRowStyles: { 
        fillColor: [248, 250, 252] 
      },
    });

    // --- 4. FOOTER ---
    const pageHeight = doc.internal.pageSize.height;
    doc.setDrawColor(200, 200, 200);
    doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);
    
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text(`Generated automatically by GreenOps Intelligence • ${date} ${time}`, 14, pageHeight - 10);
    doc.text("Page 1 of 1", pageWidth - 14, pageHeight - 10, { align: 'right' });

    // Save
    doc.save(`GreenOps_Audit_${date.replace(/\//g, '-')}.pdf`);
    setLoading(false);
  };

  return (
    <button 
      onClick={generatePDF}
      disabled={loading}
      className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg border border-slate-700 transition-all text-sm font-medium disabled:opacity-50"
    >
      {loading ? <Loader2 size={16} className="animate-spin" /> : <FileText size={16} className="text-emerald-400" />}
      <span>{loading ? 'Generating...' : 'Export Audit PDF'}</span>
      {!loading && <Download size={14} className="opacity-50 ml-1" />}
    </button>
  );
}