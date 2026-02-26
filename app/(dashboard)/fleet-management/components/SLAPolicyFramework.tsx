"use client";

import React, { useState } from "react";
import {
    Settings,
    Clock,
    ListChecks,
    CalendarClock,
    SlidersHorizontal,
    Edit3,
    Save,
    X,
    ToggleLeft,
    ToggleRight,
    Info,
    ChevronDown,
    ChevronUp,
} from "lucide-react";

/* ─── EDITABLE VALUE ─── */
function EditableValue({
    value,
    onSave,
    suffix = "",
}: {
    value: string;
    onSave: (val: string) => void;
    suffix?: string;
}) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(value);

    if (editing) {
        return (
            <div className="flex items-center gap-1">
                <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    className="w-20 text-xs px-1.5 py-0.5 rounded border border-gray-300 focus:outline-none focus:border-green-500"
                    autoFocus
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            onSave(draft);
                            setEditing(false);
                        }
                        if (e.key === "Escape") {
                            setDraft(value);
                            setEditing(false);
                        }
                    }}
                />
                <span className="text-xs text-gray-500">{suffix}</span>
                <button
                    onClick={() => {
                        onSave(draft);
                        setEditing(false);
                    }}
                    className="p-0.5 rounded hover:bg-green-50"
                >
                    <Save className="w-3 h-3 text-green-600" />
                </button>
                <button
                    onClick={() => {
                        setDraft(value);
                        setEditing(false);
                    }}
                    className="p-0.5 rounded hover:bg-red-50"
                >
                    <X className="w-3 h-3 text-red-500" />
                </button>
            </div>
        );
    }

    return (
        <span
            className="text-gray-600 cursor-pointer group/val inline-flex items-center gap-1 hover:text-green-700 transition-colors"
            onClick={() => setEditing(true)}
        >
            : {value}
            {suffix && ` ${suffix}`}
            <Edit3 className="w-2.5 h-2.5 opacity-0 group-hover/val:opacity-100 transition-opacity" />
        </span>
    );
}

/* ─── TOGGLE ITEM ─── */
function ToggleItem({
    label,
    defaultOn = true,
}: {
    label: string;
    defaultOn?: boolean;
}) {
    const [on, setOn] = useState(defaultOn);

    return (
        <div className="flex items-center justify-between py-1">
            <span className="text-xs text-gray-600">{label}</span>
            <button
                onClick={() => setOn(!on)}
                className="transition-all duration-200"
                title={on ? "Enabled" : "Disabled"}
            >
                {on ? (
                    <ToggleRight className="w-5 h-5" style={{ color: "#1a5c2e" }} />
                ) : (
                    <ToggleLeft className="w-5 h-5 text-gray-400" />
                )}
            </button>
        </div>
    );
}

/* ─── SLA CARD DATA ─── */
interface SLACardData {
    title: string;
    icon: React.ElementType;
    items: { label: string; value: string; suffix?: string; editable?: boolean }[];
    toggles?: { label: string; defaultOn: boolean }[];
}

const initialCards: SLACardData[] = [
    {
        title: "SLA Target Configuration",
        icon: Clock,
        items: [
            { label: "Max time between cleans", value: "60", suffix: "min", editable: true },
            { label: "Incident response SLA", value: "10", suffix: "min", editable: true },
            { label: "Minimum daily cycles", value: "6", suffix: "times/day", editable: true },
        ],
        toggles: [
            { label: "Auto-escalation on breach", defaultOn: true },
            { label: "Notify facility manager", defaultOn: true },
        ],
    },
    {
        title: "Task Eligibility Matrix",
        icon: ListChecks,
        items: [
            { label: "Robot tasks", value: "sink, toilet, urinal cleaning", editable: false },
            { label: "Human tasks", value: "refills, deep clean, maintenance", editable: false },
            { label: "Hybrid tasks", value: "robot pre-clean + human finish", editable: false },
        ],
        toggles: [
            { label: "Allow hybrid task mode", defaultOn: true },
            { label: "Auto-assign by proximity", defaultOn: false },
        ],
    },
    {
        title: "Priority & Scheduling Rules",
        icon: CalendarClock,
        items: [
            { label: "Peak windows", value: "11:00-14:00, 18:00-21:00", editable: true },
            { label: "VIP restroom priority tiers", value: "Enabled", editable: false },
            { label: "Travel-time model constraints", value: "Active", editable: false },
        ],
        toggles: [
            { label: "Enable peak-hour boost", defaultOn: true },
            { label: "VIP priority override", defaultOn: true },
            { label: "Dynamic re-scheduling", defaultOn: false },
        ],
    },
    {
        title: "Operational Parameters",
        icon: SlidersHorizontal,
        items: [
            { label: "Robot capacity thresholds", value: "85", suffix: "%", editable: true },
            { label: "Human zone coverage limits", value: "3", suffix: "zones", editable: true },
            { label: "Quality score requirements", value: "90", suffix: "%", editable: true },
        ],
        toggles: [
            { label: "Auto-throttle on overload", defaultOn: true },
            { label: "Quality gate enforcement", defaultOn: true },
        ],
    },
];

