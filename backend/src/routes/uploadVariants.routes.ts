import { Router } from 'express'
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const router = Router()

const UPLOAD_DIR = path.join(__dirname, '../../uploads')
const ALLOWED_EXTENSIONS = ['.jpeg', '.jpg', '.png', '.webp', '.gif']
const ALLOWED_WIDTHS = new Set([640, 960, 1280, 1600])

const isValidFilename = (name: string): boolean => {
  if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,100}$/.test(name)) return false
  if (name.includes('..')) return false
  return ALLOWED_EXTENSIONS.includes(path.extname(name).toLowerCase())
}

const cacheHeader = 'public, max-age=31536000, immutable'

// Variante resized de una imagen ya subida: sirve WebP al ancho pedido
// (o el original si el ancho pedido es >= el ancho natural).
router.get('/:filename/:width', async (req, res, next) => {
  try {
    const { filename, width: widthParam } = req.params
    const width = Number.parseInt(widthParam, 10)

    if (!isValidFilename(filename)) {
      return res.status(400).json({ message: 'Nombre de archivo inválido' })
    }
    if (!ALLOWED_WIDTHS.has(width)) {
      return res.status(400).json({ message: 'Ancho no permitido' })
    }

    const filePath = path.join(UPLOAD_DIR, filename)
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ message: 'Imagen no encontrada' })
    }

    const metadata = await sharp(filePath).metadata()
    if (!metadata.width || !metadata.height) {
      return res.status(400).json({ message: 'Imagen inválida' })
    }

    // El original ya es más pequeño o igual que el pedido: servirlo tal cual.
    if (metadata.width <= width) {
      res.setHeader('Cache-Control', cacheHeader)
      return res.sendFile(filePath)
    }

    const output = await sharp(filePath)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer()

    res.setHeader('Content-Type', 'image/webp')
    res.setHeader('Cache-Control', cacheHeader)
    res.setHeader('Content-Length', output.length)
    return res.send(output)
  } catch (err) {
    return next(err)
  }
})

export default router
