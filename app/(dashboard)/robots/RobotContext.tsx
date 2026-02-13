"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { Robot, MOCK_ROBOTS, filterRobots } from './robotUtils';

interface RobotContextType {
    robots: Robot[];
    selectedOrg: string;
    setSelectedOrg: (org: string) => void;
    selectedSite: string;
    setSelectedSite: (site: string) => void;
    selectedRobot: Robot | null;
    setSelectedRobot: (robot: Robot | null) => void;
    filteredRobots: Robot[];
    isAddModalOpen: boolean;
    setIsAddModalOpen: (open: boolean) => void;
    isSpecModalOpen: boolean;
    setIsSpecModalOpen: (open: boolean) => void;
    isAssignModalOpen: boolean;
    setIsAssignModalOpen: (open: boolean) => void;
    assigningRobot: Robot | null;
    setAssigningRobot: (robot: Robot | null) => void;
}

const RobotContext = createContext<RobotContextType | undefined>(undefined);

export function RobotProvider({ children }: { children: ReactNode }) {
    const [robots, setRobots] = useState<Robot[]>(MOCK_ROBOTS);
    const [selectedOrg, setSelectedOrg] = useState("All Organizations");
    const [selectedSite, setSelectedSite] = useState("All Sites");
    const [selectedRobot, setSelectedRobot] = useState<Robot | null>(null);
    const [assigningRobot, setAssigningRobot] = useState<Robot | null>(null);

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isSpecModalOpen, setIsSpecModalOpen] = useState(false);
    const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);

    const filteredRobots = useMemo(() =>
        filterRobots(robots, selectedOrg, selectedSite),
        [robots, selectedOrg, selectedSite]
    );

    return (
        <RobotContext.Provider
            value={{
                robots,
                selectedOrg,
                setSelectedOrg,
                selectedSite,
                setSelectedSite,
                selectedRobot,
                setSelectedRobot,
                filteredRobots,
                isAddModalOpen,
                setIsAddModalOpen,
                isSpecModalOpen,
                setIsSpecModalOpen,
                isAssignModalOpen,
                setIsAssignModalOpen,
                assigningRobot,
                setAssigningRobot,
            }}
        >
            {children}
        </RobotContext.Provider>
    );
}

export function useRobot() {
    const context = useContext(RobotContext);
    if (context === undefined) {
        throw new Error('useRobot must be used within a RobotProvider');
    }
    return context;
}


