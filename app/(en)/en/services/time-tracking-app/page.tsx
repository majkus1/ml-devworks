import SolutionPage, { solutionMetadata } from "@/components/SolutionPage";

export const metadata = solutionMetadata("time-tracking", "en");

export default function TimeTrackingAppPage() {
  return <SolutionPage id="time-tracking" lang="en" />;
}
