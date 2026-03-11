import mongoose from "mongoose";

const staffSchema = new mongoose.Schema(
  {
    employeeId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    phone: {
      type: String,
      trim: true,
    },
    department: {
      type: String,
      required: true,
      trim: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    employmentType: {
      type: String,
      trim: true,
      default: "Full-time",
    },
    status: {
      type: String,
      trim: true,
      default: "Active",
    },
    shift: {
      type: String,
      trim: true,
      default: "Day",
    },
    hireDate: {
      type: Date,
      required: true,
    },
    notes: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

staffSchema.virtual("fullName").get(function fullName() {
  return `${this.firstName} ${this.lastName}`.trim();
});

staffSchema.set("toJSON", {
  virtuals: true,
  transform: (_document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject.__v;
    return returnedObject;
  },
});

staffSchema.index({ department: 1, role: 1, hireDate: -1 });

const Staff = mongoose.model("Staff", staffSchema);

export default Staff;
