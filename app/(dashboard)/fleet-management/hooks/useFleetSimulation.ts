import { useState, useEffect } from "react";
import { Zone, Robot, Alert, Staff } from "../types";
import { initialZones, initialRobots, initialAlerts, initialStaff as initialStaffData } from "../data";

export function useFleetSimulation() {
    const [slaPercent, setSlaPercent] = useState(94);
    const [alertCount, setAlertCount] = useState(5);
    const [restroomLiveZones, setRestroomLiveZones] = useState<Zone[]>(initialZones);
    const [robots, setRobots] = useState<Robot[]>(initialRobots);
    const [staff, setStaff] = useState<Staff[]>(initialStaffData);
    const [alerts, setAlerts] = useState<Alert[]>(initialAlerts);
    const [restroomRobotRoute, setRestroomRobotRoute] = useState<{ x: number; y: number }[]>([
        { x: 31, y: 35 }, { x: 38, y: 15 }, { x: 50, y: 45 }, { x: 65, y: 20 }
    ]);
    const [time, setTime] = useState(new Date());

    // ─── SLA and Clock Updates ───
    useEffect(() => {
        const timer = setInterval(() => {
            setSlaPercent((p) => Math.min(100, Math.max(85, p + (Math.random() > 0.5 ? 1 : -1))));
            setAlertCount((c) => Math.max(0, c + (Math.random() > 0.7 ? 1 : Math.random() > 0.5 ? -1 : 0)));
            setTime(new Date());
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    // ─── Zone Status Simulation (Fixed per user request) ───
    useEffect(() => {
        // Statuses are permanently defined in data.ts
    }, []);

    // ─── Workforce Simulation (Robots & Staff) ───
    useEffect(() => {
        const timer = setInterval(() => {
            // Update Robots
            setRobots((prev) =>
                prev.map((r) => {
                    const isCleaningZone = restroomLiveZones.some(z => z.assigneeId === r.id && z.status === 'cleaning');
                    if (isCleaningZone) return { ...r, task: "Cleaning" };
                    return { ...r, task: "En route" };
                })
            );

            // Update Staff
            setStaff((prev) =>
                prev.map((s, idx) => {
                    const id = `S-0${idx + 1}`;
                    const isCleaningZone = restroomLiveZones.some(z => z.assigneeId === id && z.status === 'cleaning');
                    if (isCleaningZone) return { ...s, task: "Cleaning" };
                    return { ...s, task: "Inspecting" };
                })
            );

            setRestroomRobotRoute(prev => {
                const last = prev[prev.length - 1];
                const next = {
                    x: Math.max(25, Math.min(75, last.x + (Math.random() * 10 - 5))),
                    y: Math.max(15, Math.min(85, last.y + (Math.random() * 10 - 5)))
                };
                return [...prev.slice(-9), next];
            });
        }, 3000);
        return () => clearInterval(timer);
    }, [restroomLiveZones]);

    const ackAlert = (id: number) => setAlerts((p) => p.map((a) => (a.id === id ? { ...a, ack: true } : a)));

    return {
        slaPercent,
        alertCount,
        restroomLiveZones,
        robots,
        staff,
        alerts,
        restroomRobotRoute,
        time,
        ackAlert,
    };
}
