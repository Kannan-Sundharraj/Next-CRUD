import { Schema, model, models } from "mongoose";

const ProductSchema = new Schema({
    name: String,
    phone: String,
    address: String,
    email: String,
    requestProductName: String,
    productDescription: String,
})

const RequestProductModel = models.RequestProduct || model('RequestProduct', ProductSchema);

export default RequestProductModel