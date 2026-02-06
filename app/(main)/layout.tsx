import Header from "@/components/Header";

type MainLayoutProps = {
  children: React.ReactNode;
};

export default function MainLayout({ children }: MainLayoutProps) {
  return (
    <main className="min-h-screen dark:text-gray-400 text-gray-500">
      <Header />
      <div className="container py-10">{children}</div>
    </main>
  );
}
