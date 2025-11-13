const mongoose = require("mongoose");

const Schema = mongoose.Schema;

const FoodItemSchema = new Schema({
  slNo: Number,
  foodName: String,
  quantity: Number
});

FoodItemSchema.pre('save', async function (next) {
    if (this.isNew) { // Only run for new documents
        try {
            const lastProduct = await this.constructor.findOne({}, {}, { sort: { 'slNo': -1 } });
            this.slNo = lastProduct ? lastProduct.slNo + 1 : 1;
            next();
        } catch (error) {
            next(error);
        }
    } else {
        next();
    }
});

const FoodItem = mongoose.model("FoodItem", FoodItemSchema);

module.exports = FoodItem;
