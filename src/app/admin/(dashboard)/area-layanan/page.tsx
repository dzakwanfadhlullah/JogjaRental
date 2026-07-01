import { ContentTable } from "@/components/admin/ContentTable";
import { serviceAreas } from "@/data/service-areas";
export default function Page() { return <ContentTable title="Area Layanan" headers={["Area", "Status"]} rows={serviceAreas.map((item) => [item, "Published"])} />; }
