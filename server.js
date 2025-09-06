const app = require('./src/app');
const PORT = 3035;
const server = app.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`)
});
process.on('SIGINT',()=>{
    server.close(()=> console.log(`server is shutting down`));
});