import connectMongoDB from "@/utilities/ConnectMongoDB";
import RequestProductModel from "@/models/RequestProduct";

export async function GET(_, {params}) {
    try{
        await connectMongoDB();
        const para = await params.id;
        const post = await RequestProductModel.findById(para);
        if(!post){
            return Response.json({success: false, message: "Not Found"}, {status: 404});
        }
        
        return Response.json({success: true, data: post});
    } catch(error){
        console.error("Get by ID Erro:", error);
        return Response.json({ success: false, message: "Failed to fetch" }, {status: 500});
    }
}

export async function PUT(request, {params}){
    try{
        await connectMongoDB();
        const body = await request.json();
        const para = await params.id;

        const updated = await RequestProductModel.findByIdAndUpdate(para, body, {new: true});
        if(!updated){
            return Response.json({success: false, message: "Not Found"}, {status: 404});
        }

        return Response.json({success: true, message: "Updated successsfully", data: updated});
    } catch(error) {
        return Response.json({success: false, message: "Update Failed"})
    }
}

export async function DELETE(request, { params }) {
    try{
        await connectMongoDB();
        const para = await params.id;

        await RequestProductModel.findByIdAndDelete(para);
        return Response.json({ success: true, message: "Request deleted successfully" });
    } catch(error){
        console.error("Delete error:", error);
        return Response.json({ success: false, message: "Delete failed" }, { status: 500 });
    }
}