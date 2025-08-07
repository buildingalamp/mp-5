import Link from "next/link";

export default function Header() {
  return (
    <header className="p-4 bg-black">
      <Link href="/" className="text-4xl font-semibold text-white">
        CS392S URL Shortener
      </Link>
    </header>
  );
}
