import { XMLParser } from "fast-xml-parser";

export type RSSFeed = {
    channel: {
        title: string;
        link: string;
        description: string;
        item: RSSItem[];
    };
};

export type RSSItem = {
    title: string;
    link: string;
    description: string;
    pubDate: string;
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed> {
    const res = await fetch(feedURL, {
        headers: {
            "User-Agent": "gator"
        }
    })
    const resString = await res.text()
    const parser = new XMLParser();
    const resObj = parser.parse(resString);
    const channel = resObj.rss?.channel;
    if (!channel) {
        throw new Error("channel field not exist")
    }
    if (!channel.title) {
        throw new Error("title field not exist")
    }
    if (!channel.link) {
        throw new Error("link field not exist")
    }
    if (!channel.description) {
        throw new Error("description field not exist")
    }
    const cTitle = channel.title
    const cLink = channel.link
    const cDescription = channel.description
    const items: any[] = channel.item
        ? Array.isArray(channel.item)
            ? channel.item
            : [channel.item]
        : [];
    const itemsArray: RSSItem[] = [];
    for (const item of items) {
        if (!item.title) {
            continue
        }
        if (!item.link) {
            continue
        }
        if (!item.description) {
            continue
        }
        if (!item.pubDate) {
            continue
        }
        const itemTitle = item.title;
        const itemLink = item.link;
        const itemDescription = item.description;
        const itemPubdate = item.pubDate;
        itemsArray.push({title: itemTitle, link: itemLink, description: itemDescription, pubDate: itemPubdate})
    }
    const RSSObj: RSSFeed = {
        channel: {
            title: cTitle,
            link: cLink,
            description: cDescription,
            item: itemsArray
        }
    }
    return RSSObj
}