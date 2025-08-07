import Shortener from "@/components/Shortener";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center p-4 md:p-24">
      <div className="max-w-3xl w-full space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-white tracking-tight">
            Shorten URLs into something you&apos;ll remember
            </h1>
        </div>
        <Shortener/>
      </div>
    </main>
  );
}
