import mongoose from "mongoose";

const cropSchema = new mongoose.Schema({
    name: String,
    scientificName: String,
    description: String,
    season: String,
    soilType: String,
    waterRequirement: String
});

const Crop = mongoose.model("Crop", cropSchema);

export default Crop;