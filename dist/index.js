import { exit } from "process";
import Cli from "./cli/Cli.js";
const cli = new Cli();
const action = process.argv[2];
const args = process.argv.slice(3);
function printHelp() {
    console.log("Usage: node dist/index.js <action> [args]");
    console.log("Actions:");
    console.log("  tasks:list");
    console.log("  tasks:create <title>");
    console.log("  tasks:get <id>");
    console.log("  tasks:update <id> [title] [completed:true|false]");
    console.log("  tasks:delete <id>");
    console.log("  users:list");
    console.log("  users:create <firstName> <lastName> [role] [email]");
    console.log("  users:get <id>");
    console.log("  users:update <id> [firstName] [lastName] [role] [email]");
    console.log("  users:delete <id>");
}
if (!action || action === "help" || action === "--help" || action === "-h") {
    printHelp();
    exit(0);
}
try {
    cli.makeAction(`${action}`, args);
}
catch (err) {
    const msg = err?.message ?? String(err);
    console.error(`Erreur: ${msg}`);
    exit(1);
}
//# sourceMappingURL=index.js.map