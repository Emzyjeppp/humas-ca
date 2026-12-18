"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckSquare,
  ClipboardCopy,
  ExternalLink,
  FileText,
  ListChecks,
  Plus,
  Square,
  Trash2,
  BookOpen,
} from "lucide-react";
import {
  AbsentMember,
  HUMAS_TIMELINE,
  IMPORTANT_LINKS,
  MEETING_RULES,
  MEETINGS,
  PANITIA_LIST,
  RKK_MEETINGS,
  TS_COLOR_CODES,
  buildPelaporanText,
  buildPresensiText,
  buildReminderRkkText,
  buildReminderText,
  buildUndanganRkkText,
  buildUndanganText,
} from "@/data/humasData";

type MainTab = "templates" | "tasks" | "sop";
type TemplateTab = "undangan" | "undangan-rkk" | "reminder" | "reminder-rkk" | "presensi" | "pelaporan";

export default function HumasDashboard() {
  const [mainTab, setMainTab] = useState<MainTab>("templates");
  const [templateTab, setTemplateTab] = useState<TemplateTab>("undangan");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Selected meeting for Undangan & Reminder
  const [selectedMeetingId, setSelectedMeetingId] = useState<number>(1);
  const selectedMeeting = useMemo(
    () => MEETINGS.find((m) => m.id === selectedMeetingId) ?? MEETINGS[0],
    [selectedMeetingId]
  );

  // Undangan state
  const [mode, setMode] = useState<"online" | "offline">("online");
  const [hariTanggal, setHariTanggal] = useState<string>(MEETINGS[0].hariTanggal);
  const [jam, setJam] = useState<string>("18.30 WIB - Selesai");
  const [tempat, setTempat] = useState<string>("Google Meet (https://meet.google.com/dtx-yabg-dhu)");
  const [customAgendas, setCustomAgendas] = useState<string>(MEETINGS[0].agendas.join("\n"));

  // Undangan & Reminder RKK state
  const [selectedRkkId, setSelectedRkkId] = useState<number>(1);
  const [rkkKe, setRkkKe] = useState<string>(RKK_MEETINGS[0].ke);
  const [rkkHariTanggal, setRkkHariTanggal] = useState<string>(RKK_MEETINGS[0].hariTanggal);
  const [rkkJam, setRkkJam] = useState<string>("18.30 WIB - Selesai");
  const [rkkAgendas, setRkkAgendas] = useState<string>(RKK_MEETINGS[0].agendas.join("\n"));

  const [presensiJenisRapat, setPresensiJenisRapat] = useState<"RKU" | "RKK" | "">("");
  const [selectedPresensiMeetingId, setSelectedPresensiMeetingId] = useState<number>(2);
  const [selectedPresensiRkkId, setSelectedPresensiRkkId] = useState<number>(1);
  const [presensiHariTanggal, setPresensiHariTanggal] = useState<string>(MEETINGS[1].hariTanggal);
  const [presensiLink, setPresensiLink] = useState<string>("https://forms.gle/9qhj3453vrUaWcV26");
  const [presensiBatasWaktu, setPresensiBatasWaktu] = useState<string>("21.30 WIB");

  const handleSelectRkk = (id: number) => {
    setSelectedRkkId(id);
    const found = RKK_MEETINGS.find((m) => m.id === id);
    if (found) {
      setRkkKe(found.ke);
      setRkkHariTanggal(found.hariTanggal);
    }
    setRkkAgendas(found ? found.agendas.join("\n") : "Evaluasi progres seluruh koordinator");
  };

  // Sync meeting selection into Undangan/Reminder fields
  const handleSelectMeeting = (id: number) => {
    setSelectedMeetingId(id);
    const found = MEETINGS.find((m) => m.id === id);
    if (found) {
      setHariTanggal(found.hariTanggal);
      setCustomAgendas(found.agendas.join("\n"));
    }
  };

  const handleSelectPresensiType = (type: "RKU" | "RKK") => {
    setPresensiJenisRapat(type);
    const found = type === "RKU" ? MEETINGS[1] : RKK_MEETINGS[0];
    setPresensiHariTanggal(found.hariTanggal);
  };

  const handleSelectPresensiMeeting = (id: number) => {
    setSelectedPresensiMeetingId(id);
    const found = MEETINGS.find((m) => m.id === id);
    if (found) setPresensiHariTanggal(found.hariTanggal);
  };

  const handleSelectPresensiRkk = (id: number) => {
    setSelectedPresensiRkkId(id);
    const found = RKK_MEETINGS.find((m) => m.id === id);
    if (found) setPresensiHariTanggal(found.hariTanggal);
  };

  // Pelaporan state
  const [absentMembers, setAbsentMembers] = useState<AbsentMember[]>([
    {
      id: "m1",
      nama: "",
      divisi: "",
      peran: "Penanggung Jawab",
      status: "Izin terlambat",
      alasan: "",
    },
  ]);

  // Task checklist state (persisted in localStorage)
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem("humas_completed_tasks_2026");
      if (saved) {
        setCompletedTasks(JSON.parse(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleTask = (id: string) => {
    setCompletedTasks((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem("humas_completed_tasks_2026", JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const agendaList = useMemo(
    () =>
      customAgendas
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    [customAgendas]
  );

  const rkkAgendaList = useMemo(
    () =>
      rkkAgendas
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean),
    [rkkAgendas]
  );

  const generatedText = useMemo(() => {
    if (templateTab === "undangan") {
      return buildUndanganText({
        rapatKe: selectedMeeting.ke,
        mode,
        hariTanggal,
        jam,
        tempat,
        agendas: agendaList,
      });
    }
    if (templateTab === "undangan-rkk") {
      return buildUndanganRkkText({
        rapatKe: rkkKe,
        hariTanggal: rkkHariTanggal,
        jam: rkkJam,
        tempat: "Google Meet (https://meet.google.com/dtx-yabg-dhu)",
        agendas: rkkAgendaList,
      });
    }
    if (templateTab === "reminder") {
      return buildReminderText({
        rapatKe: selectedMeeting.ke,
        hariTanggal,
        jam,
        linkMeet: "https://meet.google.com/dtx-yabg-dhu",
        agendas: agendaList,
      });
    }
    if (templateTab === "reminder-rkk") {
      return buildReminderRkkText({
        rapatKe: rkkKe,
        hariTanggal: rkkHariTanggal,
        jam: rkkJam,
        linkMeet: "https://meet.google.com/dtx-yabg-dhu",
        agendas: rkkAgendaList,
      });
    }
    if (templateTab === "presensi") {
      const jenisRapat = presensiJenisRapat || "RKU";
      const meeting = jenisRapat === "RKU"
        ? MEETINGS.find((m) => m.id === selectedPresensiMeetingId) ?? MEETINGS[1]
        : RKK_MEETINGS.find((m) => m.id === selectedPresensiRkkId) ?? RKK_MEETINGS[0];
      return buildPresensiText({
        jenisRapat,
        rapatKe: meeting.ke,
        hariTanggal: presensiHariTanggal,
        linkPresensi: presensiLink,
        batasWaktu: presensiBatasWaktu,
      });
    }
    return buildPelaporanText(absentMembers);
  }, [
    templateTab,
    selectedMeeting,
    mode,
    hariTanggal,
    jam,
    tempat,
    agendaList,
    rkkKe,
    rkkHariTanggal,
    rkkJam,
    rkkAgendaList,
    absentMembers,
    presensiJenisRapat,
    selectedPresensiMeetingId,
    selectedPresensiRkkId,
    presensiHariTanggal,
    presensiLink,
    presensiBatasWaktu,
  ]);

  const handleCopy = async (text: string, key: string) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // ignore copy errors
    }
  };

  const addAbsentMember = () => {
    setAbsentMembers((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        nama: "",
        divisi: "",
        peran: "Penanggung Jawab",
        status: "Izin terlambat",
        alasan: "",
      },
    ]);
  };

  const updateAbsentMember = (id: string, patch: Partial<AbsentMember>) => {
    setAbsentMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)));
  };

  const removeAbsentMember = (id: string) => {
    setAbsentMembers((prev) => prev.filter((m) => m.id !== id));
  };

  const completedCount = HUMAS_TIMELINE.filter((t) => completedTasks[t.id]).length;

  return (
    <div className="min-h-screen bg-[#050505] text-[#FFFFFF]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-[#222222] bg-[#050505]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#800000] text-sm font-bold text-white">
              HM
            </div>
            <div>
              <h1 className="text-base font-semibold tracking-tight text-[#FFFFFF]">
                Humas Hub — HIMAFORKA
              </h1>
              <p className="text-xs text-[#A3A3A3]">Kuliah Umum 2026 • SOP, Task & Template</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-1 rounded-lg border border-[#222222] bg-[#080808] p-1">
            <button
              type="button"
              onClick={() => setMainTab("templates")}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                mainTab === "templates"
                  ? "bg-[#800000] text-white"
                  : "text-[#A3A3A3] hover:bg-[#222222] hover:text-white"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              Copas Template
            </button>
            <button
              type="button"
              onClick={() => setMainTab("tasks")}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                mainTab === "tasks"
                  ? "bg-[#800000] text-white"
                  : "text-[#A3A3A3] hover:bg-[#222222] hover:text-white"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5" />
              Task & Jadwal ({completedCount}/{HUMAS_TIMELINE.length})
            </button>
            <button
              type="button"
              onClick={() => setMainTab("sop")}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                mainTab === "sop"
                  ? "bg-[#800000] text-white"
                  : "text-[#A3A3A3] hover:bg-[#222222] hover:text-white"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              SOP & Tautan
            </button>
            <Link
              href="/presensi-rekap"
              className="flex items-center gap-2 rounded-md px-3 py-1.5 text-xs font-medium text-[#A3A3A3] transition hover:bg-[#222222] hover:text-white"
            >
              <CheckSquare className="h-3.5 w-3.5" />
              Rekap Presensi
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* TAB 1: COPAS TEMPLATE */}
        {mainTab === "templates" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left: Form Controls */}
            <section className="space-y-4 rounded-xl border border-[#222222] bg-[#111111] p-5 lg:col-span-6">
              <div className="flex flex-wrap gap-2 border-b border-[#222222] pb-4">
                {(
                  [
                    { id: "undangan", label: "Undangan Rapat RKU" },
                    { id: "undangan-rkk", label: "Undangan Rapat RKK" },
                    { id: "reminder", label: "Reminder RKU (H-1 Jam)" },
                    { id: "reminder-rkk", label: "Reminder RKK (H-1 Jam)" },
                    { id: "presensi", label: "Presensi RKU" },
                    { id: "pelaporan", label: "Pelaporan Rapat" },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTemplateTab(t.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                      templateTab === t.id
                        ? "bg-[#800000] text-white"
                        : "border border-[#222222] bg-[#080808] text-[#EAEAEA] hover:bg-[#222222]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>

              {templateTab === "presensi" ? (
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#800000]/40 bg-[#800000]/10 px-3 py-2 text-xs text-[#EAEAEA]">
                    Pilih jenis rapat terlebih dahulu, lalu pilih pertemuan dan tanggal presensinya.
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">Jenis Rapat</label>
                    <select value={presensiJenisRapat} onChange={(e) => handleSelectPresensiType(e.target.value as "RKU" | "RKK")} className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none">
                      <option value="" disabled>Pilih jenis rapat</option>
                      <option value="RKU">Rapat Koordinasi Umum (RKU)</option>
                      <option value="RKK">Rapat Koordinasi Koordinator (RKK)</option>
                    </select>
                  </div>
                  {presensiJenisRapat && (
                    <>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">Pilih Pertemuan {presensiJenisRapat}</label>
                        <select value={presensiJenisRapat === "RKU" ? selectedPresensiMeetingId : selectedPresensiRkkId} onChange={(e) => presensiJenisRapat === "RKU" ? handleSelectPresensiMeeting(Number(e.target.value)) : handleSelectPresensiRkk(Number(e.target.value))} className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none">
                          {presensiJenisRapat === "RKU" ? MEETINGS.map((m) => <option key={m.id} value={m.id}>RKU {m.ke} — {m.tanggal}</option>) : RKK_MEETINGS.map((m) => <option key={m.id} value={m.id}>RKK {m.ke} — {m.tanggal}</option>)}
                        </select>
                      </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">Hari, Tanggal</label>
                      <input type="text" value={presensiHariTanggal} onChange={(e) => setPresensiHariTanggal(e.target.value)} className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">Batas Waktu Pengisian</label>
                      <input type="text" value={presensiBatasWaktu} onChange={(e) => setPresensiBatasWaktu(e.target.value)} className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none" />
                    </div>
                  </div>
                    </>
                  )}
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">Link Presensi</label>
                    <input type="url" value={presensiLink} onChange={(e) => setPresensiLink(e.target.value)} className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none" />
                  </div>
                </div>
              ) : templateTab === "undangan-rkk" || templateTab === "reminder-rkk" ? (
                <div className="space-y-4">
                  <div className="rounded-lg border border-[#800000]/40 bg-[#800000]/10 px-3 py-2 text-xs text-[#EAEAEA]">
                    Rapat RKK dilaksanakan full online (baca notulensi & update progres koordinator).
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                      Pilih Jadwal RKK (Sesuai TS)
                    </label>
                    <select
                      value={selectedRkkId}
                      onChange={(e) => handleSelectRkk(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                    >
                      {RKK_MEETINGS.map((m) => (
                        <option key={m.id} value={m.id}>
                          RKK {m.ke} — {m.tanggal}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                        RKK ke-
                      </label>
                      <input
                        type="text"
                        value={rkkKe}
                        onChange={(e) => setRkkKe(e.target.value)}
                        className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                        Hari, Tanggal
                      </label>
                      <input
                        type="text"
                        value={rkkHariTanggal}
                        onChange={(e) => setRkkHariTanggal(e.target.value)}
                        className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                        Waktu
                      </label>
                      <input
                        type="text"
                        value={rkkJam}
                        onChange={(e) => setRkkJam(e.target.value)}
                        className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                      Agenda Pembahasan (1 baris = 1 poin)
                    </label>
                    <textarea
                      rows={5}
                      value={rkkAgendas}
                      onChange={(e) => setRkkAgendas(e.target.value)}
                      className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                    />
                  </div>
                </div>
              ) : templateTab !== "pelaporan" ? (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                      Pilih Rapat RKU (Otomatis isi tanggal & agenda)
                    </label>
                    <select
                      value={selectedMeetingId}
                      onChange={(e) => handleSelectMeeting(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                    >
                      {MEETINGS.map((m) => (
                        <option key={m.id} value={m.id}>
                          Pertemuan {m.ke} — {m.tanggal}
                        </option>
                      ))}
                    </select>
                  </div>

                  {templateTab === "undangan" && (
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                          Pelaksanaan
                        </label>
                        <select
                          value={mode}
                          onChange={(e) => {
                            const nextMode = e.target.value as "online" | "offline";
                            setMode(nextMode);
                            setTempat(
                              nextMode === "offline"
                                ? ""
                                : "Google Meet (https://meet.google.com/dtx-yabg-dhu)"
                            );
                          }}
                          className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                        >
                          <option value="online">Online</option>
                          <option value="offline">Offline</option>
                        </select>
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                          Tempat / Link
                        </label>
                        <input
                          type="text"
                          value={tempat}
                          placeholder={mode === "offline" ? "Contoh: Ruang R.201" : "Link Google Meet"}
                          onChange={(e) => setTempat(e.target.value)}
                          className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                        Hari, Tanggal
                      </label>
                      <input
                        type="text"
                        value={hariTanggal}
                        onChange={(e) => setHariTanggal(e.target.value)}
                        className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                        Waktu
                      </label>
                      <input
                        type="text"
                        value={jam}
                        onChange={(e) => setJam(e.target.value)}
                        className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-medium text-[#A3A3A3]">
                      Agenda Pembahasan (1 baris = 1 poin)
                    </label>
                    <textarea
                      rows={5}
                      value={customAgendas}
                      onChange={(e) => setCustomAgendas(e.target.value)}
                      className="w-full rounded-lg border border-[#222222] bg-[#080808] px-3 py-2 text-sm text-[#FFFFFF] focus:border-[#800000] focus:outline-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-[#A3A3A3]">
                      Daftar panitia yang izin terlambat / berhalangan hadir:
                    </p>
                    <button
                      type="button"
                      onClick={addAbsentMember}
                      className="flex items-center gap-1 rounded-lg bg-[#800000] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#990000]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Tambah
                    </button>
                  </div>

                  {absentMembers.map((member, index) => (
                    <div
                      key={member.id}
                      className="space-y-2 rounded-lg border border-[#222222] bg-[#080808] p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium text-[#EAEAEA]">
                          Panitia #{index + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeAbsentMember(member.id)}
                          className="text-[#A3A3A3] hover:text-red-400"
                          title="Hapus"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <select
                          value={member.nama}
                          onChange={(e) => {
                            const selectedNama = e.target.value;
                            const found = PANITIA_LIST.find(
                              (p) => p.nama === selectedNama
                            );
                            updateAbsentMember(member.id, {
                              nama: selectedNama,
                              divisi: found ? found.divisi : member.divisi,
                            });
                          }}
                          className="rounded-md border border-[#222222] bg-[#111111] px-2.5 py-1.5 text-xs text-white focus:border-[#800000] focus:outline-none"
                        >
                          <option value="">Pilih Nama Lengkap...</option>
                          {PANITIA_LIST.map((p) => (
                            <option key={p.nama} value={p.nama}>
                              {p.nama}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          placeholder="Divisi (misal: Sie Acara)"
                          value={member.divisi}
                          onChange={(e) =>
                            updateAbsentMember(member.id, { divisi: e.target.value })
                          }
                          className="rounded-md border border-[#222222] bg-[#111111] px-2.5 py-1.5 text-xs text-white focus:border-[#800000] focus:outline-none"
                        />
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        <select
                          value={member.peran}
                          onChange={(e) =>
                            updateAbsentMember(member.id, {
                              peran: e.target.value as AbsentMember["peran"],
                            })
                          }
                          className="rounded-md border border-[#222222] bg-[#111111] px-2.5 py-1.5 text-xs text-white focus:border-[#800000] focus:outline-none"
                        >
                          <option value="Penanggung Jawab">Penanggung Jawab (pakai Kak)</option>
                          <option value="Koordinator">Koordinator (tanpa Kak)</option>
                          <option value="Anggota">Anggota (tanpa Kak)</option>
                        </select>
                        <select
                          value={member.status}
                          onChange={(e) =>
                            updateAbsentMember(member.id, {
                              status: e.target.value as AbsentMember["status"],
                            })
                          }
                          className="rounded-md border border-[#222222] bg-[#111111] px-2.5 py-1.5 text-xs text-white focus:border-[#800000] focus:outline-none"
                        >
                          <option value="Izin terlambat">Izin terlambat</option>
                          <option value="Berhalangan hadir">Berhalangan hadir</option>
                        </select>
                        <input
                          type="text"
                          placeholder="Alasan"
                          value={member.alasan}
                          onChange={(e) =>
                            updateAbsentMember(member.id, { alasan: e.target.value })
                          }
                          className="rounded-md border border-[#222222] bg-[#111111] px-2.5 py-1.5 text-xs text-white focus:border-[#800000] focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Right: Live Preview + Copy */}
            <section className="flex flex-col rounded-xl border border-[#222222] bg-[#111111] p-5 lg:col-span-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-[#FFFFFF]">Preview Siap Copas</h2>
                <button
                  type="button"
                  onClick={() => handleCopy(generatedText, templateTab)}
                  className="flex items-center gap-1.5 rounded-lg bg-[#800000] px-3 py-1.5 text-xs font-medium text-white transition hover:bg-[#990000]"
                >
                  {copiedKey === templateTab ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Tersalin!
                    </>
                  ) : (
                    <>
                      <ClipboardCopy className="h-3.5 w-3.5" />
                      Salin Teks
                    </>
                  )}
                </button>
              </div>
              <pre className="flex-1 whitespace-pre-wrap rounded-lg border border-[#222222] bg-[#080808] p-4 font-sans text-xs leading-relaxed text-[#EAEAEA]">
                {generatedText}
              </pre>
            </section>
          </div>
        )}

        {/* TAB 2: TASK & JADWAL */}
        {mainTab === "tasks" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Timeline Khusus Humas */}
            <section className="rounded-xl border border-[#222222] bg-[#111111] p-5 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <h2 className="text-sm font-semibold text-[#FFFFFF]">
                    Timeline & Deadline Divisi Humas
                  </h2>
                  <p className="text-xs text-[#A3A3A3]">
                    Klik untuk menandai tugas selesai (tersimpan otomatis)
                  </p>
                </div>
                <span className="rounded-full bg-[#800000]/20 px-2.5 py-1 text-xs font-medium text-[#EAEAEA]">
                  {completedCount}/{HUMAS_TIMELINE.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {HUMAS_TIMELINE.map((task) => {
                  const done = Boolean(completedTasks[task.id]);
                  return (
                    <button
                      key={task.id}
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition ${
                        done
                          ? "border-[#800000]/50 bg-[#080808] opacity-75"
                          : "border-[#222222] bg-[#080808] hover:border-[#800000]"
                      }`}
                    >
                      {done ? (
                        <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#800000]" />
                      ) : (
                        <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#A3A3A3]" />
                      )}
                      <div>
                        <div className="text-xs font-semibold text-[#EAEAEA]">{task.tanggal}</div>
                        <div
                          className={`mt-0.5 text-xs ${
                            done ? "line-through text-[#A3A3A3]" : "text-[#A3A3A3]"
                          }`}
                        >
                          {task.target}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Rangkaian 8 Pertemuan */}
            <section className="rounded-xl border border-[#222222] bg-[#111111] p-5 lg:col-span-7">
              <div className="mb-4">
                <h2 className="text-sm font-semibold text-[#FFFFFF]">
                  Rangkaian Pertemuan & Agenda Rapat (RKU)
                </h2>
                <p className="text-xs text-[#A3A3A3]">
                  Acuan pengisian template undangan & reminder sesuai tanggal berjalan
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {MEETINGS.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-lg border border-[#222222] bg-[#080808] p-3.5"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#FFFFFF]">
                        Pertemuan {m.ke}
                      </span>
                      <span className="rounded bg-[#222222] px-2 py-0.5 text-[11px] text-[#EAEAEA]">
                        {m.tanggal}
                      </span>
                    </div>
                    <ul className="space-y-1 text-xs text-[#A3A3A3]">
                      {m.agendas.map((ag, i) => (
                        <li key={i} className="leading-snug">
                          • {ag}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: SOP & TAUTAN */}
        {mainTab === "sop" && (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Tautan Penting */}
            <section className="rounded-xl border border-[#222222] bg-[#111111] p-5 lg:col-span-6">
              <h2 className="mb-4 text-sm font-semibold text-[#FFFFFF]">
                Tautan Dokumen Penting
              </h2>
              <div className="space-y-3">
                {IMPORTANT_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between rounded-lg border border-[#222222] bg-[#080808] p-3.5 transition hover:border-[#800000] hover:bg-[#222222]/40"
                  >
                    <div>
                      <div className="text-sm font-medium text-[#FFFFFF]">{link.label}</div>
                      <div className="text-xs text-[#A3A3A3]">{link.description}</div>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-[#A3A3A3]" />
                  </a>
                ))}
              </div>
            </section>

            {/* Ketentuan Rapat & Kode Warna TS */}
            <section className="space-y-6 rounded-xl border border-[#222222] bg-[#111111] p-5 lg:col-span-6">
              <div>
                <h2 className="mb-3 text-sm font-semibold text-[#FFFFFF]">
                  Ketentuan Rapat Koordinasi
                </h2>
                <div className="space-y-2">
                  {MEETING_RULES.map((rule) => (
                    <div
                      key={rule.label}
                      className="rounded-lg border border-[#222222] bg-[#080808] p-3"
                    >
                      <div className="text-xs font-semibold text-[#EAEAEA]">{rule.label}</div>
                      <div className="text-xs text-[#A3A3A3]">{rule.detail}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-3 text-sm font-semibold text-[#FFFFFF]">
                  Kode Warna Time Schedule (TS)
                </h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {TS_COLOR_CODES.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-start gap-2.5 rounded-lg border border-[#222222] bg-[#080808] p-3"
                    >
                      <span
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-sm border border-[#222222]"
                        style={{ backgroundColor: item.color }}
                      />
                      <div>
                        <div className="text-xs font-semibold text-[#EAEAEA]">{item.name}</div>
                        <div className="text-xs text-[#A3A3A3]">{item.meaning}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
