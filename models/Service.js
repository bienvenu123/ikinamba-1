const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    service_name: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    description: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: false,
    versionKey: false,
    toJSON: { virtuals: false },
    toObject: { virtuals: false },
  }
);

serviceSchema.index({ service_name: 1 }, { unique: true });

module.exports = mongoose.model('Service', serviceSchema);
