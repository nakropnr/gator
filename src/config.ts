import fs from "fs";
import os from "os";
import path from "path";

const config_path = path.join(os.homedir(), ".gatorconfig.json");

export type Config = {
    "dbUrl": string,
    "currentUserName": string
}

export function setUser(current_user_name: string) {
    const config = readConfig();
    config.currentUserName = current_user_name;
    writeConfig(config);
}

export function readConfig(): Config {
    const rawConfig = fs.readFileSync(config_path, "utf-8");
    const configObj = JSON.parse(rawConfig)
    const config = validateConfig(configObj);
    return config
}

function validateConfig(rawConfig: any): Config {
    if (!rawConfig.db_url) {
        throw new Error("Database URL is not existed");
    }
    if (typeof rawConfig.db_url !== "string") {
        throw new Error("Database URL is not string")
    }

    const config: Config = {
        dbUrl:  rawConfig.db_url,
        currentUserName: rawConfig.current_user_name || ""
    }

    return config
}

function writeConfig(cfg: Config): void {
    const rawConfig = {
        db_url: cfg.dbUrl,
        current_user_name: cfg.currentUserName
    }
    const cfgString = JSON.stringify(rawConfig);
    fs.writeFileSync(config_path, cfgString)
}