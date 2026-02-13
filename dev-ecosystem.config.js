module.exports = {
  apps: [
    {
      name: "new_admin_dev",
      script: "npm",
      args: "run dev",
      env: {
        PORT: 5174,
        HOST: "0.0.0.0", // Vite local emas, hamma joydan kirish mumkin bo'lishi uchun
      },
    },
  ],
};
