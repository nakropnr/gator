import { eq } from "drizzle-orm";
import { db } from "src/lib/db";
import { createFeed, createFeedFollow } from "src/lib/db/queries/feeds";
import { feeds, users } from "src/lib/db/schema";
import { Feed, User } from "./rss";

export  async function handlerAddFeed(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 2) {
        throw new Error(`usage: ${cmdName} <feed name> <url>`)
    };
    const name = args[0]
    const url = args[1]
    const feed = await createFeed(name, url, user.id)
    const feedFollow = await createFeedFollow(user.id, feed.id);
    printFeed(feed, user);
    console.log(`Feed: ${feedFollow.feedName}, User: ${feedFollow.userName}`)
}

export async function handlerFeeds(cmdName: string, ...args: string[]) {
    if (args.length !== 0) {
        throw new Error(`usage: ${cmdName}`)
    };
    const result = await db
        .select()
        .from(feeds)
        .innerJoin(users, eq(feeds.userId, users.id))
    for (const row of result) {
        console.log(`Feed: ${row.feeds.name}`);
        console.log(`URL:  ${row.feeds.url}`);
        console.log(`User: ${row.users.name}`);
        console.log("---");
    }
}

function printFeed(feed: Feed, user: User) {
    console.log(feed, user);
}