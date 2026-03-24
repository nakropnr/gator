import { argv } from "node:process";
import { CommandsRegistry, registerCommand, runCommand } from "./commands/command.js";
import { middlewareLoggedIn } from "./middelware.js";
import { handlerGetUsers, handlerLogin, handlerRegister, handlerReset } from "./commands/users.js";
import { handlerFetchFeed } from "./commands/rss.js";
import { handlerAddFeed, handlerFeeds } from "./commands/feeds.js";
import { handlerFollow, handlerFollowing, handlerUnfollow } from "./commands/feeds-follow.js";
import { handlerBrowse } from "./commands/posts.js";
async function main() {
    const commands: CommandsRegistry = {};
    registerCommand(commands, "login", handlerLogin);
    registerCommand(commands, "register", handlerRegister);
    registerCommand(commands, "reset", handlerReset);
    registerCommand(commands, "users", handlerGetUsers);
    registerCommand(commands, "agg", handlerFetchFeed);
    registerCommand(commands, "addfeed", middlewareLoggedIn(handlerAddFeed));
    registerCommand(commands, "feeds", handlerFeeds);
    registerCommand(commands, "follow", middlewareLoggedIn(handlerFollow));
    registerCommand(commands, "following", middlewareLoggedIn(handlerFollowing));
    registerCommand(commands, "unfollow", middlewareLoggedIn(handlerUnfollow));
    registerCommand(commands, "browse", middlewareLoggedIn(handlerBrowse));
    const cmdLineArgs = argv.slice(2)
    if (cmdLineArgs.length == 0) {
        console.log("No command");
        process.exit(1);
    }
    const cmdLine = cmdLineArgs[0];
    const args = cmdLineArgs.slice(1);
  try {
    await runCommand(commands, cmdLine, ...args);
  } catch (err) {
    if (err instanceof Error) {
      console.error(`Error running command ${cmdLine}: ${err.message}`);
    } else {
      console.error(`Error running command ${cmdLine}: ${err}`);
    }
    process.exit(1);
  }
  process.exit(0);
}

main();