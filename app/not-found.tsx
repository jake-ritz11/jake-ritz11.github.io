import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page prose wrap">
      <h1>Page not found</h1>
      <p>
        There&apos;s no page at that address. The <Link href="/">home page</Link> lists every project.
      </p>
    </div>
  );
}
