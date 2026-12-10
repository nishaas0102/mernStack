const express = require('express');
const { getController, postController, putController, deleteController } = require('../controllers/egController');
const egRouter=express.Router();

egRouter.get('/',getController);
egRouter.post('/', postController);
egRouter.put('/', putController);
egRouter.delete('/', deleteController);
module.exports=egRouter