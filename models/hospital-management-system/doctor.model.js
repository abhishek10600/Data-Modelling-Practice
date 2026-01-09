import mongoose from "mongoose";

const doctorWorksInHospitalSchema = new mongoose.Schema({
  workHours: {
    type: Number,
    required: true,
  },
  worksInHospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Hospital",
  },
});

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    qualifications: {
      type: [String],
      required: true,
    },
    experienceInYears: {
      type: Number,
      required: true,
      default: 0,
    },
    worksInHospitals: [doctorWorksInHospitalSchema],
  },
  {
    timestamps: true,
  }
);

export const Doctor = mongoose.model("Doctor", doctorSchema);
