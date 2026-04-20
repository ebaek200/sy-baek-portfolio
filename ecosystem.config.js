module.exports = {
  apps: [{
    name: 'sy-baek',
    script: 'server.js',
    cwd: '/home/ubuntu/sy-baek',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    instances: 1,
    autorestart: true,
    max_memory_restart: '512M'
  }]
};
