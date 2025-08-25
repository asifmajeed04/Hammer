const express=require('express');
const { getProducts, createProduct, updateProductStatus, placeBid } = require('../Controller/listController');

const router=express.Router();


router.get('/',getProducts);
router.post('/',createProduct);


router.patch('/:id',updateProductStatus);


router.post('/:id/bid',placeBid)

module.exports = router;