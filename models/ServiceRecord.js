const mongoose = require('mongoose');

const serviceRecordSchema = new mongoose.Schema(
  {
    driver_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Driver',
      required: [true, 'Driver is required'],
    },
    service_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: [true, 'Service is required'],
    },
    handled_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Handled by (user) is required'],
    },
    status: {
      type: String,
      required: [true, 'Status is required'],
      enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'],
      default: 'PENDING',
    },
    check_in_time: {
      type: Date,
      required: [true, 'Check-in time is required'],
    },
    check_out_time: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: false,
    versionKey: false,
    toJSON: { virtuals: false },
    toObject: { virtuals: false },
  }
);

serviceRecordSchema.index({ driver_id: 1 });
serviceRecordSchema.index({ service_id: 1 });
serviceRecordSchema.index({ handled_by: 1 });
serviceRecordSchema.index({ status: 1 });
serviceRecordSchema.index({ check_in_time: -1 });

module.exports = mongoose.model('ServiceRecord', serviceRecordSchema);
