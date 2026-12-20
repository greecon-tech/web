import type { Metadata } from "next";
import { pageMetadata } from "../../../i18n/metadata";
import { resolveLocale } from "../../../i18n/routing";
import { SolutionView } from "../../../views/SolutionView";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata("hotelWastewater", await resolveLocale(params));
}

export default async function Page({ params }: Props) {
  return <SolutionView locale={await resolveLocale(params)} page="hotelWastewater" />;
}
