import { readConfig } from "src/config";
import { db } from "..";
import { feedFollows, feeds, users } from "../schema";
import { and, eq, sql } from "drizzle-orm";
import { fetchFeed } from "src/rss";
import { createPost } from "./posts";

export async function createFeed(name: string, url: string, userId: string) {
  const [result] = await db.insert(feeds).values({ name: name, url: url, userId: userId }).returning();
  return result;
}

export async function getFeeds() {
  const result = await db.select().from(feeds);
  return result
}

export async function getFeedByURL(url: string) {
  const result = await db.select().from(feeds).where(eq(feeds.url, url))
  return result
}

export async function createFeedFollow(userId: string, feedId: string) {
  const [result] = await db.insert(feedFollows).values({userId: userId, feedId: feedId}).returning();
  const [joinResult] = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      feedName: feeds.name,
      feedId: feedFollows.feedId,
      userName: users.name,
      userId: feedFollows.userId
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .where(and(eq(feedFollows.id, result.id),eq(users.id, feedFollows.userId)));
  return joinResult;
}

export async function getFeedFollowsForUser(userId: string) {
  const result = await db
    .select({
      id: feedFollows.id,
      createdAt: feedFollows.createdAt,
      updatedAt: feedFollows.updatedAt,
      feedName: feeds.name,
      feedId: feedFollows.feedId,
      userName: users.name,
      userId: feedFollows.userId
    })
    .from(feedFollows)
    .innerJoin(feeds, eq(feedFollows.feedId, feeds.id))
    .innerJoin(users, eq(feedFollows.userId, users.id))
    .where(eq(feedFollows.userId, userId));
  return result
}

export async function deleteFeedFollow(feedId: string, userId: string) {
  const [result] = await db.delete(feedFollows).where(and(eq(feedFollows.feedId, feedId), eq(feedFollows.userId, userId))).returning();
  return result
}

export async function markFeedFetched(feedId: string) {
  const result = await db.update(feeds).set({lastFetchedAt: new Date(), updatedAt: new Date()}).where(eq(feeds.id, feedId))
  return result
}

export async function getNextFeedToFetch() {
  const [result] = await db.select().from(feeds).orderBy(sql`${feeds.lastFetchedAt} asc nulls first`).limit(1);
  return result
}

export async function scrapeFeeds() {
  const nextFeed = await getNextFeedToFetch();
  const markFeed = await markFeedFetched(nextFeed.id)
  const feed = await fetchFeed(nextFeed.url)
  for (const item of feed.channel.item) {
    const post = {
      title: item.title,
      url: item.link,
      description: item.description,
      publishedAt: item.pubDate ? new Date(item.pubDate) : null,
      feedId: nextFeed.id
    }
    try{
      const result = await createPost(post)
    } catch {
      console.log("There are duplicate post.")
    }
  }

}