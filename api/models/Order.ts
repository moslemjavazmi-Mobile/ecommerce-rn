import mongoose, { Schema, Document } from "mongoose";

interface IProduct {
  name: string;
  quantity: number;
  price: number;
  image: string;
}

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  products: IProduct[];
  totalPrice: number;
  shippingAddress: Record<string, string>;
  paymentMethod: string;
  createdAt: Date;
}

const orderSchema: Schema<IOrder> = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  products: [
    {
      name: String,
      quantity: Number,
      price: Number,
      image: String,
    },
  ],
  totalPrice: { type: Number, required: true },
  shippingAddress: {
    name: String,
    mobileNo: String,
    houseNo: String,
    street: String,
    landmark: String,
    postalCode: String,
  },
  paymentMethod: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model<IOrder>("Order", orderSchema);
