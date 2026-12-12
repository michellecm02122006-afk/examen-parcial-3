import { DataTypes, Model } from "sequelize"
import sequelizeConnection from "../conf/sequelize.connection.ts"

const sequelize = sequelizeConnection.getSequelize()

interface IBrand extends Model {
  id: number
  name: string
  description: string
}

const Brand = sequelize.define<IBrand>(
  "Brand",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
      set(value: unknown) {
        this.setDataValue("name", typeof value === "string" ? value.trim() : value)
      },
      validate: {
        isString(value: unknown) {
          if (typeof value !== "string") {
            throw new Error("name must be a string")
          }
        },
        notEmpty: true,
        maxLength(value: unknown) {
          if (typeof value === "string" && Array.from(value).length > 255) {
            throw new Error("name must be at most 255 characters")
          }
        },
      },
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
      set(value: unknown) {
        this.setDataValue("description", typeof value === "string" ? value.trim() : value)
      },
      validate: {
        isString(value: unknown) {
          if (typeof value !== "string") {
            throw new Error("description must be a string")
          }
        },
        notEmpty: true,
      },
    },
  },
  { timestamps: true },
)

export default Brand
