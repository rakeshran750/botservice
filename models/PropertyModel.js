import mongoose from "mongoose";

const PricingSchema = new mongoose.Schema(
  {
    type: { type: String, required: true, trim: true },
    price: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const PhotoSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    url: { type: String, required: true, trim: true }
  },
  { _id: false }
);

const PropertySchema = new mongoose.Schema(
  {
    projectName: { type: String, required: true, trim: true },
    projectLocation: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true },
    mapLink: { type: String, trim: true },
    pricing: { type: [PricingSchema], default: [] },
    nearby: { type: [String], default: [] },
    amenities: { type: [String], default: [] },
    photos: { type: [PhotoSchema], default: [] }
  },
  { timestamps: true }
);


PropertySchema.pre("save", function (next) {
  this.slug = `${this.projectName}-${this.projectLocation}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  next();
});

const PropertyModel = mongoose.model("Property",PropertySchema)


export default PropertyModel