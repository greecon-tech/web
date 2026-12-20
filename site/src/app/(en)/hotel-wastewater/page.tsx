import type { Metadata } from "next";
import { pageMetadata } from "../../../i18n/metadata";
import { SolutionView } from "../../../views/SolutionView";

export const metadata: Metadata = pageMetadata("hotelWastewater", "en");

export default function Page() {
  return <SolutionView locale={"en"} page="hotelWastewater" />;
}
