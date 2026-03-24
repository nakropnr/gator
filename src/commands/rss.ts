import { readConfig } from "src/config";
import { db } from "src/lib/db";
import { createFeed, createFeedFollow, getFeedByURL, getFeedFollowsForUser, scrapeFeeds } from "src/lib/db/queries/feeds";
import { getUserByName } from "src/lib/db/queries/user";
import { feeds, users,} from "src/lib/db/schema";
import { fetchFeed } from "src/rss";
import { eq } from 'drizzle-orm';

export type Feed = typeof feeds.$inferSelect;
export type User = typeof users.$inferSelect;

export async function handlerFetchFeed(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <time_between_req>`)
    };
    console.log(`Collecting feeds every ${args[0]}...`)
    const duration = parseDuration(args[0]);
    if (!duration) {
        throw new Error(`invalid duration: ${args[0]}`);
        }
    scrapeFeeds().catch(handleError);
    const interval = setInterval(() => {
        scrapeFeeds().catch(handleError);
    }, duration);

    await new Promise<void>((resolve) => {
    process.on("SIGINT", () => {
        console.log("Shutting down feed aggregator...");
        clearInterval(interval);
        resolve();
    });
    });
}

function parseDuration(durationStr: string): number {
    const regex = /^(\d+)(ms|s|m|h)$/;
    const match = durationStr.match(regex);
    if (match == null) {
        throw new Error("The match is null")
    } else if (match[2] == "ms") {
        return parseInt(match[1])
    } else if (match[2] == "s") {
        return parseInt(match[1]) * 1000
    } else if (match[2] == "m") {
        return parseInt(match[1]) * 60000
    } else if (match[2] == "h") {
        return parseInt(match[1]) * 3600000
    }
    throw new Error("No match ")
}

function handleError(err: unknown) {
  console.error(
    `Error scraping feeds: ${err instanceof Error ? err.message : err}`
  );
}

