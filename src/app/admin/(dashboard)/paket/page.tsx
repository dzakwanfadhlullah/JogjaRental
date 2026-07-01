import { ContentTable } from "@/components/admin/ContentTable";
import { packages } from "@/data/packages";
export default function Page() { return <ContentTable title="Paket Harga" headers={["Nama", "Durasi", "Deskripsi"]} rows={packages.map((item) => [item.name, item.duration, item.description])} />; }
