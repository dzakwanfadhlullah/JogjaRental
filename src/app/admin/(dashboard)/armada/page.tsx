import { ContentTable } from "@/components/admin/ContentTable";
import { fleets } from "@/data/fleet";
export default function Page() { return <ContentTable title="Armada" headers={["Nama", "Harga", "Slug"]} rows={fleets.map((item) => [item.name, item.price, item.slug])} />; }
