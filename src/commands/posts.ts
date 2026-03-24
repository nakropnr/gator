import { readConfig } from "src/config";
import { getPostsForUser } from "src/lib/db/queries/posts";
import { getUserByName } from "src/lib/db/queries/user";
import { User } from "./rss";

export async function handlerBrowse(cmdName: string, user: User,...args: string[]) {
    if (args.length > 1) {
        throw new Error(`usage: ${cmdName} limit`)
    }
    let limit = 0; 
    if (!args[0]) {
        limit = 2;
    } else {
        limit = parseInt(args[0]);
    }
    const result = await getPostsForUser(user.id, limit);
    for (const post of result) {
        console.log(`id: ${post.id}`);
        console.log(`created at: ${post.createdAt}`);
        console.log(`updated at: ${post.updatedAt}`);
        console.log(`title: ${post.title}`);
        console.log(`url: ${post.url}`);
        console.log(`description: ${post.description}`);
        console.log(`feed name: ${post.feedName}`);
        console.log(`published at: ${post.publishedAt}`);
        console.log("====================================")
    }
}