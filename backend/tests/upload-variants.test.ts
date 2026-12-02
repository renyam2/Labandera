// Tests: variantes de imágenes resized (/uploads/:filename/:width)
import request from 'supertest'
import fs from 'node:fs'
import path from 'node:path'
import { describe, it, expect } from 'vitest'
import app from '../src/index'

const UPLOAD_DIR = path.join(__dirname, '../uploads')
const anyUploadedFile = fs
  .readdirSync(UPLOAD_DIR)
  .find((f) => /\.(jpe?g|png|webp|gif)$/i.test(f))

describe('Variantes de imagen', () => {
  it('rechaza nombres de archivo inválidos', async () => {
    const res = await request(app).get('/uploads/..%2Fsecret.jpeg/960')
    expect(res.status).toBe(400)
  })

  it('rechaza anchos no permitidos', async () => {
    const res = await request(app).get('/uploads/foo.jpeg/100')
    expect(res.status).toBe(400)
  })

  it('devuelve 404 para imagen no existente', async () => {
    const res = await request(app).get('/uploads/does-not-exist.jpeg/960')
    expect(res.status).toBe(404)
  })

  it.skipIf(!anyUploadedFile)(
    'sirve WebP al ancho pedido para una imagen existente',
    async () => {
      const res = await request(app).get(`/uploads/${anyUploadedFile}/640`)
      expect(res.status).toBe(200)
      expect(res.headers['content-type']).toBe('image/webp')
      expect(res.headers['cache-control']).toContain('max-age=31536000')
      expect(res.body.length).toBeGreaterThan(0)
    },
  )
})
