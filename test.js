try {
    const r = require('./routes/adminRoutes');
    console.log('routes ok:', typeof r);
} catch(e) {
    console.log('ROUTES ERROR:', e.message);
}
try {
    const c = require('./controllers/adminController');
    console.log('controller ok:', Object.keys(c));
} catch(e) {
    console.log('CONTROLLER ERROR:', e.message);
}