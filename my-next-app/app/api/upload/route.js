
import connectMongoDB from "../../../utilities/ConnectMongoDB";
import RequestProductModel from "../../../models/RequestProduct";

export async function POST(request) {
    try{
        await connectMongoDB();
        const data = await request.json();
        const saved = await RequestProductModel.create(data);

        return Response.json({ success: true, message: "Form submitted successfully", data: saved });
        
    }catch(err){
        console.error("Error saving form", err);
        return Response.json({ success: false, message: "Error saving form"}, {status: 500});
    }
    
}

export async function GET () {
    try{
        await connectMongoDB();
        const products = await RequestProductModel.find();

        return Response.json({
            success: true,
            data: products, });
    } catch(error){
        console.error("Error fetching data:", error);
        return Response.json({ success: false, message: "Error fetching queries" }, { status: 500 });
    }
}