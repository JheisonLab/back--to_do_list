import { DataTypes } from 'sequelize'
import { db } from '../db/config.js'
import { v4 } from 'uuid';

export const Task = db.define('task', {
    id: {
        type: DataTypes.UUID,
        defaultValue: v4, 
        primaryKey: true
    },
    description:{
        type: DataTypes.STRING,
        allowNull: false
    }, 
    status: {
        type: DataTypes.STRING,
        allowNull: false
    }, 
    active: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    }, 
    userId: {
        type: DataTypes.UUID
    }
}, 
{
    tableName: 'task',
    timestamps: false
});