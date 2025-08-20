import express from 'express';
import { startSock } from './wa.js';
import loginRoute from './routes/login.js';
import groupsRoute from './routes/groups.js';
import settingsRoute from './routes/settings.js';
import manageRoute from './routes/manage.js';
import inviteRoute from './routes/invite.js';

const app = express();
app.use(express.json());

await startSock();

app.use('/wa', loginRoute);
app.use('/wa', groupsRoute);
app.use('/wa', settingsRoute);
app.use('/wa', manageRoute);
app.use('/wa', inviteRoute);

app.listen(3000, () => console.log('Backend on :3000'));