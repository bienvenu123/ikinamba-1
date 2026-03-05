const mongoose = require('mongoose');

// Driver + Car combined: one record per driver with their car details
const driverSchema = new mongoose.Schema(
  {
    full_name: {
      type: String,
      required: [true, 'Driver name is required'],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    plate_number: {
      type: String,
      required: [true, 'Plate number is required'],
      trim: true,
      uppercase: true,
      unique: true,
    },
    car_type: {
      type: String,
      required: [true, 'Car type is required'],
      trim: true,
    },
    car_color: {
      type: String,
      required: [true, 'Car color is required'],
      trim: true,
    },
    created_at: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
    versionKey: false,
    toJSON: { virtuals: false },
    toObject: { virtuals: false },
  }
);

driverSchema.index({ plate_number: 1 }, { unique: true });
driverSchema.index({ phone: 1 });

module.exports = mongoose.model('Driver', driverSchema);
