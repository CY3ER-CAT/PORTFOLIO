import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="label-mono text-alert">ERR_404 // Signal lost</p>
        <h1 className="mt-4 font-display text-6xl font-black text-metal">404</h1>
        <p className="mt-4 text-muted">This node doesn&apos;t exist in the CY3ER-CAT universe.</p>
        <Link href="/" className="btn btn-primary mt-8">Return home</Link>
      </div>
    </main>
  );
}
