import { ReactNode } from 'react';
import { useRole } from '../contexts/RoleContext';

interface RoleBasedContentProps {
  adminContent: ReactNode;
  publicContent: ReactNode;
}

export function RoleBasedContent({ adminContent, publicContent }: RoleBasedContentProps) {
  const { role } = useRole();
  
  return <>{role === 'admin' ? adminContent : publicContent}</>;
}
