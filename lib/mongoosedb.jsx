import mongoose from mongoose;
const connectionDb=async()=>{
    try{
       
        await mongoose.connect(process.env.MongoURL)
         console.log('Connected to the db')
    }
    catch(err){
        console.log(err);
    }
}
export default connectionDb;