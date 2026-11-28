import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/portfolio">Portfolio</Link>
    </nav>
  );
}
