import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '@prisma/client'
import pg from 'pg'

const { Pool } = pg

const connectionString = `${process.env.DATABASE_URL}`

// 1. Create a Pool
const pool = new Pool({ connectionString })

// 2. Pass the pool to the Adapter
const adapter = new PrismaPg(pool)

// 3. Pass the adapter to the Client
const prisma = new PrismaClient({ adapter })

const connectDB = async () => {
    try {
        await prisma.$connect();

        console.log("DB connected successfully")
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

const disconnectDB = async () => {
    try {
        await prisma.$disconnect();

        console.log("DB connected successfully")
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}

export { prisma, connectDB, disconnectDB }