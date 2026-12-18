const fs=require('fs'); fs.appendFileSync(process.env.GITHUB_ENV,'NODE_OPTIONS=--require '+__dirname+'/hook.js\n');
