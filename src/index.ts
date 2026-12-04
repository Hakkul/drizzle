import { Hono } from 'hono'
import { drizzle } from 'drizzle-orm/d1'
import { pelanggan } from './db/schema'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

// GET /pelanggan - Mengambil semua data dari database D1
app.get('/pelanggan', async (c) => {
  const db = drizzle(c.env.DB)
  const hasil = await db.select().from(pelanggan)

  return c.json({
    status: true,
    total: hasil.length,
    data: hasil,
  })
})

// POST /pelanggan - Menyimpan data baru ke database D1
app.post('/pelanggan', async (c) => {
  const body = await c.req.json()
  const db = drizzle(c.env.DB)

  const [dataBaru] = await db
    .insert(pelanggan)
    .values({
      nama: body.nama,
      alamat: body.alamat,
      noHp: body.noHp,
    })
    .returning()

  return c.json(
    {
      status: true,
      pesan: 'Data tersimpan permanen di D1!',
      data: dataBaru,
    },
    201
  )
})

export default app