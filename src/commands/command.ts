import { User } from "./rss";

export type CommandHandler = (cmdName: string, ...args: string[]) => Promise<void>;

export type CommandsRegistry = Record<string, CommandHandler>;

export type UserCommandHandler = (
    cmdName: string,
    user: User,
    ...args: string[]
) => Promise<void>;

export function registerCommand(registry: CommandsRegistry, cmdName: string, handler: CommandHandler): void{
    registry[cmdName] = handler;
}

export async function runCommand(registry: CommandsRegistry, cmdName: string, ...args: string[]): Promise<void> {
    if (!registry[cmdName]) {
        throw new Error("Not found the command handler");
    }
    const command = registry[cmdName];
    await command(cmdName, ...args);
}