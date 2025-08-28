import { DataTypes } from 'sequelize';
import { db } from '../db/config.js';
import { v4 } from 'uuid';
import { hashPassword } from '../utils/hash.js';

export const User = db.define('user', {
    id: {
        type: DataTypes.UUID,
        defaultValue: v4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    }, 
    password: {
        type: DataTypes.STRING, 
        allowNull: false
    }
}, 
{
    tableName: 'user',
    timestamps: false
})


User.beforeCreate(async user => {
    user.password = await hashPassword(user.password);
})

User.beforeUpdate(async user => {
    if(user.password)   {
        user.password = await hashPassword(user.password);
    }
})
