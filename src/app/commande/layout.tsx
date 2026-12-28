// ============================================================================
// LAYOUT
// ============================================================================

interface CommandeLayoutProps {
  children: React.ReactNode;
}

export default function CommandeLayout({ children }: CommandeLayoutProps) {
  return <div className="commande-layout">{children}</div>;
}
