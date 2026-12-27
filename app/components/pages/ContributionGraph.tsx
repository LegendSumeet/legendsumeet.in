"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";
import { IoIosAnalytics } from "react-icons/io";
import { github } from "@/app/data/contribution-graph-theme";
import { getGitHubYears } from "@/app/utils/calculate-years";
import EmptyState from "../shared/EmptyState";
import YearButton from "../shared/YearButton";

function ContributionGraphSkeleton() {
  return (
    <div className="flex xl:flex-row flex-col gap-4">
      <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 p-5 sm:p-7 rounded-xl shadow-sm max-w-fit max-h-fit">
        <div className="h-[164px] w-[897px] max-w-[75vw] animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800" />
      </div>
      <div className="flex justify-start xl:flex-col flex-row flex-wrap gap-2">
        {Array.from({ length: 5 }, (_, index) => (
          <div
            key={index}
            className="h-9 w-16 animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800"
          />
        ))}
      </div>
    </div>
  );
}

export default function ContributionGraph() {
  const [calendarYear, setCalendarYear] = useState<number | undefined>(
    undefined,
  );
  const [isMounted, setIsMounted] = useState(false);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME;
  const joinYear = Number(process.env.NEXT_PUBLIC_GITHUB_JOIN_YEAR);

  if (!username || !joinYear)
    return (
      <EmptyState
        icon={<IoIosAnalytics />}
        title="Unable to load Contribution Graph"
        message="We could not find any GitHub credentials added to the .env file. To display the graph, provide your username and the year you joined GitHub"
      />
    );

  // react-activity-calendar uses browser media queries while rendering its
  // loading state, so render it only after hydration to keep the HTML stable.
  if (!isMounted) return <ContributionGraphSkeleton />;

  const today = new Date().getFullYear();
  const years = getGitHubYears(joinYear);

  return (
    <div className="flex xl:flex-row flex-col gap-4">
      <div className="dark:bg-primary-bg bg-secondary-bg border dark:border-zinc-800 border-zinc-200 p-5 sm:p-7 rounded-xl shadow-sm max-w-fit max-h-fit">
        <GitHubCalendar
          username={username}
          theme={github}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          blockSize={13}
          year={calendarYear}
        />
      </div>
      <div className="flex justify-start xl:flex-col flex-row flex-wrap gap-2">
        {/* Display only the last five years */}
        {years.slice(0, 5).map((year) => (
          <YearButton
            key={year}
            year={year}
            currentYear={calendarYear ?? today}
            onClick={() =>
              setCalendarYear(year === calendarYear ? undefined : year)
            }
          />
        ))}
      </div>
    </div>
  );
}
