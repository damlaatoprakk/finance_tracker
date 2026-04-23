import { PrismaClient } from "@prisma/client";
const globalForPrisma = global as unknown as {
    prisma?: PrismaClient;
};

export const prisma = globalForPrisma.prisma ??
    new PrismaClient({
        log: ["query", "info", "warn", "error"],
    });

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma;
}

/* 

Bu dosya ne yapıyor?

Prisma’yı her yerde tekrar tekrar oluşturmamayı sağlar
import edip direkt kullanırsın

*/