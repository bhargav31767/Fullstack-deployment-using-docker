import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  engine: "classic",
  datasource: {
    url: env("postgresql://cloudchatadmin:Bhargav0412@cloudchat-db.cn6qou0im8xu.ap-south-1.rds.amazonaws.com:5432/cloudchat"),
  },
});
