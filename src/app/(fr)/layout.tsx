import RootShell from '@/components/RootShell';
import { baseMetadata } from '@/config/metadata';

export const metadata = baseMetadata;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="fr">{children}</RootShell>;
}
