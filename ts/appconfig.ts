interface AppConfig {
    appName: string;
    version: string;
    port: number;
    dbConnectionString: {
        host: string;
        port: number;
        database: string;
        user: string;
        password: string;
    };
    features: Features
};

interface Features {
    registration: boolean;
    darkMode: boolean;
}

const config: AppConfig = {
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

console.log(config)