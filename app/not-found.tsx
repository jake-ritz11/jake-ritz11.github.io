import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page prose">
      <h1>Page not found</h1>
      <p>
        That address doesn&apos;t match a page here. The <Link href="/">home page</Link> lists every case study.
      </p>
    </div>
  );
}
