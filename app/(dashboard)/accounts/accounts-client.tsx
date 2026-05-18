"use client";

import React, { useState, useEffect } from "react";
import { 
  ArrowLeft, 
  CheckCircle2, 
  AlertTriangle, 
  Plus, 
  ChevronRight, 
  X, 
  Check, 
  Wallet, 
  Info,
  DollarSign,
  History,
  Edit2,
  Trash2
} from "lucide-react";
import Link from "next/link";
import { BorderBeam } from "@/components/magicui/border-beam";
import { AuroraText } from "@/components/magicui/aurora-text";
import { ShinyButton } from "@/components/magicui/shiny-button";
import { cn } from "@/lib/utils";
import { 
  VcbLogo, 
  MomoLogo, 
  TechcombankLogo, 
  MbLogo, 
  VpbankLogo, 
  ZalopayLogo, 
  TpbankLogo, 
  BidvLogo 
} from "@/components/shared/bank-logos";
import { createAccount, updateAccount, deleteAccount } from "./actions";

// ============================================================================
// Account Number Pill with Magic UI Shiny sweep effect (Static visual representation)
// ============================================================================
function AccountChip({ value }: { value: string }) {
  return (
    <ShinyButton
      className="cursor-default rounded-xl border border-white/20 px-3 py-0.5 font-mono text-[10px] sm:text-[11px] tracking-widest text-slate-400 bg-white/[0.02] hover:text-slate-200 transition-colors shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_4px_12px_rgba(0,0,0,0.4)] flex items-center justify-center select-text pointer-events-none h-[22px]"
    >
      <span className="font-mono normal-case tracking-widest leading-none">
        {value}
      </span>
    </ShinyButton>
  );
}

// ============================================================================
// SVG Logos for Premium Authentic Feel (Self-contained beautifully styled icons)
// ============================================================================



// Type definitions
type BankPartnerType = "vcb" | "momo" | "tcb" | "mb" | "vpb" | "zalopay" | "tpb" | "bidv";

interface LinkedAccount {
  id: string;
  type: BankPartnerType;
  title: string;
  number: string;
  balance: string;
  time: string;
  status: "connected" | "warning";
  glowColor: string;
  borderColor: string;
  beamColors: string[];
}

// Mock Transactions statement
interface Transaction {
  desc: string;
  amount: string;
  time: string;
}

const getMockTransactions = (type: BankPartnerType): Transaction[] => {
  switch (type) {
    case "vcb":
      return [
        { desc: "Nhận tiền từ TRAN THI B", amount: "+ 1,500,000 VND", time: "08:15 Hôm nay" },
        { desc: "Thanh toán Điện lực miền Nam", amount: "- 1,240,000 VND", time: "Hôm qua" },
        { desc: "Chuyển tiền đến NGUYEN VAN A", amount: "- 200,000 VND", time: "14/05/2026" },
      ];
    case "momo":
      return [
        { desc: "Hoàn tiền Momo Cashback", amount: "+ 5,200 VND", time: "15:31 Hôm qua" },
        { desc: "Nạp tiền điện thoại Viettel", amount: "- 100,000 VND", time: "15:30 Hôm qua" },
        { desc: "Thanh toán CGV Cinema", amount: "- 240,000 VND", time: "20:00 15/05/2026" },
      ];
    case "tcb":
      return [
        { desc: "Thanh toán dư nợ thẻ", amount: "+ 5,000,000 VND", time: "10:00 14/05/2026" },
        { desc: "Thanh toán Uber/Grab", amount: "- 150,000 VND", time: "08:30 14/05/2026" },
        { desc: "Thanh toán Starbucks Coffee", amount: "- 120,000 VND", time: "16:20 12/05/2026" },
      ];
    case "mb":
      return [
        { desc: "Nhận lương tháng 5 VinaFin", amount: "+ 15,000,000 VND", time: "17:00 15/05/2026" },
        { desc: "Rút tiền ATM MB Bank", amount: "- 2,000,000 VND", time: "10:30 15/05/2026" },
      ];
    default:
      return [
        { desc: "Đồng bộ số dư ban đầu", amount: "+ 10,000,000 VND", time: "Vừa xong" },
        { desc: "Giao dịch kết nối Sandbox", amount: "+ 0 VND", time: "Hệ thống fintech" },
      ];
  }
};

