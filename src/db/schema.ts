import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core'

export const pelanggan = sqliteTable('pelanggan', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  nama: text('nama').notNull(),
  alamat: text('alamat').notNull(),
  noHp: text('no_hp').notNull(),
})