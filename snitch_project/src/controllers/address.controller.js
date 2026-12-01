import addressModel from "../model/address.model.js";

//add address
export const addAddressController = async (req, res) => {
  try {
    const {
      fullName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      addressType,
      isDefault,
    } = req.body;

    const address = await addressModel.create({
      user: req.user._id,
      fullName,
      phone,
      addressLine1,
      addressLine2,
      city,
      state,
      pincode,
      addressType,
      isDefault,
    });

    return res.status(201).json({
      success: true,
      message: "address added successfully",
      address,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "internal server error",
    });
  }
};

// get all address
export const getAllAddressController = async (req, res) => {
  const address = await addressModel.find({});
  console.log();

  if (!address) {
    return res.status(400).json({
      success: false,
      message: "address not found",
      address,
    });
  }

  return res.status(200).json({
    success: true,
    message: "all addresses fetched successfully",
    address_count: address.length,
    address,
  });
};

//:addressI GET	Particular address
export const ParticularAddressController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        mesage: "id is required",
      });
    }

    const address = await addressModel.findOne({
      _id: id,
    });

    if (!address) {
      return res.status(400).json({
        succes: false,
        message: "address not found",
      });
    }

    return res.status(200).json({
      succes: true,
      message: "address fetched successfully",
      address,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "internal server error",
    });
  }
};

//:addressId	DELETE	Delete address
export const deleteParticularAddressController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        mesage: "id is required",
      });
    }

    const address = await addressModel.findOneAndDelete({
      _id: id,
    });

    if (!address) {
      return res.status(400).json({
        succes: false,
        message: "address not found",
      });
    }

    return res.status(200).json({
      succes: true,
      message: "address deleted successfully",
      address,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "internal server error",
    });
  }
};

// :addressid UPDATE 
export const updateParticularAddressController = async (req ,res)=>{
  try {
    const {id}= req.params
  const updateData = req.body

  if(!id){
    return res.status(400).json({
      success:false,
      message: 'id is mandatory'
    })
  }

  console.log(id)

  const updateAddress = await addressModel.findOneAndUpdate(
    {
      _id: id,
    },
     { $set: updateData },
    {
        returnDocument: "after",
        runValidators: true,
      }
  )

  if(!updateAddress){
    return res.status(400).json({
      success:false,
      message: 'address not found'
    })
  }

  return res.status(200).json({
    success:true,
    message: 'address updated successfully'
  })

    
  } catch (error) {
    return res.status(500).json({
      success:false,
      message: 'internal server error'
    })
    
  }
  

}

//:addressId/default
export const defaultAddressController = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({
        success: false,
        mesage: "id is required",
      });
    }

    await addressModel.updateMany(
      { user: req.user._id },
      { $set: { isDefault: false } },
    );

    const address = await addressModel.findOneAndUpdate(
      { _id: id },
      { $set: { isDefault: true } },
      {
        returnDocument: 'after'  // new method (new:true) 
    }
    );

    if (!address) {
      return res.status(400).json({
        succes: false,
        message: "address not found",
      });
    }

    return res.status(200).json({
      succes: true,
      message: "address updated successfully",
      address,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "internal server error",
    });
  }
};
