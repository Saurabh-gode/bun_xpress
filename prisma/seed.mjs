import { PrismaClient, WatchlistStatus } from "@prisma/client";
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const { Pool } = pg

const connectionString = `${process.env.DATABASE_URL}`

// 1. Create a Pool
const pool = new Pool({ connectionString })

// 2. Pass the pool to the Adapter
const adapter = new PrismaPg(pool)

// 3. Pass the adapter to the Client
const prisma = new PrismaClient({ adapter })

async function main() {
    console.log("🌱 Seeding database...");

    // ---------- CLEAN DB (optional but recommended) ----------
    // await prisma.watchlistItem.deleteMany();
    // await prisma.movie.deleteMany();
    // await prisma.user.deleteMany();

    // ---------- USERS ----------
    const user1 = await prisma.user.create({
        data: {
            name: "Saurabhx",
            email: "saurabh.x@example.com",
            password: "saurabhx",
        },
    });

    const user2 = await prisma.user.create({
        data: {
            name: "Alex Johnson",
            email: "alex@example.com",
            password: "alex",
        },
    });

    console.log("✅ Users created");

    // ---------- MOVIES ----------
    const movies = await Promise.all([
        prisma.movie.create({
            data: {
                title: "The Last Algorithm",
                overview: "A programmer races against time to fix an AI gone rogue.",
                releaseYear: 2023,
                genres: ["Sci-Fi", "Thriller"],
                runtime: 128,
                posterUrl: "https://example.com/posters/last-algorithm.jpg",
                creator: { connect: { id: user1.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "Midnight Debug",
                overview: "A late-night bug leads to unexpected consequences.",
                releaseYear: 2022,
                genres: ["Drama"],
                runtime: 102,
                creator: { connect: { id: user1.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "Stack Overflowed",
                overview: "A comedy about developers stuck in an infinite loop.",
                releaseYear: 2021,
                genres: ["Comedy"],
                runtime: 95,
                creator: { connect: { id: user1.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "The Silent Server",
                overview: "When the servers go down, secrets come out.",
                releaseYear: 2024,
                genres: ["Mystery", "Thriller"],
                runtime: 115,
                creator: { connect: { id: user2.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "Async Love",
                overview: "Two developers fall in love, asynchronously.",
                releaseYear: 2020,
                genres: ["Romance"],
                runtime: 108,
                creator: { connect: { id: user2.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "Refactor",
                overview: "A burned-out engineer rewrites his life.",
                releaseYear: 2019,
                genres: ["Drama"],
                runtime: 122,
                creator: { connect: { id: user2.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "Binary Skies",
                overview: "A futuristic city ruled by code.",
                releaseYear: 2023,
                genres: ["Sci-Fi"],
                runtime: 134,
                creator: { connect: { id: user1.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "404: Love Not Found",
                overview: "A romantic comedy in the age of apps.",
                releaseYear: 2021,
                genres: ["Romance", "Comedy"],
                runtime: 99,
                creator: { connect: { id: user2.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "The Kernel Panic",
                overview: "An OS-level disaster threatens the world.",
                releaseYear: 2024,
                genres: ["Action", "Thriller"],
                runtime: 140,
                creator: { connect: { id: user1.id } },
            },
        }),
        prisma.movie.create({
            data: {
                title: "Clean Code",
                overview: "A documentary on writing software that lasts.",
                releaseYear: 2018,
                genres: ["Documentary"],
                runtime: 90,
                creator: { connect: { id: user2.id } },
            },
        }),
    ]);

    console.log("✅ Movies created");

    // ---------- WATCHLIST ----------
    await prisma.watchlistItem.createMany({
        data: [
            {
                userId: user1.id,
                movieId: movies[3].id,
                status: WatchlistStatus.PLANNED,
                notes: "Looks interesting",
            },
            {
                userId: user1.id,
                movieId: movies[4].id,
                status: WatchlistStatus.COMPLETED,
                rating: 4,
                notes: "Sweet and simple",
            },
            {
                userId: user1.id,
                movieId: movies[8].id,
                status: WatchlistStatus.WATCHING,
                notes: "Halfway through",
            },
            {
                userId: user2.id,
                movieId: movies[0].id,
                status: WatchlistStatus.COMPLETED,
                rating: 5,
                notes: "Amazing concept",
            },
            {
                userId: user2.id,
                movieId: movies[1].id,
                status: WatchlistStatus.DROPPED,
                rating: 2,
                notes: "Too slow",
            },
            {
                userId: user2.id,
                movieId: movies[6].id,
                status: WatchlistStatus.PLANNED,
            },
        ],
    });

    console.log("✅ Watchlist created");
}

main()
    .catch((err) => {
        console.error("❌ Seed failed", err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
        process.exit(0);
    });
