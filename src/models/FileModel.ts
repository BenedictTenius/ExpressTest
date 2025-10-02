import { Model, DataTypes, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface FileAttributes {
  id: number;
  filename: string;
  originalName: string;
  path: string;
  mimeType: string;
  size: number;
  userId: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type FileCreation = Optional<FileAttributes, 'id' | 'createdAt' | 'updatedAt'>;

export class FileModel extends Model<FileAttributes, FileCreation> implements FileAttributes {
  public id!: number;
  public filename!: string;
  public originalName!: string;
  public path!: string;
  public mimeType!: string;
  public size!: number;
  public userId!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

FileModel.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    filename: { type: DataTypes.STRING(255), allowNull: false },
    originalName: { type: DataTypes.STRING(255), allowNull: false },
    path: { type: DataTypes.STRING(1024), allowNull: false },
    mimeType: { type: DataTypes.STRING(255), allowNull: false },
    size: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false },
    userId: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false }
  },
  {
    sequelize,
    tableName: 'files',
    timestamps: true
  }
);
