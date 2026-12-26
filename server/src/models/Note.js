import { Schema, model } from 'mongoose';

export default model(
  'Note',
  new Schema(
    {
      user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
      title: { type: String, required: true, trim: true, maxlength: 120 },
      content: { type: String, default: '' },
    },
    { timestamps: true },
  ),
);
