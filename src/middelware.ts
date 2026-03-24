import { stringify } from "node:querystring";
import { CommandHandler, UserCommandHandler } from "./commands/command";
import { readConfig } from "./config";
import { getUserByName } from "./lib/db/queries/user";

type middlewareLoggedIn = (handler: UserCommandHandler) => CommandHandler;

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: string[]): Promise<void> => {
        const currentUser = readConfig().currentUserName;  
        if (!currentUser) {
            throw new Error(`No user is log in`)
        };
        const user = await getUserByName(currentUser);
        if (!user) {
            throw new Error(`User ${currentUser} not found`)
        };
        await handler(cmdName, user, ...args)
    };
}