import { christmasSeasonScript } from "@/lib/season";

/** Swaps the tab icon and shows the Santa hat on the logo during the Christmas season. */
export default function SeasonalIcon() {
  return <script dangerouslySetInnerHTML={{ __html: christmasSeasonScript }} />;
}
