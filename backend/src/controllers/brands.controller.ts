import type { Request, Response } from "express"
import { Brand } from "../models/index.ts"

export class BrandController {
  public async getBrands(req: Request, res: Response) {
    try {
      const page = Number(req.query.page ?? 1)
      const limit = Number(req.query.limit ?? 10)
      const offset = (page - 1) * limit
      const brands = await Brand.findAll({
        attributes: ["id", "name", "description"],
        limit,
        offset,
        order: [["id", "ASC"]],
      })
      const total = await Brand.count()

      res.status(200).json({
        brands,
        page,
        limit,
        total,
        totalPages: total === 0 ? 0 : Math.ceil(total / limit),
      })
    } catch (er) {
      console.log("internal server error" + er)
      res.status(500).json({ message: "internal server error" })
    }
  }

  public async createBrand(req: Request, res: Response) {
    try {
      const brand = await Brand.create({
        name: req.body.name,
        description: req.body.description,
      })

      res.status(201).json({
        id: brand.id,
        name: brand.name,
        description: brand.description,
      })
    } catch (er) {
      console.log("internal server error" + er)
      res.status(500).json({ message: "internal server error" })
    }
  }
}
