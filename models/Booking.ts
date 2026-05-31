import mongoose, { Document, Model, Schema } from "mongoose";

export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface IBooking extends Document {
  userId: mongoose.Types.ObjectId;
  userEmail: string;
  barberName: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
  status: BookingStatus;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    userId:        { type: Schema.Types.ObjectId, ref: "User", required: true },
    userEmail:     { type: String, required: true, lowercase: true },
    barberName:    { type: String, required: true },
    service:       { type: String, required: true },
    preferredDate: { type: String, required: true },
    preferredTime: { type: String, required: true },
    notes:         { type: String },
    status:        { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking ?? mongoose.model<IBooking>("Booking", BookingSchema);

export default Booking;
