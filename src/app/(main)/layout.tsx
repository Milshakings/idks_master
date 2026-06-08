import { Header } from '@/components/layout/header';
import { BottomNavigationBar } from '@/components/layout/bottom-navigation-bar';

export default function MainAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pb-20 pt-4"> {/* pb-20 for bottom nav space */}
        <div className="container max-w-screen-lg mx-auto">
         {children}
        </div>
      </main>
      <BottomNavigationBar />
    </div>
  );
}
