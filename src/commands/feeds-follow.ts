import { getFeedByURL, createFeedFollow, getFeedFollowsForUser, deleteFeedFollow } from "src/lib/db/queries/feeds";
import { User } from "./rss";

export async function handlerFollow(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <url>`)
    };
    const url = args[0];
    const [feed] = await getFeedByURL(url);
    if (!feed) {
        throw new Error("No feed to follow")
    }
    try {
        const result = await createFeedFollow(user.id, feed.id);
        console.log(result.feedName, result.userName);
    } catch (e: any) {
        if (e.cause?.message?.includes("duplicate")) {
            console.log("Already following this feed");
            return;
        }
        throw e;
}
}

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 0) {
        throw new Error(`usage: ${cmdName}`)
    };
    const result = await getFeedFollowsForUser(user.id)
    for (const feed of result) {
        console.log(feed.feedName);
    }
}

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <url>`)
    };
    const url = args[0]
    const [feed] = await getFeedByURL(url);
    if (!feed) {
        throw new Error("No feed to follow")
    }
    await deleteFeedFollow(feed.id, user.id);
    console.log("unfollow successs")
}