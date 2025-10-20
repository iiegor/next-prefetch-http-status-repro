import Link from "next/link";

export default function Home() {
  return (
    <ul>
      <li>
        <Link href="/isr">ISR</Link>
      </li>
      <li>
        <Link href="/ssg">SSG</Link>
      </li>
    </ul>
  );
}