export default function SLAPolicyFramework() {
    const [cards, setCards] = useState(initialCards);
    const [expandedCard, setExpandedCard] = useState<number | null>(null);
    const [savedMessage, setSavedMessage] = useState<string | null>(null);

    const handleValueSave = (
        cardIdx: number,
        itemIdx: number,
        newValue: string
    ) => {
        setCards((prev) => {
            const updated = [...prev];
            updated[cardIdx] = {
                ...updated[cardIdx],
                items: updated[cardIdx].items.map((item, i) =>
                    i === itemIdx ? { ...item, value: newValue } : item
                ),
            };
            return updated;
        });
        setSavedMessage(`${cards[cardIdx].items[itemIdx].label} updated to ${newValue}`);
        setTimeout(() => setSavedMessage(null), 2000);
    };

    return (
        <div className="space-y-6">
            {/* Section Header */}
            {/* <div className="text-center">
                <h2
                    className="text-2xl font-bold tracking-tight"
                    style={{ color: "#1a5c2e" }}
                >
                    SLA and Policy Framework
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                    Click values to edit • Toggle switches to enable/disable features
                </p>
            </div> */}

            {/* Toast notification */}
            {savedMessage && (
                <div
                    className="fixed top-4 right-4 z-50 bg-green-600 text-white text-sm px-4 py-2 rounded-lg shadow-lg flex items-center gap-2"
                    style={{ animation: "fadeIn 0.3s ease" }}
                >
                    <Save className="w-4 h-4" />
                    {savedMessage}
                </div>
            )}

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cards.map((card, cardIdx) => {
                    const CardIcon = card.icon;
                    const isExpanded = expandedCard === cardIdx;
                    return (
                        <div
                            key={card.title}
                            className="relative bg-gray-100 rounded-xl p-6 transition-all duration-300 hover:shadow-lg group"
                            style={{
                                border: isExpanded
                                    ? "2px solid #1a5c2e"
                                    : "1px solid #e5e7eb",
                            }}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="text-lg font-bold text-gray-900 tracking-tight">
                                    {card.title}
                                </h3>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() =>
                                            setExpandedCard(isExpanded ? null : cardIdx)
                                        }
                                        className="p-2 rounded-lg hover:bg-white/80 transition-colors"
                                        title={isExpanded ? "Collapse" : "Expand options"}
                                    >
                                        {isExpanded ? (
                                            <ChevronUp className="w-4 h-4 text-gray-500" />
                                        ) : (
                                            <ChevronDown className="w-4 h-4 text-gray-500" />
                                        )}
                                    </button>
                                    <button
                                        className="p-2 rounded-lg hover:bg-white/80 transition-colors"
                                        title="Configure"
                                    >
                                        <Settings
                                            className="w-5 h-5"
                                            style={{ color: "#d4940a" }}
                                        />
                                    </button>
                                </div>
                            </div>

                            {/* Items */}
                            <ul className="space-y-3">
                                {card.items.map((item, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                        <span
                                            className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                                            style={{ backgroundColor: "#1a5c2e" }}
                                        />
                                        <div className="text-sm text-gray-700 leading-relaxed">
                                            <span className="font-semibold text-gray-900">
                                                {item.label}
                                            </span>
                                            {item.editable ? (
                                                <EditableValue
                                                    value={item.value}
                                                    suffix={item.suffix}
                                                    onSave={(val) =>
                                                        handleValueSave(cardIdx, idx, val)
                                                    }
                                                />
                                            ) : (
                                                <span className="text-gray-600">
                                                    : {item.value}
                                                </span>
                                            )}
                                        </div>
                                    </li>
                                ))}
                            </ul>

                            {/* Expandable: Toggles */}
                            {isExpanded && card.toggles && (
                                <div
                                    className="mt-4 pt-4 border-t border-gray-200"
                                    style={{ animation: "fadeIn 0.3s ease" }}
                                >
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <Info className="w-3 h-3 text-gray-400" />
                                        <span className="text-xs font-semibold text-gray-500 uppercase">
                                            Feature Toggles
                                        </span>
                                    </div>
                                    {card.toggles.map((toggle, idx) => (
                                        <ToggleItem
                                            key={idx}
                                            label={toggle.label}
                                            defaultOn={toggle.defaultOn}
                                        />
                                    ))}
                                </div>
                            )}

                            {/* Subtle bottom accent */}
                            <div
                                className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ backgroundColor: "#d4940a" }}
                            />
                        </div>
                    );
                })}
            </div>

            <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}
