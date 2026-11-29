



import userModel from "../model/auth.model.js"
import productModel from "../model/products.model.js"
import wishlistModel from "../model/wishlist.model.js"

// POST /api/wishlist/add
 export const addWishlist = async(req,res)=>{
 try {

       const {productId} = req.body
    console.log(productId)
    
    if(!productId){
        return res.status(400).json({
            success:false,
            message: 'product id not found'
        })
    }

    const product = await productModel.findOne({
        _id: productId
    })

   

    if(!product){
        return res.status(400).json({
            success: false,
            message: 'product not found'
        })
    }

     
     const userId = req.user._id

     let wishlist = await wishlistModel.findOne({
        user: userId
     })

    

     if(!wishlist){
         wishlist = await wishlistModel.create({
        user: userId,
        product: product
     })

     return res.status(200).json({
        success:true,
        message: 'product added in the wishlist',
        wishlist
     })
     }

     

    const existingProduct = wishlist.product.some((id)=>{
        return id.toString() === productId
    })

     if (existingProduct) {
      return res.status(409).json({
        success: false,
        message: "Product already exists in wishlist"
      });
    }

     wishlist.product.push(productId);

    await wishlist.save();

    return res.status(200).json({
      success: true,
      message: "Product added to existing wishlist",
      wishlist
    });

    
 } catch (error) {
    return res.status(500).json({
        success:false,
        message: 'internal server error'
    })
    
 }
     
     
 }

// GET /api/wishlist

export const getWishlistController = async (req, res) => {
  try {
    const wishlist = await wishlistModel
      .findOne({ user: req.user._id })
      .populate("product");

    if (!wishlist) {
      return res.status(404).json({
        success: false,
        message: "Wishlist not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Wishlist found successfully",
      product: wishlist.product,
      totalProducts: wishlist.product.length
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
};


// DELETE /api/wishlist/remove/:productId

export const deleteWishlistController = async(req,res)=>{
    const {id } = req.params
    console.log(id)

    const wishlist = await wishlistModel.findOneAndDelete({
       _id: id,
       user: req.user._id
    })

    if(!wishlist){
        return res.status(400).json({
            success:false,
            message: 'wishlist not found'
        })
    }


    return res.status(200).json({
        success:true,
        message: 'wishlist deleted successfully',
        deletedWishlist: wishlist
    })





    return res.status(200).json({
        success:true,
        message:'wishlist deleted successfully',
        deletedWishlist : wishlist
    })
}

// delete particular product 

export const deleteParticularProductController = async (req,res)=>{
    const {productId} = req.params
    console.log('product id is',productId)

    const wishlist = await wishlistModel.findOne(
        {
          user: req.user._id,
          
        }
        
    )

    if(!wishlist){
        return res.status(400).json({
            success: false,
            message: 'wishlist not found'
        })
    }


    console.log(productId)
    const existingProduct = wishlist.product.find((val)=>{
      return val._id.toString() === productId
    })

    console.log(existingProduct)

    if(!existingProduct){
      return res.status(400).json({
        success:false,
        message: 'existing product not found'
      })
    }

    wishlist.product.pull(productId);

    await wishlist.save()



    return res.status(200).json({
  success: true,
  message: "Product removed from wishlist",
  wishlist
});
    
}