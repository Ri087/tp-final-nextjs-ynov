import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header>
      <div className="bg-[#0F1940]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="/">
            <Image src="/logo.svg" alt="DEV" width={95} height={24} />
          </Link>
          <Link href="/profile">
            <Image src="/login.svg" alt="Profil" width={24} height={24} />
          </Link>
        </nav>
      </div>
      <div className="h-1.5 bg-blue" />
    </header>
  );
}
