'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  User.init({
    name: DataTypes.STRING,
    email: {
      type : DataTypes.String,
      unique : true,
      allowNull : false,
      validate:{
        isEmail : {
          msg : 'Email nao é válido'
      },
      notEmpty : {
        msg : 'o email nao pode ser vazio'
      }
    }
  }, {
    sequelize,
    modelName: 'User',
  });
  return User;
};