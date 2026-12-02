import 'dotenv/config';
import app from './src/app.js';
import { connectDatabase } from './src/config/database.js';
import { seedAdmin } from './src/modules/auth/seed.js';
async function start() {
    for (const key of ['MONGODB_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD'])
        if (!process.env[key])
            throw new Error(`Missing ${key} in .env`);
    await connectDatabase();
    await seedAdmin();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log('OMS API running on port ' + port));
}
start().catch(e => { console.error(e.message); process.exit(1); });
