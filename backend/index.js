import app from "./app.js"

import database from "./Database.js"
import {config} from "./config.js"

async function main() {
    app.listen(config.server.Port)
}

main();