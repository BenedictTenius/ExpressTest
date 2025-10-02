import { User } from './User';
import { Post } from './Post';
import { FileModel } from './FileModel';

// ассоциации
User.hasMany(Post, { foreignKey: 'userId', as: 'posts' });
Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });

User.hasMany(FileModel, { foreignKey: 'userId', as: 'files' });
FileModel.belongsTo(User, { foreignKey: 'userId', as: 'owner' });

export { User, Post, FileModel };
