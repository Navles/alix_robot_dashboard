export type RobotStatus = "online" | "offline" | "warning" | "charging" | "busy";

export interface Robot {
    id: string;
    name: string;
    status: RobotStatus;
    battery: number;
    location: string;
    lastMaintenance: string;
    organization: string;
    site?: string;
    model: string;
    serialNumber: string;
    firmware: string;
    coverageArea: string;
}

export interface StatusConfig {
    label: string;
    color: string;
    emoji: string;
    badgeVariant: "primary" | "warning" | "error" | "neutral" | "info" | "success";
    dotColor: string;
}

export function getStatusConfig(status: RobotStatus): StatusConfig {
    const configs: Record<RobotStatus, StatusConfig> = {
        online: { label: "Online", color: "text-emerald-600", emoji: "🟢", badgeVariant: "success", dotColor: "bg-emerald-500" },
        offline: { label: "Offline", color: "text-rose-600", emoji: "🔴", badgeVariant: "error", dotColor: "bg-rose-500" },
        warning: { label: "Warning", color: "text-amber-600", emoji: "🟠", badgeVariant: "warning", dotColor: "bg-amber-500" },
        charging: { label: "Charging", color: "text-yellow-600", emoji: "🟡", badgeVariant: "warning", dotColor: "bg-yellow-400" },
        busy: { label: "Busy", color: "text-blue-600", emoji: "🔵", badgeVariant: "info", dotColor: "bg-blue-500" },
    };
    return configs[status];
}

export function canScheduleJob(robot: Robot): boolean {
    if (robot.status === "offline") return false;
    if (robot.battery < 20) return false;
    return true;
}

export const MOCK_ROBOTS: Robot[] = [
    {
        id: "R-01",
        name: "CleanBot Alpha",
        status: "online",
        battery: 85,
        location: "Floor 1 - Lobby",
        lastMaintenance: "2024-01-10",
        organization: "HQ Building",
        site: "Main Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-01-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-02",
        name: "CleanBot Beta",
        status: "busy",
        battery: 92,
        location: "Floor 2 - Office A",
        lastMaintenance: "2024-01-08",
        organization: "HQ Building",
        site: "Main Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-02-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-03",
        name: "CleanBot Gamma",
        status: "warning",
        battery: 23,
        location: "Floor 2 - Office B",
        lastMaintenance: "2024-01-05",
        organization: "HQ Building",
        site: "East Wing",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-03-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-04",
        name: "CleanBot Delta",
        status: "online",
        battery: 78,
        location: "Floor 3 - Conference",
        lastMaintenance: "2024-01-12",
        organization: "East Wing",
        site: "Alpha Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-04-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-05",
        name: "CleanBot Epsilon",
        status: "offline",
        battery: 0,
        location: "Charging Station",
        lastMaintenance: "2024-01-01",
        organization: "East Wing",
        site: "Alpha Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-05-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-06",
        name: "CleanBot Zeta",
        status: "charging",
        battery: 45,
        location: "Floor 1 - Charging Dock",
        lastMaintenance: "2024-01-11",
        organization: "HQ Building",
        site: "Main Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-06-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-07",
        name: "CleanBot Eta",
        status: "online",
        battery: 88,
        location: "Floor 4 - Lab",
        lastMaintenance: "2024-01-09",
        organization: "Research Center",
        site: "Delta Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-07-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
    {
        id: "R-08",
        name: "CleanBot Theta",
        status: "warning",
        battery: 15,
        location: "Floor 3 - Restroom",
        lastMaintenance: "2023-12-28",
        organization: "HQ Building",
        site: "Main Site",
        model: "Janitor Pro X500",
        serialNumber: "JP-R-08-2024",
        firmware: "v3.2.1",
        coverageArea: "500 sq ft/hr"
    },
];

export const ORGANIZATIONS = ["All Organizations", "HQ Building", "East Wing", "Research Center"];
export const SITES: Record<string, string[]> = {
    "All Organizations": ["All Sites"],
    "HQ Building": ["All Sites", "Main Site", "East Wing"],
    "East Wing": ["All Sites", "Alpha Site", "Beta Site"],
    "Research Center": ["All Sites", "Delta Site", "Gamma Site"],
};

export function getBatteryColor(battery: number): string {
    if (battery > 50) return "text-green-500";
    if (battery > 20) return "text-amber-500";
    return "text-rose-500";
}

export function filterRobots(robots: Robot[], selectedOrg: string, selectedSite: string): Robot[] {
    let filtered = robots;
    if (selectedOrg !== "All Organizations") {
        filtered = filtered.filter((r) => r.organization === selectedOrg);
    }
    if (selectedSite !== "All Sites") {
        filtered = filtered.filter((r) => r.site === selectedSite);
    }
    return filtered;
}
