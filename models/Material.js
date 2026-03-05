const mongoose = require('mongoose');

const materialSchema = new mongoose.Schema(
  {
    service_record_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceRecord',
      required: [true, 'Service record is required'],
    },
    item_name: {
      type: String,
      required: [true, 'Item name is required'],
      trim: true,
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
      integer: true,
    },
    condition_note: {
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

materialSchema.index({ service_record_id: 1 });

module.exports = mongoose.model('Material', materialSchema);
