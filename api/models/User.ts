// import mongoose, { Schema, Document } from "mongoose";

// export interface IUser extends Document {
//   name: string;
//   email: string;
//   password: string;
//   verified: boolean;
//   verificationToken?: string;
//   addresses: Array<Record<string, string>>;
//   orders: mongoose.Types.ObjectId[];
//   createdAt: Date;
// }

// const userSchema: Schema<IUser> = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   verified: { type: Boolean, default: false },
//   verificationToken: { type: String },
//   addresses: [
//     {
//       name: String,
//       mobileNo: String,
//       houseNo: String,
//       street: String,
//       landmark: String,
//       city: String,
//       country: String,
//       postalCode: String,
//     },
//   ],
//   orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
//   createdAt: { type: Date, default: Date.now },
// });

// export default mongoose.model<IUser>("User", userSchema);
// import mongoose, { Schema, Document } from "mongoose";

// export interface IUser extends Document {
//   mobile: string;
//   code?: string;
//   codeExpiresAt?: Date;
//   verified: boolean;
// }

// const userSchema = new Schema<IUser>(
//   {
//     mobile: { type: String, required: true, unique: true },
//     code: { type: String },
//     codeExpiresAt: { type: Date },
//     verified: { type: Boolean, default: false },
//   },
//   { timestamps: true }
// );

// export default mongoose.model<IUser>("User", userSchema);
import mongoose, { Schema, Document } from "mongoose";

export interface IRefreshToken {
  tokenHash: string;
  createdAt: Date;
  expiresAt: Date;
}

export interface IUser extends Document {
  mobile: string;
  code?: string;
  codeExpiresAt?: Date;
  verified: boolean;
  refreshTokens?: IRefreshToken[];
}

const RefreshTokenSchema = new Schema<IRefreshToken>({
  tokenHash: { type: String, required: true },
  createdAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true },
});

const UserSchema = new Schema<IUser>({
  mobile: { type: String, required: true, unique: true },
  code: { type: String },
  codeExpiresAt: { type: Date },
  verified: { type: Boolean, default: false },
  refreshTokens: { type: [RefreshTokenSchema], default: [] },
});

export default mongoose.model<IUser>("User", UserSchema);
