import { pgTable, timestamp, uuid, varchar, integer } from "drizzle-orm/pg-core";

// žanrovi – postoje u pripremi
export const genres = pgTable("genres", {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 100 }).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});

// filmovi – svaki film pripada jednom žanru
export const movies = pgTable("movies", {
    id: uuid().primaryKey().defaultRandom(),
    title: varchar({ length: 200 }).notNull(),
    year: integer().notNull(),
    genreId: uuid("genre_id").references(() => genres.id).notNull(),
    createdAt: timestamp("created_at").defaultNow(),
});
