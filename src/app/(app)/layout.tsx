import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      {/* Enhanced gradient background with shapes for glass effect */}
      <div className="fixed inset-0 -z-10 overflow-hidden w-screen h-screen bg-gradient-to-br from-pink-50 via-orange-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
        {/* Animated gradient blobs - particle effect floating upward */}
        <div className="absolute bottom-[20%] left-[5%] w-[600px] h-[600px] bg-gradient-to-br from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob" />
        <div className="absolute bottom-[-20%] left-[15%] w-[700px] h-[700px] bg-gradient-to-br from-orange-400 to-amber-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-2 animation-delay-3000" />
        <div className="absolute bottom-[60%] left-[30%] w-[550px] h-[550px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-3 animation-delay-6000" />
        <div className="absolute bottom-0 left-[45%] w-[650px] h-[650px] bg-gradient-to-br from-rose-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-8000" />
        <div className="absolute bottom-[40%] left-[60%] w-[700px] h-[700px] bg-gradient-to-br from-amber-400 to-yellow-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-2 animation-delay-10000" />
        <div className="absolute bottom-[-40%] left-[75%] w-[600px] h-[600px] bg-gradient-to-br from-purple-400 to-violet-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-3 animation-delay-12000" />
        <div className="absolute bottom-[80%] left-[85%] w-[750px] h-[750px] bg-gradient-to-br from-pink-400 to-fuchsia-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-14000" />
        <div className="absolute bottom-[10%] left-[10%] w-[650px] h-[650px] bg-gradient-to-br from-orange-400 to-rose-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-2 animation-delay-16000" />
        <div className="absolute bottom-[50%] left-[25%] w-[580px] h-[580px] bg-gradient-to-br from-violet-400 to-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-3 animation-delay-2000" />
        <div className="absolute bottom-[-10%] left-[50%] w-[720px] h-[720px] bg-gradient-to-br from-fuchsia-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4500" />
        <div className="absolute bottom-[30%] left-[70%] w-[600px] h-[600px] bg-gradient-to-br from-amber-400 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-2 animation-delay-7000" />
        <div className="absolute bottom-[70%] left-[90%] w-[680px] h-[680px] bg-gradient-to-br from-pink-400 to-rose-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob-3 animation-delay-5500" />

        {/* Geometric shapes */}
        <div className="absolute top-1/4 left-1/3 w-64 h-64 border border-pink-200 dark:border-pink-800/30 rounded-lg rotate-12 opacity-10" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 border border-orange-200 dark:border-orange-800/30 rounded-full opacity-10" />

        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.015] bg-noise" />
      </div>

      <Sidebar />
      <div className="md:pl-64">
        <Header />
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