export default function AccountsClient({ initialAccounts = [] }: { initialAccounts?: any[] }) {
  // 1. STATE: List of Linked Accounts
  const [accounts, setAccounts] = useState<LinkedAccount[]>([]);

  // 2. STATE: Dialog Create/Edit Open/Close
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<LinkedAccount | null>(null);

  // 3. STATE: Popover menu triggers
  const [activePopoverId, setActivePopoverId] = useState<string | null>(null);

  // 4. STATE: Deleting Account Dialog triggers
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState<LinkedAccount | null>(null);

  // 5. STATE: Transactions Dialog triggers
  const [isTxDialogOpen, setIsTxDialogOpen] = useState(false);
  const [txAccount, setTxAccount] = useState<LinkedAccount | null>(null);

  // 6. STATE: Form Inputs
  const [selectedBank, setSelectedBank] = useState<BankPartnerType>("vcb");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountName, setAccountName] = useState("Tài khoản thanh toán VCB");
  const [balance, setBalance] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Helper to render logos
  const renderLogo = (type: BankPartnerType) => {
    switch (type) {
      case "vcb": return <VcbLogo />;
      case "momo": return <MomoLogo />;
      case "tcb": return <TechcombankLogo />;
      case "mb": return <MbLogo />;
      case "vpb": return <VpbankLogo />;
      case "zalopay": return <ZalopayLogo />;
      case "tpb": return <TpbankLogo />;
      case "bidv": return <BidvLogo />;
    }
  };

  // Dynamic Theme generator for Submit Handler
  const getThemeData = (type: BankPartnerType) => {
    switch (type) {
      case "vcb":
        return {
          glowColor: "from-cyan-500/20 via-teal-500/10 to-transparent",
          borderColor: "group-hover:border-cyan-500/40",
          beamColors: ["#22d3ee", "#0ea5e9"]
        };
      case "momo":
        return {
          glowColor: "from-purple-500/20 via-pink-500/10 to-transparent",
          borderColor: "group-hover:border-purple-500/40",
          beamColors: ["#d946ef", "#c084fc"]
        };
      case "tcb":
        return {
          glowColor: "from-amber-500/20 via-orange-500/10 to-transparent",
          borderColor: "group-hover:border-amber-500/40",
          beamColors: ["#f59e0b", "#ea580c"]
        };
      case "mb":
        return {
          glowColor: "from-blue-500/25 via-indigo-500/10 to-transparent",
          borderColor: "group-hover:border-blue-500/40",
          beamColors: ["#3b82f6", "#1d4ed8"]
        };
      case "vpb":
        return {
          glowColor: "from-emerald-500/25 via-teal-500/10 to-transparent",
          borderColor: "group-hover:border-emerald-500/40",
          beamColors: ["#10b981", "#059669"]
        };
      case "zalopay":
        return {
          glowColor: "from-sky-400/25 via-blue-500/10 to-transparent",
          borderColor: "group-hover:border-sky-400/40",
          beamColors: ["#38bdf8", "#0284c7"]
        };
      case "tpb":
        return {
          glowColor: "from-purple-500/25 via-orange-500/10 to-transparent",
          borderColor: "group-hover:border-purple-500/40",
          beamColors: ["#a855f7", "#ea580c"]
        };
      case "bidv":
        return {
          glowColor: "from-teal-500/25 via-blue-600/10 to-transparent",
          borderColor: "group-hover:border-teal-500/40",
          beamColors: ["#14b8a6", "#2563eb"]
        };
    }
  };

  useEffect(() => {
    const formatted: LinkedAccount[] = initialAccounts.map(acc => {
      const theme = getThemeData(acc.type as BankPartnerType);
      return {
        id: acc.id,
        type: acc.type,
        title: acc.title,
        number: acc.account_number,
        balance: `${Number(acc.balance).toLocaleString("en-US")} VND`,
        time: "Cập nhật gần đây",
        status: acc.status,
        glowColor: theme.glowColor,
        borderColor: theme.borderColor,
        beamColors: theme.beamColors
      };
    });
    setAccounts(formatted);
  }, [initialAccounts]);

  // Form Create Submit handler
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountNumber || !accountName || !balance) return;

    setIsSubmitting(true);

    const res = await createAccount({
      type: selectedBank,
      title: accountName,
      account_number: accountNumber,
      balance: Number(balance.replace(/\D/g, "")),
    });

    if (res.error) {
      alert("Lỗi: " + res.error);
      setIsSubmitting(false);
      return;
    }

    setAccountNumber("");
    setAccountName("Tài khoản thanh toán VCB");
    setSelectedBank("vcb");
    setBalance("");
    setIsSubmitting(false);
    setIsDialogOpen(false);
  };

  // Form Edit Submit handler
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAccount || !accountNumber || !accountName || !balance) return;

    setIsSubmitting(true);

    const res = await updateAccount(editingAccount.id, {
      type: selectedBank,
      title: accountName,
      account_number: accountNumber,
      balance: Number(balance.replace(/\D/g, "")),
    });

    if (res.error) {
      alert("Lỗi: " + res.error);
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    setIsEditDialogOpen(false);
    setEditingAccount(null);
    setAccountNumber("");
    setAccountName("Tài khoản thanh toán VCB");
    setSelectedBank("vcb");
    setBalance("");
  };

  // Delete Action handler
  const handleDeleteConfirm = async () => {
    if (!deletingAccount) return;
    setIsSubmitting(true);

    const res = await deleteAccount(deletingAccount.id);
    
    if (res.error) {
      alert("Lỗi: " + res.error);
      setIsSubmitting(false);
      return;
    }

    setIsSubmitting(false);
    setIsDeleteDialogOpen(false);
    setDeletingAccount(null);
  };

  return (
    <div className="relative min-h-[calc(100vh-5rem)] w-full flex flex-col items-center justify-center p-4 sm:p-8 bg-transparent text-white font-sans antialiased overflow-hidden rounded-3xl">
      
      {/* Background neon light sources, highly visible through the glass */}
      <div className="absolute top-[15%] left-[20%] -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/20 rounded-full blur-[140px] pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute bottom-[15%] right-[20%] translate-x-1/2 translate-y-1/2 w-[650px] h-[650px] bg-purple-500/25 rounded-full blur-[140px] pointer-events-none animate-pulse duration-[10000ms]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-indigo-500/15 rounded-full blur-[160px] pointer-events-none" />

      {/* MAIN CONTAINER: High-transparency Frost Glass Panel */}
      <div className="relative w-full max-w-4xl p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-2xl shadow-[0_32px_64px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col gap-6 overflow-hidden">
        
        {/* Subtle mesh background grid inside the glass */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        
        {/* Header (Title & Add Button) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 z-10">
          
          {/* Glass title pill */}
          <div className="relative px-6 py-2.5 rounded-2xl bg-white/[0.03] border border-purple-500/20 backdrop-blur-md shadow-[0_8px_32px_rgba(168,85,247,0.1),inset_0_1px_0_rgba(255,255,255,0.05)]">
            <h1 className="text-xl sm:text-2xl font-bold tracking-wide flex items-center gap-2">
              <AuroraText colors={["#22d3ee", "#d946ef", "#818cf8", "#38bdf8"]}>
                Tài khoản liên kết
              </AuroraText>
            </h1>
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-purple-500/10 to-cyan-500/10 blur-xs pointer-events-none opacity-40" />
          </div>

          {/* Add Account Button (Glass Style) triggers Dialog */}
          <button 
            onClick={() => {
              setSelectedBank("vcb");
              setAccountName("Tài khoản thanh toán VCB");
              setAccountNumber("");
              setBalance("");
              setIsDialogOpen(true);
            }}
            className="magic-btn-primary group w-full sm:w-auto cursor-pointer"
          >
            <Plus className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            <span className="text-sm font-semibold bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
              Thêm tài khoản mới
            </span>
            <div className="absolute -inset-px rounded-full bg-gradient-to-r from-cyan-400/20 to-teal-400/20 blur-sm pointer-events-none opacity-30 group-hover:opacity-60 transition-opacity duration-300" />
          </button>
        </div>

        {/* Dynamic Accounts List */}
        <div className="flex flex-col gap-5 z-10 w-full">
          {accounts.map((account) => (
            <div key={account.id} className="relative group rounded-2xl transition-all duration-500">
              
              {/* Luminous colorful back-glow bleeding through the glass */}
              <div className={cn(
                "absolute -inset-0.5 bg-gradient-to-r rounded-2xl blur-md opacity-70 group-hover:opacity-90 group-hover:blur-lg transition-all duration-500 pointer-events-none",
                account.glowColor
              )} />
              
              {/* Glass Card Body - Center items vertically, tighter padding */}
              <div className={cn(
                "magic-card magic-card-hover p-4 sm:p-5 flex flex-col md:flex-row items-center justify-between gap-4 duration-500",
                account.borderColor
              )}>
                
                {/* Magic UI Border Beam */}
                <BorderBeam 
                  size={180} 
                  duration={5} 
                  colorFrom={account.beamColors[0]} 
                  colorTo={account.beamColors[1]} 
                  className="opacity-80 group-hover:opacity-100" 
                />
                
                {/* Left Column: Icon + Text - Vertically centered */}
                <div className="flex items-center gap-4 flex-1 w-full">
                  {/* Bank Icon Glass Container (Removed outer border nesting, solid single app icon) */}
                  <div className="w-11 h-11 sm:w-12 sm:h-12 group-hover:scale-105 transition-transform duration-300 shrink-0">
                    {renderLogo(account.type)}
                  </div>
                  {/* Text stack - Tight spacing (gap-1.5) for optimal proportion */}
                  <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                    <h3 className={cn(
                      "text-sm sm:text-base font-bold text-slate-100 tracking-wide transition-colors duration-300 truncate",
                      account.type === "vcb" ? "group-hover:text-cyan-200" :
                      account.type === "momo" ? "group-hover:text-purple-200" :
                      account.type === "tcb" ? "group-hover:text-amber-200" :
                      account.type === "mb" ? "group-hover:text-blue-300" :
                      account.type === "vpb" ? "group-hover:text-emerald-300" :
                      account.type === "zalopay" ? "group-hover:text-sky-300" :
                      account.type === "tpb" ? "group-hover:text-purple-300" :
                      "group-hover:text-teal-300"
                    )}>
                      {account.title}
                    </h3>
                    
                    <div className="w-fit">
                      <AccountChip value={account.number} />
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs sm:text-sm text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1 select-none">
                        {account.type === "tcb" ? "Hạn mức còn lại: " : "Số dư: "}
                        <strong className={cn(
                          "font-bold tracking-wide",
                          account.type === "vcb" ? "text-cyan-300" :
                          account.type === "momo" ? "text-purple-300" :
                          account.type === "tcb" ? "text-amber-300" :
                          account.type === "mb" ? "text-blue-400" :
                          account.type === "vpb" ? "text-emerald-400" :
                          account.type === "zalopay" ? "text-sky-400" :
                          account.type === "tpb" ? "text-purple-400" :
                          "text-teal-400"
                        )}>
                          {account.balance}
                        </strong>
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        • {account.time}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Badge (Top) & Details (Bottom) - Stacked vertically */}
                <div className="flex flex-col items-center md:items-end gap-2 w-full md:w-auto border-t md:border-t-0 border-white/5 pt-3 md:pt-0 shrink-0">
                  {account.status === "connected" ? (
                    <>
                      <div className="flex items-center gap-1.2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] sm:text-xs font-semibold text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.1)] select-none">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-2" />
                        <span>Đã kết nối</span>
                      </div>
                      
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePopoverId(activePopoverId === account.id ? null : account.id);
                        }}
                        className={cn(
                          "magic-btn-ghost cursor-pointer h-7",
                          account.type === "vcb" ? "hover:border-cyan-500/30 text-cyan-200" :
                          account.type === "momo" ? "hover:border-purple-500/30 text-purple-200" :
                          account.type === "tcb" ? "hover:border-amber-500/30 text-amber-200" :
                          account.type === "mb" ? "hover:border-blue-500/30 text-blue-200" :
                          account.type === "vpb" ? "hover:border-emerald-500/30 text-emerald-200" :
                          account.type === "zalopay" ? "hover:border-sky-500/30 text-sky-200" :
                          account.type === "tpb" ? "hover:border-purple-500/30 text-purple-200" :
                          "hover:border-teal-500/30 text-teal-200"
                        )}
                      >
                        <span>Chi tiết</span>
                        <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-1.2 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-[10px] sm:text-xs font-semibold text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.1)] animate-pulse select-none">
                        <AlertTriangle className="w-3.5 h-3.5 mr-2" />
                        <span>Cần xác thực lại</span>
                      </div>
                      
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePopoverId(activePopoverId === account.id ? null : account.id);
                        }}
                        className="flex items-center gap-1 px-4 py-1.5 rounded-full bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 hover:border-amber-400/60 text-[11px] sm:text-xs font-semibold text-amber-200 hover:text-white transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] active:scale-95 cursor-pointer h-7"
                      >
                        <span>Xác thực lại</span>
                        <ChevronRight className="w-3 h-3 text-amber-300 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    </>
                  )}
                </div>

              </div>

              {/* Dynamic Popover rendered OUTSIDE overflow-hidden Card Body */}
              {activePopoverId === account.id && (
                <>
                  {/* Backdrop for click-away */}
                  <div 
                    className="fixed inset-0 z-20 cursor-default" 
                    onClick={(e) => {
                      e.stopPropagation();
                      setActivePopoverId(null);
                    }}
                  />
                  
                  {/* Magic UI styled Popover */}
                  <div className="magic-popover absolute right-1/2 translate-x-1/2 md:translate-x-0 md:right-6 top-[calc(100%-12px)] md:top-[calc(100%-16px)] w-40 p-1 flex flex-col gap-0.5 z-30 animate-scale-up origin-top md:origin-top-right overflow-hidden">
                    
                    {/* Animating Border Beam for Popover */}
                    <BorderBeam 
                      size={100} 
                      duration={4} 
                      colorFrom={account.status === "connected" ? "#22d3ee" : "#f59e0b"} 
                      colorTo={account.status === "connected" ? "#d946ef" : "#ea580c"} 
                      className="opacity-80" 
                    />
                    
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setTxAccount(account);
                        setIsTxDialogOpen(true);
                        setActivePopoverId(null);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                    >
                      <History className={cn("w-3.5 h-3.5 shrink-0", account.status === "connected" ? "text-cyan-400" : "text-amber-400")} />
                      <span>Lịch sử giao dịch</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setEditingAccount(account);
                        setSelectedBank(account.type);
                        setAccountNumber(account.number);
                        setAccountName(account.title);
                        setBalance(account.balance.replace(/[^\d]/g, ""));
                        setIsEditDialogOpen(true);
                        setActivePopoverId(null);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                    >
                      <Edit2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Cấu hình tài khoản</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeletingAccount(account);
                        setIsDeleteDialogOpen(true);
                        setActivePopoverId(null);
                      }}
                      className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-left text-xs font-semibold text-red-400 hover:text-red-200 hover:bg-red-500/10 transition-all border-t border-white/5 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-red-400 shrink-0" />
                      <span>Xóa tài khoản</span>
                    </button>
                  </div>
                </>
              )}

            </div>
          ))}
        </div>
      </div>

      {/* ======================================================================
          DIALOG FORM 1: Add Linked Account (8 Partner Selector in Beautiful Grid)
          ====================================================================== */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Blur Backdrop */}
          <div 
            onClick={() => setIsDialogOpen(false)}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
          />
          
          {/* Glass Dialog Card */}
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-slate-950/65 border border-white/10 p-6 sm:p-8 backdrop-blur-3xl shadow-[0_32px_64px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col gap-5 z-10 transition-all duration-300 animate-scale-up">
            
            {/* Animating Magic UI Border Beam over the Dialog */}
            <BorderBeam size={260} duration={6} colorFrom="#22d3ee" colorTo="#d946ef" className="opacity-80" />
            
            {/* Mesh pattern overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Dialog Header */}
            <div className="flex justify-between items-center pb-3 border-b border-white/5 z-10">
              <h2 className="text-lg sm:text-xl font-bold tracking-wide">
                <AuroraText colors={["#22d3ee", "#d946ef", "#818cf8"]}>
                  Kết nối tài khoản mới
                </AuroraText>
              </h2>
              <button
                type="button"
                onClick={() => setIsDialogOpen(false)}
                className="p-1.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-400 hover:text-white transition-all active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form body */}
            <form onSubmit={handleCreateSubmit} className="flex flex-col gap-4 z-10">
              
              {/* Expanded Bank Selection Grid (8 Partners - 2 Rows of 4) */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Đối tác tài chính liên kết (8)</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {[
                    { type: "vcb", name: "Vietcombank", logo: <VcbLogo />, border: "hover:border-cyan-500/40" },
                    { type: "mb", name: "MB Bank", logo: <MbLogo />, border: "hover:border-blue-500/40" },
                    { type: "momo", name: "Ví MoMo", logo: <MomoLogo />, border: "hover:border-purple-500/40" },
                    { type: "tcb", name: "Techcombank", logo: <TechcombankLogo />, border: "hover:border-amber-500/40" },
                    { type: "vpb", name: "VPBank", logo: <VpbankLogo />, border: "hover:border-emerald-500/40" },
                    { type: "zalopay", name: "ZaloPay", logo: <ZalopayLogo />, border: "hover:border-sky-500/40" },
                    { type: "tpb", name: "TPBank", logo: <TpbankLogo />, border: "hover:border-purple-500/40" },
                    { type: "bidv", name: "BIDV Bank", logo: <BidvLogo />, border: "hover:border-blue-600/40" }
                  ].map((bank) => (
                    <button
                      key={bank.type}
                      type="button"
                      onClick={() => {
                        setSelectedBank(bank.type as any);
                        if (bank.type === "vcb") setAccountName("Tài khoản thanh toán VCB");
                        if (bank.type === "momo") setAccountName("Tài khoản MoMo");
                        if (bank.type === "tcb") setAccountName("Tài khoản tín dụng Techcombank");
                        if (bank.type === "mb") setAccountName("Tài khoản Quân đội MB Bank");
                        if (bank.type === "vpb") setAccountName("Tài khoản thanh toán VPBank");
                        if (bank.type === "zalopay") setAccountName("Tài khoản Ví ZaloPay");
                        if (bank.type === "tpb") setAccountName("Tài khoản thanh toán TPBank");
                        if (bank.type === "bidv") setAccountName("Tài khoản thanh toán BIDV Bank");
                      }}
                      className={cn(
                        "flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-white/[0.01] border transition-all duration-300 relative group/bank cursor-pointer h-[84px]",
                        bank.border,
                        selectedBank === bank.type 
                          ? "border-cyan-500/60 bg-cyan-500/[0.03] shadow-[0_0_15px_rgba(6,182,212,0.15),inset_0_1px_0_rgba(255,255,255,0.05)] text-cyan-200" 
                          : "border-white/5 text-slate-400 hover:text-slate-200"
                      )}
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 group-hover/bank:scale-105 transition-transform duration-300 shrink-0">
                        {bank.logo}
                      </div>
                      <span className="text-[10px] font-semibold tracking-wide text-center truncate w-full mt-1">{bank.name}</span>
                      {selectedBank === bank.type && (
                        <div className="absolute top-1.5 right-1.5 w-3 h-3 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950">
                          <Check className="w-2 h-2 stroke-[3.5]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Responsive 2-Column Fields Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Account Number */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                    {selectedBank === "momo" || selectedBank === "zalopay" ? "Số điện thoại đăng ký ví" : "Số tài khoản ngân hàng"}
                  </label>
                  <input
                    required
                    type="text"
                    placeholder={selectedBank === "momo" || selectedBank === "zalopay" ? "VD: 0987654321" : "VD: 1029472911"}
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full bg-white/[0.02] focus:bg-white/[0.05] border border-white/10 focus:border-cyan-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] font-mono text-slate-200 placeholder:text-slate-500 placeholder:font-sans"
                  />
                </div>

                {/* Account Nickname */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Tên gợi nhớ tài khoản</label>
                  <input
                    required
                    type="text"
                    placeholder="VD: Tài khoản chính, Chi tiêu..."
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    className="w-full bg-white/[0.02] focus:bg-white/[0.05] border border-white/10 focus:border-cyan-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] text-slate-200 placeholder:text-slate-500"
                  />
                </div>
              </div>

              {/* Available Balance */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                  {selectedBank === "tcb" ? "Hạn mức tín dụng ban đầu" : "Số dư khả dụng ban đầu"}
                </label>
                <div className="relative flex items-center">
                  <input
                    required
                    type="text"
                    placeholder="VD: 10,000,000"
                    value={balance}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setBalance(val ? Number(val).toLocaleString("en-US") : "");
                    }}
                    className="w-full bg-white/[0.02] focus:bg-white/[0.05] border border-white/10 focus:border-cyan-500/50 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(6,182,212,0.15)] text-slate-200 font-mono tracking-wide placeholder:text-slate-500 placeholder:font-sans"
                  />
                  <span className="absolute right-4 text-xs font-bold text-slate-500 select-none">VND</span>
                </div>
              </div>

              {/* Notice Banner */}
              <div className="flex gap-2.5 p-3 rounded-2xl bg-white/[0.01] border border-white/5 text-[11px] text-slate-400 leading-normal">
                <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>Số liệu được đồng bộ hóa và mã hóa bảo mật thông qua kết nối bảo mật sandbox fintech VinaFin.</span>
              </div>

              {/* Modal buttons */}
              <div className="flex items-center justify-end gap-3 mt-2 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => setIsDialogOpen(false)}
                  className="px-5 py-2.5 rounded-full hover:bg-white/5 border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] active:scale-95 cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative group flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all duration-300 shadow-[0_8px_24px_rgba(6,182,212,0.25)] active:scale-95 disabled:opacity-60 cursor-pointer overflow-hidden"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Đang kết nối...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Kết nối tài khoản</span>
                    </>
                  )}
                  {/* Subtle hover glare */}
                  <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-shine pointer-events-none" />
                </button>
              </div>

            </form>
          </div>

        </div>
      )}

      {/* ======================================================================
          DIALOG FORM 2: EDIT Account (Frost Glass & Glowing Border Beam)
          ====================================================================== */}
      {isEditDialogOpen && editingAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          
          {/* Backdrop */}
          <div 
            onClick={() => {
              setIsEditDialogOpen(false);
              setEditingAccount(null);
            }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
          />
          
          {/* Glass Card */}
          <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-slate-950/65 border border-white/10 p-6 sm:p-8 backdrop-blur-3xl shadow-[0_32px_64px_rgba(0,0,0,0.8)] flex flex-col gap-5 z-10 transition-all duration-300 animate-scale-up">
            
            {/* Animating Border Beam */}
            <BorderBeam size={260} duration={6} colorFrom="#f59e0b" colorTo="#ea580c" className="opacity-80" />
            
            {/* Mesh Overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

            {/* Header */}
            <div className="flex justify-between items-center pb-3 border-b border-white/5 z-10">
              <h2 className="text-lg sm:text-xl font-bold tracking-wide">
                <AuroraText colors={["#f59e0b", "#ea580c", "#f43f5e"]}>
                  Chỉnh sửa tài khoản liên kết
                </AuroraText>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsEditDialogOpen(false);
                  setEditingAccount(null);
                }}
                className="p-1.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-400 hover:text-white transition-all active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleEditSubmit} className="flex flex-col gap-4 z-10">
              
              {/* Partner Select grid */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Đối tác tài chính liên kết</label>
                <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {[
                    { type: "vcb", name: "Vietcombank", logo: <VcbLogo />, border: "hover:border-cyan-500/40" },
                    { type: "mb", name: "MB Bank", logo: <MbLogo />, border: "hover:border-blue-500/40" },
                    { type: "momo", name: "Ví MoMo", logo: <MomoLogo />, border: "hover:border-purple-500/40" },
                    { type: "tcb", name: "Techcombank", logo: <TechcombankLogo />, border: "hover:border-amber-500/40" },
                    { type: "vpb", name: "VPBank", logo: <VpbankLogo />, border: "hover:border-emerald-500/40" },
                    { type: "zalopay", name: "ZaloPay", logo: <ZalopayLogo />, border: "hover:border-sky-500/40" },
                    { type: "tpb", name: "TPBank", logo: <TpbankLogo />, border: "hover:border-purple-500/40" },
                    { type: "bidv", name: "BIDV Bank", logo: <BidvLogo />, border: "hover:border-blue-600/40" }
                  ].map((bank) => (
                    <button
                      key={bank.type}
                      type="button"
                      onClick={() => {
                        setSelectedBank(bank.type as any);
                        if (bank.type === "vcb") setAccountName("Tài khoản thanh toán VCB");
                        if (bank.type === "momo") setAccountName("Tài khoản MoMo");
                        if (bank.type === "tcb") setAccountName("Tài khoản tín dụng Techcombank");
                        if (bank.type === "mb") setAccountName("Tài khoản Quân đội MB Bank");
                        if (bank.type === "vpb") setAccountName("Tài khoản thanh toán VPBank");
                        if (bank.type === "zalopay") setAccountName("Tài khoản Ví ZaloPay");
                        if (bank.type === "tpb") setAccountName("Tài khoản thanh toán TPBank");
                        if (bank.type === "bidv") setAccountName("Tài khoản thanh toán BIDV Bank");
                      }}
                      className={cn(
                        "flex flex-col items-center justify-center gap-1.5 p-2.5 rounded-2xl bg-white/[0.01] border transition-all duration-300 relative group/bank cursor-pointer h-[84px]",
                        bank.border,
                        selectedBank === bank.type 
                          ? "border-amber-500/60 bg-amber-500/[0.03] shadow-[0_0_15px_rgba(245,158,11,0.15),inset_0_1px_0_rgba(255,255,255,0.05)] text-amber-200" 
                          : "border-white/5 text-slate-400 hover:text-slate-200"
                      )}
                    >
                      <div className="w-8 h-8 sm:w-9 sm:h-9 group-hover/bank:scale-105 transition-transform duration-300 shrink-0">
                        {bank.logo}
                      </div>
                      <span className="text-[10px] font-semibold tracking-wide text-center truncate w-full mt-1">{bank.name}</span>
                      {selectedBank === bank.type && (
                        <div className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-amber-500 rounded-full flex items-center justify-center text-slate-950">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2-Column fields row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                    {selectedBank === "momo" || selectedBank === "zalopay" ? "Số điện thoại đăng ký ví" : "Số tài khoản ngân hàng"}
                  </label>
                  <input
                    required
                    type="text"
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full bg-white/[0.02] focus:bg-white/[0.05] border border-white/10 focus:border-amber-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(245,158,11,0.15)] font-mono text-slate-200"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">Tên gợi nhớ tài khoản</label>
                  <input
                    required
                    type="text"
                    value={accountName}
                    onChange={(e) => setAccountName(e.target.value)}
                    className="w-full bg-white/[0.02] focus:bg-white/[0.05] border border-white/10 focus:border-amber-500/50 rounded-xl px-4 py-3 text-sm focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(245,158,11,0.15)] text-slate-200"
                  />
                </div>
              </div>

              {/* Balance */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                  {selectedBank === "tcb" ? "Hạn mức tín dụng hiện tại" : "Số dư khả dụng hiện tại"}
                </label>
                <div className="relative flex items-center">
                  <input
                    required
                    type="text"
                    value={balance}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, "");
                      setBalance(val ? Number(val).toLocaleString("en-US") : "");
                    }}
                    className="w-full bg-white/[0.02] focus:bg-white/[0.05] border border-white/10 focus:border-amber-500/50 rounded-xl px-4 py-3 pr-12 text-sm focus:outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(245,158,11,0.15)] text-slate-200 font-mono tracking-wide"
                  />
                  <span className="absolute right-4 text-xs font-bold text-slate-500 select-none">VND</span>
                </div>
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-3 mt-2 border-t border-white/5 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditDialogOpen(false);
                    setEditingAccount(null);
                  }}
                  className="px-5 py-2.5 rounded-full hover:bg-white/5 border border-white/10 text-xs font-semibold text-neutral-300 hover:text-white transition-all active:scale-95 cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative group flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all duration-300 shadow-[0_8px_24px_rgba(245,158,11,0.25)] active:scale-95 disabled:opacity-60 cursor-pointer overflow-hidden"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span>Đang lưu...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Lưu thay đổi</span>
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* ======================================================================
          DIALOG FORM 3: CONFIRM DELETE (Glass Caution Dialog & Flashing Neon)
          ====================================================================== */}
      {isDeleteDialogOpen && deletingAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            onClick={() => {
              setIsDeleteDialogOpen(false);
              setDeletingAccount(null);
            }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
          />
          
          <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-slate-950/70 border border-red-500/20 p-6 sm:p-8 backdrop-blur-3xl shadow-[0_32px_64px_rgba(0,0,0,0.8)] flex flex-col items-center text-center gap-5 z-10 transition-all duration-300 animate-scale-up">
            
            {/* Animating Red/Orange Border Beam */}
            <BorderBeam size={150} duration={4} colorFrom="#ef4444" colorTo="#f97316" className="opacity-90" />
            
            <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 shadow-[0_0_20px_rgba(239,68,68,0.2)] animate-pulse">
              <AlertTriangle className="w-8 h-8" />
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="text-lg font-bold text-slate-100">Xác nhận xóa liên kết</h3>
              <p className="text-xs text-slate-400 px-2 leading-relaxed">
                Bạn có chắc chắn muốn ngắt kết nối Sandbox Fintech và gỡ bỏ tài khoản <strong className="text-red-400">{deletingAccount.title}</strong> ({deletingAccount.number}) khỏi hệ thống VinaFin không?
              </p>
            </div>

            <div className="flex gap-3 w-full border-t border-white/5 pt-4 mt-1">
              <button
                type="button"
                onClick={() => {
                  setIsDeleteDialogOpen(false);
                  setDeletingAccount(null);
                }}
                className="flex-1 py-2.5 rounded-full hover:bg-white/5 border border-white/10 text-xs font-semibold text-slate-300 hover:text-white transition-all active:scale-95 cursor-pointer"
              >
                Hủy bỏ
              </button>
              <button
                type="button"
                onClick={handleDeleteConfirm}
                disabled={isSubmitting}
                className="flex-1 py-2.5 rounded-full bg-red-500 hover:bg-red-400 text-white text-xs font-bold transition-all duration-300 shadow-[0_8px_24px_rgba(239,68,68,0.25)] active:scale-95 disabled:opacity-60 cursor-pointer flex items-center justify-center gap-1.5"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Đang xóa...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Xóa kết nối</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ======================================================================
          DIALOG FORM 4: TRANSACTIONS LIST (Glass Statement & Mock statement data)
          ====================================================================== */}
      {isTxDialogOpen && txAccount && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            onClick={() => {
              setIsTxDialogOpen(false);
              setTxAccount(null);
            }}
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity duration-300 animate-fade-in"
          />
          
          <div className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-slate-950/65 border border-white/10 p-6 sm:p-8 backdrop-blur-3xl shadow-[0_32px_64px_rgba(0,0,0,0.8)] flex flex-col gap-5 z-10 transition-all duration-300 animate-scale-up">
            
            {/* Animating Border Beam for statement */}
            <BorderBeam size={200} duration={5} colorFrom="#10b981" colorTo="#06b6d4" className="opacity-80" />
            
            {/* Header */}
            <div className="flex justify-between items-center pb-3 border-b border-white/5">
              <h2 className="text-lg sm:text-xl font-bold tracking-wide flex items-center gap-2">
                <History className="w-5 h-5 text-cyan-400" />
                <AuroraText colors={["#10b981", "#06b6d4", "#6366f1"]}>
                  Lịch sử giao dịch
                </AuroraText>
              </h2>
              <button
                type="button"
                onClick={() => {
                  setIsTxDialogOpen(false);
                  setTxAccount(null);
                }}
                className="p-1.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/10 text-slate-400 hover:text-white transition-all active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Selected Account Mini Header */}
            <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.02] border border-white/5">
              <div className="w-10 h-10 shrink-0">
                {renderLogo(txAccount.type)}
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-bold text-slate-200 truncate">{txAccount.title}</span>
                <span className="text-[10px] font-mono text-slate-400 mt-0.5">{txAccount.number}</span>
              </div>
            </div>

            {/* Transactions Statement List */}
            <div className="flex flex-col gap-2 max-h-[260px] overflow-y-auto pr-1">
              {getMockTransactions(txAccount.type).map((tx, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 rounded-xl bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 transition-all">
                  <div className="flex flex-col min-w-0 gap-0.5">
                    <span className="text-xs font-bold text-slate-200 truncate">{tx.desc}</span>
                    <span className="text-[9px] text-slate-500 font-medium">{tx.time}</span>
                  </div>
                  <span className={cn(
                    "text-xs font-bold font-mono shrink-0 pl-3",
                    tx.amount.startsWith("+") ? "text-emerald-400" : "text-slate-300"
                  )}>
                    {tx.amount}
                  </span>
                </div>
              ))}
            </div>

            {/* Notice Footer */}
            <div className="flex justify-between items-center pt-3 border-t border-white/5">
              <span className="text-[10px] text-slate-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block animate-pulse" />
                Đồng bộ trực tiếp Sandbox
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsTxDialogOpen(false);
                  setTxAccount(null);
                }}
                className="px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-xs font-semibold text-white transition-all active:scale-95 cursor-pointer"
              >
                Đóng
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Embedded CSS animations for Dialog Backdrop and Scale effects */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.96); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in {
          animation: fadeIn 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-scale-up {
          animation: scaleUp 0.35s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
        }
      `}</style>
      
    </div>
  );
}
