module.exports = {
  apps: [
    {
      name: 'dalat-server',
      cwd: './server',
      script: 'src/server.js',
      watch: ['src'],
      watch_delay: 1000,
      ignore_watch: ['node_modules'],
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
        HOST: '0.0.0.0',
      },
    },
    {
      name: 'dalat-dashboard',
      cwd: './dashboard',
      script: 'node_modules/vite/bin/vite.js',
      args: '--host',
      watch: false,
    },
  ],
};
