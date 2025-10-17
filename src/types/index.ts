// types/index.ts
interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
}

interface TabButtonProps {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}

interface HeaderProps {
  balance: string;
  address: string;
}
