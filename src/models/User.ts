import { Model, DataTypes, Optional } from 'sequelize';
import { sequelize } from '../config/database';

interface UserAttributes {
  id: number;
  email: string;
  name?: string | null;
  passwordHash: string;
  salt: string;
  createdAt?: Date;
  updatedAt?: Date;
}

type UserCreationAttrs = Optional<UserAttributes, 'id' | 'name' | 'createdAt' | 'updatedAt'>;

export class User extends Model<UserAttributes, UserCreationAttrs> implements UserAttributes {
  public id!: number;
  public email!: string;
  public name?: string | null;
  public passwordHash!: string;
  public salt!: string;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

User.init(
  {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
    name: { type: DataTypes.STRING(255), allowNull: true },
    passwordHash: { type: DataTypes.STRING(255), allowNull: false },
    salt: { type: DataTypes.STRING(255), allowNull: false }
  },
  {
    sequelize,
    tableName: 'users',
    timestamps: true
  }
);
