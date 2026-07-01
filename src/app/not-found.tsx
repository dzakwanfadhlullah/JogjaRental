import Link from "next/link";
export default function NotFound() { return <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center"><p className="display-label text-[100px]">404</p><h1 className="mt-8 text-[30px]">Halaman tidak ditemukan.</h1><Link href="/" className="button-arrow mt-8"><span>Kembali</span><span>→</span></Link></main>; }
