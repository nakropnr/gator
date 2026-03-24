import { readConfig, setUser } from "src/config";
import { createUser, getUserByName, deleteUsers, getUsers } from "src/lib/db/queries/user";

export async function handlerLogin(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <name>`)
    }
    const username = args[0];
    const user = await getUserByName(username);
    if (!user) {
        throw new Error("User is not exist!");
    }
    setUser(user.name);
    console.log(`User has been set`)
}

export async function handlerRegister(cmdName: string, ...args: string[]) {
    if (args.length !== 1) {
        throw new Error(`usage: ${cmdName} <name>`)
    }
    const username = args[0];
    const existingUser = await getUserByName(username);
    if (existingUser) {
        throw new Error("User already exists!");
    }
    const user = await createUser(username);
    setUser(user.name);
}

export async function handlerReset(cmdName: string, ...args: string[]) {
    if (args.length >= 1) {
        throw new Error(`usage: ${cmdName}`)
    }
    try {
        await deleteUsers();
        console.log("Success!");
    } catch (e) {
        console.error("Something went wrong:", e);
        process.exit(1);
    }
}

export async function handlerGetUsers(cmdName: string, ...args: string[]) {
    if (args.length >= 1) {
        throw new Error(`usage: ${cmdName}`)
    }
    try {
        const result = await getUsers();
        const current_user_name = readConfig().currentUserName;
        for (const i of result) {
            if (i.name === current_user_name) {
                console.log(`* ${i.name} (current)`);
            }
            console.log(`* ${i.name}`);
        }
    } catch (e) {
        console.error("Something went wrong:", e);
        process.exit(1);
    }
}