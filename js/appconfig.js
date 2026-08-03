"use strict";
;
const config = {
    appName: "MyApp",
    version: "1.0.0",
    port: 3000,
    dbConnectionString: {
        host: "localhost",
        port: 5432,
        database: "myappdb",
        user: "admin",
        password: "password123"
    },
    features: {
        registration: true,
        darkMode: false
    }
};
console.log(config);
