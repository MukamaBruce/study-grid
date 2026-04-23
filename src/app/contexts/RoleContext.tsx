import { createContext, useContext, useState, ReactNode } from 'react';

export type Role = 'admin' | 'public' | 'controller';

interface RoleContextType {
  role: Role;
  setRole: (role: Role) => void;
  assignedZone?: string;
  setAssignedZone?: (zone: string) => void;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('admin');
  const [assignedZone, setAssignedZone] = useState<string>('Kigali Arena Zone');

  return (
    <RoleContext.Provider value={{ role, setRole, assignedZone, setAssignedZone }}>
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const context = useContext(RoleContext);
  if (context === undefined) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
}