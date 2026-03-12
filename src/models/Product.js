const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    productName: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    productCode: {
      type: String,
      required: [true, 'Product code is required'],
      unique: true,
      trim: true,
      uppercase: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
    },
    supplierName: {
      type: String,
      required: [true, 'Supplier name is required'],
      trim: true,
    },
    quantityInStock: {
      type: Number,
      required: [true, 'Quantity in stock is required'],
      min: [0, 'Quantity in stock must be a non-negative number'],
    },
    reorderLevel: {
      type: Number,
      required: [true, 'Reorder level is required'],
      min: [1, 'Reorder level must be greater than 0'],
    },
    unitPrice: {
      type: Number,
      required: [true, 'Unit price is required'],
      min: [0.01, 'Unit price must be a positive value'],
    },
    manufactureDate: {
      type: Date,
      required: [true, 'Manufacture date is required'],
    },
    productType: {
      type: String,
      required: [true, 'Product type is required'],
      enum: {
        values: ['Perishable', 'Non-Perishable'],
        message: 'Product type must be Perishable or Non-Perishable',
      },
    },
    status: {
      type: String,
      enum: {
        values: ['Available', 'Out of Stock'],
        message: 'Status must be Available or Out of Stock',
      },
      default: 'Available',
    },
  },
  {
    timestamps: true,
    versionKey: false,
    toJSON: {
      transform: (_doc, ret) => {
        ret.id = ret._id;
        delete ret._id;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model('Product', productSchema);