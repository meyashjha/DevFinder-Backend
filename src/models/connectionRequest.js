const mongoose = require('mongoose');

const connectionRequestSchema = new mongoose.Schema({
  fromUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  toUserId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: {
        values: ['ignored','interested', 'accepted', 'rejected'],
        message: '{VALUE} is not a valid status'    
    },
    required: true
  },
},
{    timestamps: true
});

connectionRequestSchema.index({fromUserId:1 , toUserId:1});

connectionRequestSchema.pre('save', function(next) {
  if (this.fromUserId.equals(this.toUserId)) {
    return next(new Error('fromUserId and toUserId cannot be the same'));
  }

  next();
});

const ConnectionRequest = mongoose.model('ConnectionRequest', connectionRequestSchema);

module.exports = ConnectionRequest;